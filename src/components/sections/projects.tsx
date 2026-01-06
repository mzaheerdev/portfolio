import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Github } from 'lucide-react';

const projects = [
  {
    id: 'project-1',
    title: 'ConnectSphere - Social Networking App',
    description: 'A feature-rich social media application designed to connect people through shared interests and events. Includes real-time chat, event creation, and a dynamic news feed.',
    tags: ['React Native', 'Firebase', 'Node.js', 'Redux'],
  },
  {
    id: 'project-2',
    title: 'FitTrack - AI-Powered Fitness Coach',
    description: 'A personal fitness application that uses AI to generate custom workout plans and track progress. Integrated with HealthKit and Google Fit for seamless data syncing.',
    tags: ['SwiftUI', 'Kotlin', 'CoreML', 'Python', 'FastAPI'],
  },
  {
    id: 'project-3',
    title: 'E-Shop - Minimalist E-commerce Platform',
    description: 'A sleek and modern e-commerce app for a fashion brand, focusing on a clean user experience and a secure, fast checkout process with Stripe integration.',
    tags: ['Flutter', 'Stripe', 'GraphQL', 'PostgreSQL'],
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">Featured Projects</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A selection of my work. Each project showcases my commitment to quality, performance, and user-centric design.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => {
            const projectImage = PlaceHolderImages.find(p => p.id === project.id);
            return (
              <Card key={project.id} className="bg-background overflow-hidden flex flex-col group">
                {projectImage && (
                  <div className="relative w-full h-48">
                    <Image
                      src={projectImage.imageUrl}
                      alt={projectImage.description}
                      data-ai-hint={projectImage.imageHint}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="font-headline text-xl">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{project.description}</p>
                </CardContent>
                <CardFooter className="flex-col items-start gap-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                     <Button variant="outline">
                        <Github className="mr-2 h-4 w-4" />
                        Source Code
                     </Button>
                     <Button variant="default">Live Demo</Button>
                  </div>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
