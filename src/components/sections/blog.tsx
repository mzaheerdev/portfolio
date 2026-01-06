import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    id: 'blog-1',
    title: 'The Future of Cross-Platform: A Deep Dive into React Native vs. Flutter',
    excerpt: 'Exploring the nuances, performance, and development ecosystems of the two leading cross-platform frameworks.',
    date: 'April 15, 2024',
  },
  {
    id: 'blog-2',
    title: 'State Management in Modern Mobile Apps',
    excerpt: 'A comprehensive guide to choosing the right state management library for your next big project.',
    date: 'March 22, 2024',
  },
  {
    id: 'blog-3',
    title: 'Mastering Backend-as-a-Service: Why Firebase is a Game-Changer',
    excerpt: 'How leveraging Firebase can accelerate your development process and help you build scalable applications faster.',
    date: 'February 10, 2024',
  },
];

export function BlogSection() {
  return (
    <section id="blog" className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">From My Blog</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Sharing insights on development, design, and the latest industry trends.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => {
            const postImage = PlaceHolderImages.find(p => p.id === post.id);
            return (
              <Card key={post.id} className="overflow-hidden flex flex-col group">
                {postImage && (
                  <div className="relative w-full h-48">
                    <Image
                      src={postImage.imageUrl}
                      alt={postImage.description}
                      data-ai-hint={postImage.imageHint}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <CardHeader>
                  <p className="text-sm text-muted-foreground">{post.date}</p>
                  <CardTitle className="font-headline text-xl leading-snug">{post.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{post.excerpt}</p>
                </CardContent>
                <div className="p-6 pt-0">
                   <Button variant="link" className="p-0 h-auto text-primary">
                    Read More <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
