import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';

const skills = [
  'Flutter app development',
  'OOP',
  'MVVM',
  'Provider',
  'GetX',
  'Bloc',
  'Responsive UI',
  'CI/CD',
  'Push Notifications',
  'Firebase',
  'Google Maps SDK',
  'Pusher',
  'REST APIs',
  'Git',
  'Unit Testing',
  'Widget Testing',
  'Localization',
  'sqflite',
  'getstorage',
  'Android Native (Java - Kotlin)',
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
              I am an experienced developer with 3 years of extensive expertise in mobile app development, particularly in hybrid app development. I am Proficient in Dart, Flutter SDK, and related libraries and I have a strong understanding of RESTful APIs and JSON data modeling. 
            </p>
            <p>
              I am skilled in version control, continuous integration, and Agile methodologies. Excels in problem-solving and thrives in dynamic environments. Comfortable with Android (Java - Kotlin), and API development and interested in iOS (Swift) development.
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
