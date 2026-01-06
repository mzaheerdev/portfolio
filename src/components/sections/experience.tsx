import { Building, Briefcase } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const experiences = [
  {
    icon: Briefcase,
    role: 'Senior Flutter Developer',
    company: 'Tech Hype Lahore',
    period: 'Jul 2024 - Present',
    description: 'Currently contributing to multiple projects, designing and building sophisticated and highly scalable apps using Flutter. I collaborate closely with project managers to deliver on client requirements and implement best practices in UI/UX.',
  },
  {
    icon: Briefcase,
    role: 'Mobile App Developer',
    company: 'Prime Health Services Lahore',
    period: 'May 2023 - Jul 2024',
    description: 'Contributed to various projects, designing and building scalable apps using Flutter. I worked with project managers to meet client requirements and implemented UI/UX principles to create responsive interfaces.',
  },
  {
    icon: Briefcase,
    role: 'Flutter Developer',
    company: 'Hussain Tech Labz Lahore',
    period: 'Apr 2022 - May 2023',
    description: 'Collaborated with developers and designers to translate wireframes into mobile applications using Flutter for enterprise clients. Worked on projects like Foodie Moodie, Hazir Hoon, Allied College of Sciences App, and Info Motors.',
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">Work Experience</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            My professional journey in mobile application development.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="bg-card border-border hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex justify-center mb-4">
                    <exp.icon className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-center font-headline text-xl">{exp.role}</CardTitle>
                <p className="text-center text-muted-foreground font-semibold">{exp.company}</p>
                <p className="text-center text-sm text-muted-foreground">{exp.period}</p>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground text-sm">{exp.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
