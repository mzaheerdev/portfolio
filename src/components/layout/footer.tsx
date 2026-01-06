import { Github, Linkedin, Twitter, Mail, Phone } from 'lucide-react';
import { Logo } from '@/components/logo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-card text-card-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <Logo />
            <div className="mt-2 flex flex-col sm:flex-row sm:gap-4 text-sm text-muted-foreground justify-center md:justify-start">
              <a href="mailto:mhdramzan.dev@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors justify-center">
                <Mail size={16} />
                <span>mhdramzan.dev@gmail.com</span>
              </a>
              <a href="tel:+923030266746" className="flex items-center gap-2 hover:text-primary transition-colors justify-center mt-1 sm:mt-0">
                <Phone size={16} />
                <span>+92 3030266746</span>
              </a>
            </div>
          </div>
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
