"use client";

import { motion } from "framer-motion";
import {
  MessageSquare,
  PencilRuler,
  ClipboardList,
  Hammer,
  Wrench,
  Home,
} from "lucide-react";

const processSteps = [
  {
    number: "01",
    title: "Consultation",
    icon: MessageSquare,
    description:
      "Understanding your vision, requirements, and lifestyle preferences.",
  },
  {
    number: "02",
    title: "Design",
    icon: PencilRuler,
    description:
      "Creating premium interior concepts and detailed layouts.",
  },
  {
    number: "03",
    title: "Planning",
    icon: ClipboardList,
    description:
      "Material selection, budgeting, and execution strategy.",
  },
  {
    number: "04",
    title: "Manufacturing",
    icon: Hammer,
    description:
      "Crafting furniture and custom interior elements.",
  },
  {
    number: "05",
    title: "Installation",
    icon: Wrench,
    description:
      "Professional on-site execution with precision finishing.",
  },
  {
    number: "06",
    title: "Handover",
    icon: Home,
    description:
      "Delivering your dream home ready to experience.",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="relative py-20 md:py-28 lg:py-32 bg-[#F8F6F2] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0">

        <div className="absolute top-20 left-10 w-[400px] h-[400px] bg-[#C89B63]/10 blur-[180px]" />

        <div className="absolute bottom-20 right-10 w-[400px] h-[400px] bg-[#C89B63]/10 blur-[180px]" />

      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 lg:px-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-[#C89B63] uppercase tracking-[6px] md:tracking-[8px] text-xs md:text-sm">
            Our Process
          </p>

          <h2 className="mt-4 text-4xl md:text-6xl lg:text-7xl font-bold text-[#1A1A1A]">
            How We Create
            <span className="block text-[#C89B63]">
              Dream Spaces
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-gray-600 text-sm md:text-lg leading-relaxed">
            A seamless journey from concept to completion,
            ensuring every detail reflects luxury and excellence.
          </p>
        </motion.div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block mt-24">

          <div className="relative">

            {/* Timeline Line */}
            <div className="absolute top-12 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#C89B63] to-transparent" />

            <div className="grid grid-cols-6 gap-6">

              {processSteps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <motion.div
                    key={step.number}
                    initial={{
                      opacity: 0,
                      y: 50,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.15,
                    }}
                    className="relative text-center"
                  >
                    <div className="w-24 h-24 mx-auto rounded-full bg-white border border-[#E7DCC8] shadow-lg flex items-center justify-center relative z-10">

                      <Icon
                        size={34}
                        className="text-[#C89B63]"
                      />

                    </div>

                    <div className="mt-6">

                      <span className="text-[#C89B63] text-sm tracking-[3px] font-medium">
                        {step.number}
                      </span>

                      <h3 className="text-[#1A1A1A] text-xl font-semibold mt-2">
                        {step.title}
                      </h3>

                      <p className="text-gray-600 text-sm mt-3 leading-relaxed">
                        {step.description}
                      </p>

                    </div>
                  </motion.div>
                );
              })}

            </div>

          </div>

        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden mt-14 md:mt-20">

          <div className="relative">

            <div className="absolute left-6 top-0 bottom-0 w-[2px] bg-[#C89B63]/20" />

            <div className="space-y-8">

              {processSteps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <motion.div
                    key={step.number}
                    initial={{
                      opacity: 0,
                      x: -50,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.1,
                    }}
                    className="relative pl-16"
                  >
                    {/* Icon */}
                    <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-white border border-[#E7DCC8] shadow-md flex items-center justify-center">

                      <Icon
                        size={20}
                        className="text-[#C89B63]"
                      />

                    </div>

                    {/* Card */}
                    <div className="bg-white border border-[#E7DCC8] shadow-lg rounded-3xl p-6">

                      <span className="text-[#C89B63] text-xs tracking-[3px] font-medium">
                        {step.number}
                      </span>

                      <h3 className="text-[#1A1A1A] text-xl font-semibold mt-2">
                        {step.title}
                      </h3>

                      <p className="text-gray-600 text-sm mt-3 leading-relaxed">
                        {step.description}
                      </p>

                    </div>

                  </motion.div>
                );
              })}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}