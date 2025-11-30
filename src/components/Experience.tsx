import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Trainee Mobile Developer",
    company: "ABCraftingHR",
    period: "February 2025 - May 2025",
    description: "Contributed to mobile app design and development using Kotlin and Flutter. Collaborated with UI/UX designers and supported API integrations while maintaining version control.",
    responsibilities: [
      "Mobile App Design & Development: Assisted in creating mobile applications using Kotlin and Flutter frameworks.",
      "Clean Code & Testing: Wrote modular code and participated in debugging and testing processes.",
      "API & Version Control: Contributed to API integration efforts and maintained code using Git.",
    ],
  },
];

const Experience = () => {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-background to-emerald-dark/20">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Professional Experience</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-border/50 hidden md:block" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="relative mb-12 last:mb-0"
            >
              {/* Timeline dot */}
              <div className="absolute left-6 top-8 w-5 h-5 rounded-full bg-primary border-4 border-background hidden md:block" />

              <Card className="md:ml-20 p-8 border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80 hover:shadow-[0_0_30px_hsl(var(--primary)/0.1)] transition-all duration-500">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Briefcase className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold mb-2">{exp.role}</h3>
                    <p className="text-xl text-primary mb-2">{exp.company}</p>
                    <div className="flex items-center gap-2 text-foreground/60">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                </div>

                <p className="text-foreground/80 mb-6 leading-relaxed">
                  {exp.description}
                </p>

                <div className="space-y-4">
                  <h4 className="font-semibold text-foreground/90 mb-3">Key Responsibilities:</h4>
                  <div className="space-y-3">
                    {exp.responsibilities.map((resp, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-primary text-sm font-semibold">{idx + 1}</span>
                        </div>
                        <p className="text-foreground/70 leading-relaxed flex-1">{resp}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;