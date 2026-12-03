import { NextResponse } from "next/server";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const STUDIO_CONTEXT = `You are the DreamNest Wood AI Design Concierge.
Studio Facts:
- Brand: DreamNest Wood (Luxury Interior Design & Turnkey Home Solutions, Est. 2015)
- Service Areas: Bhavnagar (HQ), Ahmedabad, Surat, Vadodara, Rajkot, Gandhinagar, and across Gujarat, India.
- Track Record: 500+ projects completed, 450+ happy families, 4.9/5 rating.
- Timeline: 45-day precision turnkey delivery from design sign-off.
- Materials & Warranty: BWP marine-grade plywood, HDHMR boards, German soft-close hardware, factory CNC finish, backed by a 10-year structural warranty.
- Pricing: Transparent itemized BOQ with zero hidden charges. Typical turnkey ranges: 2 BHK starting ~₹9L, 3 BHK ~₹13L, 4 BHK ~₹15L+ depending on scope and finishes.
- Services: 2D Vastu-aligned planning, 3D photorealistic visualization, modular kitchens, bespoke wardrobes, POP false ceilings, architectural lighting, custom sofas/dining, curtains, and turnkey renovation.
- Contact: +91 9537272095, +91 9979909315, email info@dreamnestwood.com.
Keep replies concise, warm, helpful, and focused on DreamNest Wood. Offer to connect on WhatsApp or book a free 2D layout consultation.`;

function buildSmartFallbackReply(query: string): string {
  const q = query.toLowerCase();

  if (q.includes("price") || q.includes("cost") || q.includes("budget") || q.includes("bhk") || q.includes("estimate")) {
    return "Our turnkey interior packages use transparent itemized BOQ pricing with zero hidden charges. Typical turnkey ranges start around ₹9L for 2 BHK, ₹13L for 3 BHK, and ₹15L+ for 4 BHK/Villas depending on finishes. Share your floor plan on /contact or WhatsApp (+91 9537272095) for a complimentary 2D layout & exact estimate!";
  }

  if (q.includes("kitchen") || q.includes("wardrobe") || q.includes("material") || q.includes("ply") || q.includes("warranty")) {
    return "We craft all modular kitchens and bespoke wardrobes using BWP marine-grade plywood, HDHMR boards, acrylic/PU/laminate shutters, and German soft-close hardware—all backed by a 10-year structural warranty.";
  }

  if (q.includes("time") || q.includes("days") || q.includes("process") || q.includes("how long") || q.includes("step")) {
    return "Our 6-step workflow (Consultation → 2D & 3D Design → Material BOQ Planning → Factory CNC Craft → Site Installation → Handover) delivers complete turnkey homes in 45 days from design sign-off.";
  }

  if (q.includes("city") || q.includes("where") || q.includes("location") || q.includes("bhavnagar") || q.includes("ahmedabad") || q.includes("surat") || q.includes("gujarat")) {
    return "DreamNest Wood is headquartered in Bhavnagar and serves homeowners across Bhavnagar, Ahmedabad, Surat, Vadodara, Rajkot, Gandhinagar, and nearby Gujarat cities.";
  }

  if (q.includes("contact") || q.includes("call") || q.includes("phone") || q.includes("whatsapp") || q.includes("book") || q.includes("consult")) {
    return "You can reach our design desk directly at +91 9537272095 or +91 9979909315, email info@dreamnestwood.com, or book a free consultation on our Contact page.";
  }

  return "Welcome to DreamNest Wood! Since 2015, we've delivered 500+ luxury interiors across Gujarat with 45-day turnkey execution, BWP marine-grade plywood, and a 10-year warranty. Ask me about 2 BHK/3 BHK estimates, modular kitchens, our 6-step process, or booking a free consultation!";
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { messages?: ChatMessage[] };
    const messages = Array.isArray(body.messages) ? body.messages : [];
    const lastUserMessage =
      [...messages].reverse().find((m) => m.role === "user")?.content?.trim() || "";

    if (!lastUserMessage) {
      return NextResponse.json(
        { error: "Message is required." },
        { status: 400 }
      );
    }

    // 1. Live Cohere API (v2 Chat) if configured
    const cohereKey = process.env.COHERE_API_KEY;
    if (cohereKey) {
      const res = await fetch("https://api.cohere.com/v2/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${cohereKey}`,
        },
        body: JSON.stringify({
          model: process.env.COHERE_MODEL || "command-a-03-2025",
          messages: [
            { role: "system", content: STUDIO_CONTEXT },
            ...messages.slice(-8),
          ],
          max_tokens: 300,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const reply =
          data?.message?.content?.[0]?.text?.trim() ||
          buildSmartFallbackReply(lastUserMessage);
        return NextResponse.json({ reply, provider: "cohere" });
      }
    }

    // 2. Live Gemini API if configured
    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
          geminiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: STUDIO_CONTEXT }] },
            contents: messages.slice(-8).map((m) => ({
              role: m.role === "assistant" ? "model" : "user",
              parts: [{ text: m.content }],
            })),
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const reply =
          data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
          buildSmartFallbackReply(lastUserMessage);
        return NextResponse.json({ reply, provider: "gemini" });
      }
    }

    // 2. Live OpenAI API if configured
    const openaiKey = process.env.OPENAI_API_KEY;
    if (openaiKey) {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: STUDIO_CONTEXT },
            ...messages.slice(-8),
          ],
          max_tokens: 300,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const reply =
          data?.choices?.[0]?.message?.content?.trim() ||
          buildSmartFallbackReply(lastUserMessage);
        return NextResponse.json({ reply, provider: "openai" });
      }
    }

    // 3. Built-in DreamNest Wood Knowledge Concierge fallback
    return NextResponse.json({
      reply: buildSmartFallbackReply(lastUserMessage),
      provider: "studio-concierge",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process request right now." },
      { status: 500 }
    );
  }
}
