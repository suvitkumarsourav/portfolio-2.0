import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const skillsData = {
  frontend: [
    "React.js",
    "JavaScript/ES6+",
    "HTML5 & CSS3",
    "Responsive Design",
    "UI/UX Principles",
    "Tailwind CSS",
  ],
  backend: [
    "Node.js",
    "Python",
    "SQL Databases",
    "RESTful APIs",
    "Express.js",
    "API Design",
  ],
};

const Skills = () => {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-emerald-dark/30 to-background">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Full Stack Development Skills</h2>
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
            Comprehensive expertise across the entire development stack
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Frontend Skills */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card className="p-8 h-full border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-[0_0_30px_hsl(var(--primary)/0.1)] transition-all duration-500">
              <h3 className="text-2xl font-semibold mb-6 text-primary">Frontend Technologies</h3>
              <div className="flex flex-wrap gap-3">
                {skillsData.frontend.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Badge 
                      variant="secondary" 
                      className="px-4 py-2 text-sm bg-secondary/50 hover:bg-primary/20 hover:text-primary hover:scale-105 transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Backend Skills */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card className="p-8 h-full border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-[0_0_30px_hsl(var(--primary)/0.1)] transition-all duration-500">
              <h3 className="text-2xl font-semibold mb-6 text-primary">Backend Technologies</h3>
              <div className="flex flex-wrap gap-3">
                {skillsData.backend.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Badge 
                      variant="secondary" 
                      className="px-4 py-2 text-sm bg-secondary/50 hover:bg-primary/20 hover:text-primary hover:scale-105 transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </Badge>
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

export default Skills;