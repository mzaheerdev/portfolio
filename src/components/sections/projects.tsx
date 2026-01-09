import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Github, Youtube, ExternalLink } from 'lucide-react';

const projects = [
  {
    id: 'project-food-portal',
    title: 'Pakistan Food Portal Mobile App',
    description: 'Developed Pakistan\'s largest food portal, offering discounts, restaurant details, bank card offers, recipes, and menus, with Google Maps integration and social features.',
    tags: ['Flutter', 'Google Maps', 'Lead Developer'],
    links: {
      apple: 'https://apps.apple.com/us/app/pakistan-food-portal/id6737129770',
      google: 'https://play.google.com/store/apps/details?id=com.pakistanfoodportal.app&pcampaignid=web_share',
    }
  },
  {
    id: 'project-azz-medical',
    title: 'Azz Medical Associates Appointment Booking App',
    description: 'Developed an appointment booking app with real-time availability, integrating with a third-party service (Talkehr) and a Laravel backend.',
    tags: ['Flutter', 'Laravel', 'API Integration', 'Lead Developer'],
     links: {
      apple: 'https://apps.apple.com/pk/app/azz-medical-associtaes/id6477295158',
      google: 'https://play.google.com/store/apps/details?id=com.azzmedical.azzmedical',
    }
  },
  {
    id: 'project-hazir-hoon',
    title: 'Hazir Hoon service provider app',
    description: 'A cross-platform app connecting customers with handymen for home services, featuring real-time updates and push notifications.',
    tags: ['Flutter', 'Firebase', 'Lead Developer'],
    links: {
      youtube: 'https://youtu.be/hamMufgMBPo?si=_kJQwjOKCuPjbSrx',
    }
  },
   {
    id: 'project-foodie-moodie',
    title: 'Foodie Moodie Food ordering app',
    description: 'A multi-vendor food delivery app allowing restaurants to manage their menus and customers to place orders with features like search, order tracking, and payments.',
    tags: ['Flutter', 'Multi-vendor', 'Lead Developer'],
    links: {
      youtube: 'https://youtu.be/jslyPP4Hh-g',
    }
  },
  {
    id: 'project-wanthu',
    title: 'Wanthu Loan Management app',
    description: 'A platform for lenders and borrowers to negotiate customized loan agreements, with features for loan offers, requests with collateral, built on Laravel and Firebase.',
    tags: ['Flutter', 'Laravel', 'Firebase', 'Lead Developer'],
    links: {
      google: 'https://play.google.com/store/apps/details?id=com.wanthu.app&pcampaignid=web_share',
    }
  },
  {
    id: 'project-airsedona',
    title: 'AirSedona Mobile App',
    description: 'An exclusive app for flight attendants to verify tickets using a barcode scanner, fetching passenger and luggage data via API.',
    tags: ['Flutter', 'API Integration', 'Mobile App Developer'],
    links: {}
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
                  <div className="relative w-full h-60 bg-muted">
                    <Image
                      src={projectImage.imageUrl}
                      alt={projectImage.description}
                      data-ai-hint={projectImage.imageHint}
                      fill
                      className="object-contain group-hover:scale-105 transition-transform duration-300"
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
                    {project.links.google && (
                       <Button asChild variant="outline">
                         <a href={project.links.google} target="_blank" rel="noopener noreferrer">
                            Play Store
                         </a>
                       </Button>
                    )}
                     {project.links.apple && (
                       <Button asChild variant="outline">
                         <a href={project.links.apple} target="_blank" rel="noopener noreferrer">
                            App Store
                         </a>
                       </Button>
                    )}
                     {project.links.youtube && (
                       <Button asChild variant="outline">
                         <a href={project.links.youtube} target="_blank" rel="noopener noreferrer">
                            <Youtube className="mr-2 h-4 w-4" />
                            Watch Video
                         </a>
                       </Button>
                    )}
                    {project.links.other && (
                       <Button asChild variant="outline">
                         <a href={project.links.other} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="mr-2 h-4 w-4" />
                            View Project
                         </a>
                       </Button>
                    )}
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
