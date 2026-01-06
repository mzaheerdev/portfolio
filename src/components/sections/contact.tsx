import { ContactForm } from '@/components/contact-form';

export function ContactSection() {
  return (
    <section id="contact" className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">Get In Touch</h2>
            <p className="text-lg text-muted-foreground">
              Have a project in mind, a question, or just want to say hello? I'd love to hear from you. 
              Fill out the form and I'll get back to you as soon as possible.
            </p>
             <p className="text-lg text-muted-foreground">
              Let's build something amazing together.
            </p>
          </div>
          <div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
