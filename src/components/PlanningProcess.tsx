
"use client";

import {
  MessagesSquare,
  ClipboardList,
  CalendarCheck,
  Heart,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

const steps = [
  {
    number: "01",
    title: "Let's Connect",
    description:
      "Tell us about your wedding, your vision and your expectations. We would love to hear your story.",
    icon: MessagesSquare,
  },
  {
    number: "02",
    title: "Choose Your Package",
    description:
      "Explore our planning packages and select the experience that best suits your wedding requirements.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Secure Your Date",
    description:
      "Confirm your booking and make the booking advance to reserve your special day with our team.",
    icon: CalendarCheck,
  },
  {
    number: "04",
    title: "Enjoy Your Wedding",
    description:
      "Leave the responsibilities to us and enjoy every beautiful moment of your special day.",
    icon: Heart,
  },
];

export default function PlanningProcess() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="process"
      className="bg-[#2f2927] px-6 py-24 text-[#f8f3f0] md:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 25,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
          }}
          className="mx-auto mb-20 max-w-4xl text-center"
        >
          <p className="mb-6 text-[10px] font-medium uppercase tracking-[0.3em] opacity-60">
            Your Journey With Us
          </p>

          <h2 className="font-serif text-5xl font-light leading-tight md:text-7xl lg:text-8xl">
            From hello to
            <span className="block italic">
              happily ever after.
            </span>
          </h2>

          <div className="mx-auto my-8 h-px w-16 bg-[#f8f3f0]/30" />

          <p className="text-sm leading-8 opacity-70">
            Four simple steps towards your dream wedding.
          </p>
        </motion.div>

        {/* Planning steps */}
        <div className="relative grid grid-cols-1 gap-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Connecting line */}
          <div className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-px bg-[#f8f3f0]/20 lg:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                key={step.number}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 25,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.7,
                  delay: reduceMotion ? 0 : index * 0.15,
                }}
                className="relative text-center"
              >
                <div className="relative z-10 mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#f8f3f0]/30 bg-[#2f2927]">
                  <Icon size={28} strokeWidth={1.2} />
                </div>

                <p className="mt-7 text-[10px] uppercase tracking-[0.25em] opacity-50">
                  Step {step.number}
                </p>

                <h3 className="mt-4 font-serif text-3xl font-medium">
                  {step.title}
                </h3>

                <p className="mx-auto mt-4 max-w-xs text-xs leading-7 opacity-70">
                  {step.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
