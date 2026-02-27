import { Building, Briefcase } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const experiences = [
  {
    icon: Briefcase,
    role: "Frontend Developer",
    company: "Prime Health Services, Lahore",
    period: "January 2024 - Present",
    description:
      "Working on large-scale healthcare platforms including Employee Tracking System, AzzAppointment MA Assistant & Provider Panel, and Capital Psychiatry Group. Building responsive dashboards using React.js, Next.js, and Tailwind CSS. Integrating RESTful APIs for seamless frontend-backend communication while focusing on performance optimization, scalability, and maintainable architecture.",
  },
  {
    icon: Building,
    role: "Web Developer Internee",
    company: "Hussain Tech Labz, Lahore",
    period: "October 2023 - December 2023",
    description:
      "Gained hands-on experience in developing responsive web applications using React.js and Next.js. Implemented user-friendly interfaces, integrated APIs, and collaborated with senior developers to deliver clean, efficient, and production-ready code following industry best practices.",
  },
  {
    icon: Building,
    role: "Frontend Trainee",
    company: "SeeBiz Pvt Ltd, Lahore",
    period: "June 2023 - September 2023",
    description:
      "Successfully completed a hands-on MERN Stack training program, building full-stack applications using MongoDB, Express.js, React.js, and Node.js. Implemented RESTful APIs, authentication systems, and responsive UI components while following industry best practices and Agile development methodologies.",
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="bg-background">
      <div className="container mx-auto px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Work Experience
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            My professional journey in web development.
          </p>
        </div>

        <div className="relative mx-auto mt-14 max-w-5xl">
          {/* Timeline line:
              - Mobile: left side
              - Desktop: center */}
          <div className="absolute left-4 top-0 h-full w-px bg-border md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-10 md:space-y-14">
            {experiences.map((exp, index) => {
              const Icon = exp.icon;
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={index}
                  className="relative grid grid-cols-1 md:grid-cols-2"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 top-6 z-10 h-4 w-4 -translate-x-1/2 rounded-full bg-primary ring-4 ring-background md:left-1/2 md:-translate-x-1/2" />

                  {/* Mobile: always on the right with padding-left
                      Desktop: alternate left/right */}
                  <div
                    className={[
                      "pl-10 md:pl-0",
                      isLeft ? "md:pr-10" : "md:col-start-2 md:pl-10",
                    ].join(" ")}
                  >
                    <Card className="bg-card border-border shadow-sm transition-shadow duration-300 hover:shadow-lg">
                      <CardHeader>
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                            <Icon className="h-5 w-5 text-primary" />
                          </span>

                          <div className="min-w-0">
                            <CardTitle className="font-headline text-xl">
                              {exp.role}
                            </CardTitle>
                            <p className="font-semibold text-muted-foreground">
                              {exp.company}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {exp.period}
                            </p>
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {exp.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Desktop empty column for alternating layout */}
                  <div
                    className={[
                      "hidden md:block",
                      isLeft ? "md:col-start-2" : "md:col-start-1",
                    ].join(" ")}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
