import { motion } from "framer-motion";
import { Code2, GitBranch, Coffee } from "lucide-react";
import { Card } from "@/components/ui/card";

const expertiseData = [
  {
    icon: Code2,
    title: "API Integration",
    description: "Expert in connecting frontend and backend services through RESTful APIs and third-party integrations.",
  },
  {
    icon: GitBranch,
    title: "Git / Version Control",
    description: "Proficient in collaborative development using Git for code management and team workflows.",
  },
  {
    icon: Coffee,
    title: "Core Java",
    description: "Strong foundation in Java programming with object-oriented design and development principles.",
  },
];

const TechnicalExpertise = () => {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-background to-emerald-dark/30">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Technical Expertise</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {expertiseData.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card className="group relative overflow-hidden p-8 h-full border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-500 hover:shadow-[0_0_30px_hsl(var(--primary)/0.1)]">
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4 group-hover:text-primary transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                
                {/* Animated gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnicalExpertise;