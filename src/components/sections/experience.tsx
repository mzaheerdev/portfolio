import { Building, Briefcase } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const experiences = [
  {
    icon: Briefcase,
    role: "Senior Flutter Developer",
    company: "Tech Hype Lahore",
    period: "Jul 2024 - Present",
    description:
      "Currently contributing to multiple projects, designing and building sophisticated and highly scalable apps using Flutter. I collaborate closely with project managers to deliver on client requirements and implement best practices in UI/UX.",
  },
  {
    icon: Briefcase,
    role: "Mobile App Developer",
    company: "Prime Health Services Lahore",
    period: "May 2023 - Jul 2024",
    description:
      "Contributed to various projects, designing and building scalable apps using Flutter. I worked with project managers to meet client requirements and implemented UI/UX principles to create responsive interfaces.",
  },
  {
    icon: Briefcase,
    role: "Flutter Developer",
    company: "Hussain Tech Labz Lahore",
    period: "Apr 2022 - May 2023",
    description:
      "Collaborated with developers and designers to translate wireframes into mobile applications using Flutter for enterprise clients. Worked on projects like Foodie Moodie, Hazir Hoon, Allied College of Sciences App, and Info Motors.",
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
