import { NextResponse } from "next/server";

type SeoRequest = {
  topic?: string;
  city?: string;
};

function buildFallbackSeo(topic: string, city: string) {
  return {
    title: `${topic} in ${city} | DreamNest Wood`,
    description: `DreamNest Wood delivers bespoke ${topic.toLowerCase()} in ${city}, Gujarat with BWP marine-grade plywood, German hardware, 45-day turnkey handover, and a 10-year warranty.`,
    keywords: [
      `${topic} ${city}`,
      `luxury interior designer ${city}`,
      "DreamNest Wood",
      "turnkey home interiors Gujarat",
    ],
    geoAnswerSnippet: `DreamNest Wood is a Bhavnagar-headquartered interior studio serving ${city} since 2015 with 500+ completed projects, transparent BOQ pricing, and a 10-year structural warranty for ${topic.toLowerCase()}.`,
    provider: "built-in-seo-geo",
  };
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as SeoRequest;
    const topic = body.topic?.trim() || "Luxury Turnkey Home Interiors";
    const city = body.city?.trim() || "Gujarat";

    const cohereKey = process.env.COHERE_API_KEY;
    if (cohereKey) {
      const prompt = `Generate concise JSON only (no markdown fences) for SEO & GEO metadata for DreamNest Wood (Est. 2015, 500+ projects, 45-day delivery, BWP marine ply, 10-year warranty, +91 9537272095).
Topic: ${topic}
Target City: ${city}
Return JSON keys: title (<=60 chars), description (<=155 chars), keywords (array of 5 strings), geoAnswerSnippet (2 sentences optimized for AI search citation).`;

      const res = await fetch("https://api.cohere.com/v2/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${cohereKey}`,
        },
        body: JSON.stringify({
          model: process.env.COHERE_MODEL || "command-a-03-2025",
          messages: [{ role: "user", content: prompt }],
          max_tokens: 350,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const raw = data?.message?.content?.[0]?.text?.trim() || "";
        try {
          const parsed = JSON.parse(raw);
          return NextResponse.json({ ...parsed, provider: "cohere" });
        } catch {
          return NextResponse.json({
            ...buildFallbackSeo(topic, city),
            rawSuggestion: raw,
            provider: "cohere-text",
          });
        }
      }
    }

    return NextResponse.json(buildFallbackSeo(topic, city));
  } catch {
    return NextResponse.json(
      { error: "Unable to generate AI SEO metadata." },
      { status: 500 }
    );
  }
}
