import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

const skills = [
  'React Native', 'Swift (iOS)', 'Kotlin (Android)', 'Flutter', 
  'Node.js', 'TypeScript', 'Firebase', 'GraphQL', 'Docker', 'CI/CD'
];

export function AboutSection() {
  const profileImage = PlaceHolderImages.find(p => p.id === 'profile');

  return (
    <section id="about" className="bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <h2 className="text-3xl font-bold tracking-tight text-center font-headline sm:text-4xl">About Me</h2>
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <div className="lg:col-span-1 flex justify-center">
            {profileImage && (
              <div className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden shadow-2xl">
                <Image
                  src={profileImage.imageUrl}
                  alt={profileImage.description}
                  data-ai-hint={profileImage.imageHint}
                  fill
                  className="object-cover"
                />
              </div>
            )}
          </div>
          <div className="lg:col-span-2 space-y-6 text-lg text-muted-foreground">
            <p>
              I am a passionate Full Stack Mobile Developer with over 8 years of experience creating robust, user-friendly, and high-performance applications for iOS and Android. My journey in software development began with a fascination for how a few lines of code could transform into a tangible, useful tool in someone's pocket.
            </p>
            <p>
              Throughout my career, I've had the privilege of working on a diverse range of projects, from innovative startups to large-scale enterprise solutions. I thrive on tackling complex challenges and am dedicated to writing clean, efficient, and maintainable code. My expertise spans the entire mobile development lifecycle, from initial concept and UI/UX design to backend integration and App Store deployment.
            </p>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground font-headline">My Skillset</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map(skill => (
                  <Badge key={skill} variant="secondary" className="text-sm">{skill}</Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
