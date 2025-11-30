import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Technology",
    field: "Computer Science & Engineering",
    institution: "University Name",
    period: "2021 - 2025",
    grade: "CGPA: 8.5/10",
  },
];

const certifications = [
  "Full Stack Web Development - Coursera",
  "Java Programming Masterclass - Udemy",
  "React - The Complete Guide - Udemy",
  "Cloud Computing Fundamentals - AWS",
];

const Education = () => {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-background to-emerald-dark/20">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Education & Certifications</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="space-y-8">
          {/* Education */}
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Card className="p-8 border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-[0_0_30px_hsl(var(--primary)/0.1)] transition-all duration-500">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-7 h-7 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold mb-2">{edu.degree}</h3>
                    <p className="text-lg text-primary mb-2">{edu.field}</p>
                    <p className="text-foreground/70 mb-1">{edu.institution}</p>
                    <div className="flex items-center gap-4 text-foreground/60 text-sm">
                      <span>{edu.period}</span>
                      <span className="w-1 h-1 rounded-full bg-foreground/40" />
                      <span>{edu.grade}</span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card className="p-8 border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-[0_0_30px_hsl(var(--primary)/0.1)] transition-all duration-500">
              <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3">
                <span className="w-2 h-8 bg-primary rounded-full" />
                Professional Certifications
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors duration-300"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                    <span className="text-foreground/80">{cert}</span>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;