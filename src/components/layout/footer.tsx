import { Github, Linkedin, Twitter } from 'lucide-react';
import { Logo } from '@/components/logo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-card text-card-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <Logo />
          <div className="flex gap-4">
            <a href="https://github.com/m-ramzan-dev" aria-label="GitHub" className="text-muted-foreground hover:text-primary transition-colors" target="_blank" rel="noopener noreferrer">
              <Github size={20} />
            </a>
            <a href="https://pk.linkedin.com/in/m-ramzan-dev" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors" target="_blank" rel="noopener noreferrer">
              <Linkedin size={20} />
            </a>
            <a href="#" aria-label="Twitter" className="text-muted-foreground hover:text-primary transition-colors">
              <Twitter size={20} />
            </a>
          </div>
        </div>
        <div className="mt-6 text-center text-sm text-muted-foreground border-t border-border pt-6">
          <p>&copy; {year} Muhammad Ramzan. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
