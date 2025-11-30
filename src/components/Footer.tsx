import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 px-6 border-t border-border/30 bg-background/50 backdrop-blur-sm">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-foreground/60">
          <p className="flex items-center gap-2">
            Built with <Heart className="w-4 h-4 text-primary fill-primary" /> by Suvit Kumar Sourav | B.Tech in CSE @ NIMS University</p>
          <p>© {new Date().getFullYear()} All rights reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;