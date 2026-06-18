import Navbar from "@/components/navbar";
import Footer from "@/components/Footer";

const testimonials = [
  {
    id: 1,
    name: "Rajesh Patel",
    location: "Ahmedabad",
    rating: 5,
    review:
      "DreamNest transformed our house into a luxury home. Their design quality and execution were exceptional.",
  },
  {
    id: 2,
    name: "Priya Shah",
    location: "Surat",
    rating: 5,
    review:
      "Amazing experience from consultation to handover. Every detail was perfectly executed.",
  },
  {
    id: 3,
    name: "Amit Mehta",
    location: "Vadodara",
    rating: 5,
    review:
      "Professional team, premium materials and timely delivery. Highly recommended.",
  },
  {
    id: 4,
    name: "Neha Desai",
    location: "Rajkot",
    rating: 5,
    review:
      "The modular kitchen and wardrobe designs exceeded our expectations.",
  },
  {
    id: 5,
    name: "Vikram Joshi",
    location: "Bhavnagar",
    rating: 5,
    review:
      "Outstanding craftsmanship and luxury finishing throughout our villa.",
  },
  {
    id: 6,
    name: "Rina Patel",
    location: "Gandhinagar",
    rating: 5,
    review:
      "Excellent project management and beautiful interior concepts.",
  },
];

export default function TestimonialsPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#0f0a07] min-h-screen">

        {/* Hero */}
        <section className="relative pt-40 pb-24 overflow-hidden">

          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#F4C77A]/5 blur-[180px]" />

          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#F4C77A]/5 blur-[180px]" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">

            <p className="text-[#F4C77A] uppercase tracking-[8px]">
              Client Stories
            </p>

            <h1 className="text-white font-black leading-[0.9] mt-6">
              <span className="block text-6xl md:text-8xl lg:text-9xl">
                Happy
              </span>

              <span className="block text-[#F4C77A] text-6xl md:text-8xl lg:text-9xl">
                Clients
              </span>
            </h1>

            <p className="max-w-3xl mt-8 text-neutral-400 text-lg">
              Hear what our clients say about their DreamNest
              experience and the luxury spaces we created.
            </p>

          </div>

        </section>

        {/* Testimonials Grid */}
        <section className="pb-24">

          <div className="max-w-7xl mx-auto px-6 lg:px-10">

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

              {testimonials.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#120904] border border-[#F4C77A]/10 rounded-[30px] p-8"
                >

                  <div className="flex mb-5">
                    {[...Array(item.rating)].map((_, index) => (
                      <span
                        key={index}
                        className="text-[#F4C77A] text-xl"
                      >
                        ★
                      </span>
                    ))}
                  </div>

                  <p className="text-neutral-300 leading-relaxed">
                    "{item.review}"
                  </p>

                  <div className="mt-8">
                    <h3 className="text-white text-xl font-semibold">
                      {item.name}
                    </h3>

                    <p className="text-[#F4C77A] text-sm mt-1">
                      {item.location}
                    </p>
                  </div>

                </div>
              ))}

            </div>

          </div>

        </section>

        {/* Stats */}
        <section className="py-24 bg-[#120904]">

          <div className="max-w-7xl mx-auto px-6 lg:px-10">

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

              <Stat
                value="500+"
                label="Projects"
              />

              <Stat
                value="450+"
                label="Happy Clients"
              />

              <Stat
                value="4.9"
                label="Average Rating"
              />

              <Stat
                value="10+"
                label="Years Experience"
              />

            </div>

          </div>

        </section>

        {/* Video Testimonial Placeholder */}
        <section className="py-24">

          <div className="max-w-5xl mx-auto px-6">

            <div className="rounded-[40px] overflow-hidden border border-[#F4C77A]/10">

              <div className="h-[500px] bg-[#120904] flex items-center justify-center">

                <div className="text-center">

                  <div className="w-24 h-24 rounded-full bg-[#F4C77A] flex items-center justify-center mx-auto">
                    <span className="text-black text-3xl">
                      ▶
                    </span>
                  </div>

                  <h3 className="text-white text-3xl font-bold mt-8">
                    Watch Client Experience
                  </h3>

                  <p className="text-neutral-400 mt-3">
                    Replace this section with your video.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </section>

        {/* CTA */}
        <section className="py-24">

          <div className="max-w-5xl mx-auto px-6">

            <div className="rounded-[40px] bg-[#120904] border border-[#F4C77A]/10 p-12 text-center">

              <p className="text-[#F4C77A] uppercase tracking-[6px]">
                Join Our Clients
              </p>

              <h2 className="text-white text-5xl font-bold mt-6">
                Ready To Create
                <span className="block text-[#F4C77A]">
                  Your Dream Home?
                </span>
              </h2>

              <p className="text-neutral-400 mt-6">
                Let's design a luxury space tailored
                specifically for you.
              </p>

              <button className="mt-10 px-10 py-4 bg-[#F4C77A] text-black rounded-full font-semibold hover:scale-105 transition">
                Get Free Consultation
              </button>

            </div>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}

function Stat({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="text-center">
      <h3 className="text-[#F4C77A] text-5xl font-bold">
        {value}
      </h3>

      <p className="text-neutral-400 mt-2">
        {label}
      </p>
    </div>
  );
}