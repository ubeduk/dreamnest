import Navbar from "../../components/navbar";
import Footer from "@/components/Footer";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "Luxury Living Room",
    category: "Living Room",
    image: "/images/portfolio/living-room.jpg",
  },
  {
    id: 2,
    title: "Modern Modular Kitchen",
    category: "Kitchen",
    image: "/images/portfolio/kitchen.jpg",
  },
  {
    id: 3,
    title: "Premium Master Bedroom",
    category: "Bedroom",
    image: "/images/portfolio/bedroom.jpg",
  },
  {
    id: 4,
    title: "Designer Wardrobe",
    category: "Wardrobe",
    image: "/images/portfolio/wardrobe.jpg",
  },
  {
    id: 5,
    title: "Luxury Dining Space",
    category: "Dining",
    image: "/images/portfolio/dining.jpg",
  },
  {
    id: 6,
    title: "TV Unit Design",
    category: "TV Unit",
    image: "/images/portfolio/tv-unit.jpg",
  },
  {
    id: 7,
    title: "Premium Office Interior",
    category: "Office",
    image: "/images/portfolio/office.jpg",
  },
  {
    id: 8,
    title: "Luxury Villa Interior",
    category: "Villa",
    image: "/images/portfolio/villa.jpg",
  },
];

export default function PortfolioPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#0f0a07] min-h-screen">

        {/* Hero */}
        <section className="pt-40 pb-24 relative overflow-hidden">

          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#F4C77A]/5 blur-[180px]" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#F4C77A]/5 blur-[180px]" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">

            <p className="text-[#F4C77A] uppercase tracking-[8px]">
              Our Portfolio
            </p>

            <h1 className="text-white font-black leading-[0.9] mt-6">
              <span className="block text-6xl md:text-8xl lg:text-9xl">
                Luxury
              </span>

              <span className="block text-[#F4C77A] text-6xl md:text-8xl lg:text-9xl">
                Projects
              </span>
            </h1>

            <p className="max-w-3xl mt-8 text-neutral-400 text-lg">
              Explore our portfolio of beautifully crafted
              interiors, premium furniture designs and
              turnkey residential projects.
            </p>

          </div>

        </section>

        {/* Categories */}
        <section className="pb-10">

          <div className="max-w-7xl mx-auto px-6 lg:px-10">

            <div className="flex flex-wrap justify-center gap-4">

              {[
                "All",
                "Living Room",
                "Kitchen",
                "Bedroom",
                "Wardrobe",
                "Dining",
                "Office",
              ].map((item) => (
                <button
                  key={item}
                  className="px-6 py-3 rounded-full border border-[#F4C77A]/20 text-white hover:bg-[#F4C77A] hover:text-black transition"
                >
                  {item}
                </button>
              ))}

            </div>

          </div>

        </section>

        {/* Portfolio Grid */}
        <section className="pb-24">

          <div className="max-w-7xl mx-auto px-6 lg:px-10">

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

              {projects.map((project) => (
                <div
                  key={project.id}
                  className="group overflow-hidden rounded-[30px] bg-[#120904] border border-[#F4C77A]/10"
                >

                  <div className="relative h-[300px] overflow-hidden">

                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                  </div>

                  <div className="p-6">

                    <span className="text-[#F4C77A] text-sm uppercase tracking-[3px]">
                      {project.category}
                    </span>

                    <h3 className="text-white text-2xl font-bold mt-3">
                      {project.title}
                    </h3>

                    <button className="mt-5 text-[#F4C77A]">
                      View Project →
                    </button>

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
                label="Clients"
              />

              <Stat
                value="10+"
                label="Years"
              />

              <Stat
                value="2000+"
                label="Designs"
              />

            </div>

          </div>

        </section>

        {/* CTA */}
        <section className="py-24">

          <div className="max-w-5xl mx-auto px-6">

            <div className="rounded-[40px] bg-[#120904] border border-[#F4C77A]/10 p-12 text-center">

              <p className="text-[#F4C77A] uppercase tracking-[6px]">
                Let's Build Together
              </p>

              <h2 className="text-white text-5xl font-bold mt-6">
                Ready For Your
                <span className="block text-[#F4C77A]">
                  Dream Interior?
                </span>
              </h2>

              <p className="text-neutral-400 mt-6">
                Schedule a consultation and let's create
                something extraordinary.
              </p>

              <button className="mt-10 px-10 py-4 bg-[#F4C77A] text-black rounded-full font-semibold">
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