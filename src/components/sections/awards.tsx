import { Award, Trophy, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const awards = [
  {
    icon: Trophy,
    title: 'Developer of the Year',
    issuer: 'Global Tech Awards',
    year: '2023',
    description: 'Recognized for outstanding contributions to mobile application development and innovation.',
  },
  {
    icon: Award,
    title: 'Best UX/UI Design in a Mobile App',
    issuer: 'App Design Conclave',
    year: '2022',
    description: 'Awarded for the intuitive and beautiful design of the "ConnectSphere" social app.',
  },
  {
    icon: Star,
    title: 'Top Rated Freelance Developer',
    issuer: 'Upwork',
    year: '2021',
    description: 'Maintained a 100% Job Success Score for over two consecutive years.',
  },
];

export function AwardsSection() {
  return (
    <section id="awards" className="bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">Awards & Recognition</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A testament to my dedication to excellence and innovation in the field of mobile development.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {awards.map((award, index) => (
            <Card key={index} className="bg-background border-border hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex justify-center mb-4">
                    <award.icon className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-center font-headline text-xl">{award.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="font-semibold">{award.issuer} - {award.year}</p>
                <p className="mt-2 text-muted-foreground text-sm">{award.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
