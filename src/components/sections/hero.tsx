"use client";

import { Button } from '@/components/ui/button';
import { MoveRight } from 'lucide-react';

export function HeroSection() {
  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="min-h-screen flex items-center justify-center text-center">
          <div className="max-w-3xl space-y-8">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold font-headline tracking-tight">
              Senior Flutter Developer
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              I am an experienced developer with 3 years of extensive expertise in mobile app development, particularly in hybrid app development. Proficient in Dart, Flutter SDK, and related libraries.
            </p>
            <div className="flex justify-center">
              <a href="#contact" onClick={handleScrollToContact}>
                <Button size="lg">
                  Get In Touch
                  <MoveRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
