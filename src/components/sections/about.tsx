import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { images } from "../../constants";

const skills = [
  "Flutter app development",
  "OOP",
  "MVVM",
  "Provider",
  "GetX",
  "Bloc",
  "Responsive UI",
  "CI/CD",
  "Push Notifications",
  "Firebase",
  "Google Maps SDK",
  "Pusher",
  "REST APIs",
  "Git",
  "Unit Testing",
  "Widget Testing",
  "Localization",
  "sqflite",
  "getstorage",
  "Android Native (Java - Kotlin)",
];

export function AboutSection() {
  const profileImage = PlaceHolderImages.find((p) => p.id === "profile");

  return (
    <section id="about" className="relative bg-card overflow-hidden">
      <div className="container mx-auto px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          {/* Heading */}
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight font-headline text-foreground sm:text-4xl">
              About Me
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground">
              Passionate about building scalable and high-performance mobile
              apps.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            {/* LEFT SIDE — GIF */}
            <div className="relative flex justify-center  h-full w-full">
              {/* Glow effect */}
              {/* <div className="absolute h-72 w-72 rounded-full bg-primary/20 blur-3xl" /> */}

              <div className="relative ">
                <svg
                  viewBox="0 0 800 600"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="h-full w-full object-contain"
                >
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                      <stop
                        offset="0"
                        stopColor="hsl(var(--primary))"
                        stopOpacity="0.28"
                      />
                      <stop
                        offset="1"
                        stopColor="hsl(var(--accent))"
                        stopOpacity="0.22"
                      />
                    </linearGradient>
                    <linearGradient id="g2" x1="0" y1="1" x2="1" y2="0">
                      <stop
                        offset="0"
                        stopColor="hsl(var(--primary))"
                        stopOpacity="0.2"
                      />
                      <stop
                        offset="1"
                        stopColor="hsl(var(--accent))"
                        stopOpacity="0.18"
                      />
                    </linearGradient>
                    <filter
                      id="soft"
                      x="-20%"
                      y="-20%"
                      width="140%"
                      height="140%"
                    >
                      <feGaussianBlur stdDeviation="10" result="b" />
                      <feMerge>
                        <feMergeNode in="b" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Background blobs */}
                  <circle
                    cx="220"
                    cy="160"
                    r="120"
                    fill="url(#g1)"
                    filter="url(#soft)"
                  />
                  <circle
                    cx="620"
                    cy="210"
                    r="110"
                    fill="url(#g2)"
                    filter="url(#soft)"
                  />
                  <circle
                    cx="520"
                    cy="430"
                    r="140"
                    fill="url(#g1)"
                    filter="url(#soft)"
                  />

                  {/* Desk */}
                  <rect
                    x="110"
                    y="420"
                    width="580"
                    height="28"
                    rx="14"
                    fill="hsl(var(--border))"
                  />
                  <rect
                    x="130"
                    y="438"
                    width="540"
                    height="18"
                    rx="9"
                    fill="hsl(var(--muted))"
                    opacity="0.9"
                  />

                  {/* Laptop */}
                  <rect
                    x="250"
                    y="275"
                    width="300"
                    height="190"
                    rx="18"
                    fill="hsl(var(--card))"
                    stroke="hsl(var(--border))"
                    strokeWidth="3"
                  />
                  <rect
                    x="270"
                    y="295"
                    width="260"
                    height="140"
                    rx="12"
                    fill="hsl(var(--background))"
                    stroke="hsl(var(--border))"
                    strokeWidth="2"
                  />
                  {/* Code lines */}
                  <rect
                    x="290"
                    y="315"
                    width="160"
                    height="10"
                    rx="5"
                    fill="hsl(var(--accent))"
                    opacity="0.7"
                  />
                  <rect
                    x="290"
                    y="337"
                    width="210"
                    height="10"
                    rx="5"
                    fill="hsl(var(--muted-foreground))"
                    opacity="0.35"
                  />
                  <rect
                    x="290"
                    y="359"
                    width="190"
                    height="10"
                    rx="5"
                    fill="hsl(var(--muted-foreground))"
                    opacity="0.35"
                  />
                  <rect
                    x="290"
                    y="381"
                    width="130"
                    height="10"
                    rx="5"
                    fill="hsl(var(--primary))"
                    opacity="0.55"
                  />

                  {/* Keyboard base */}
                  <path
                    d="M220 465h360c18 0 34 12 38 29l4 16H178l4-16c4-17 20-29 38-29z"
                    fill="hsl(var(--card))"
                    stroke="hsl(var(--border))"
                    strokeWidth="3"
                  />
                  <rect
                    x="290"
                    y="485"
                    width="220"
                    height="16"
                    rx="8"
                    fill="hsl(var(--muted))"
                    opacity="0.9"
                  />

                  {/* Person */}
                  {/* Head */}
                  <circle
                    cx="195"
                    cy="265"
                    r="48"
                    fill="hsl(var(--card))"
                    stroke="hsl(var(--border))"
                    strokeWidth="3"
                  />
                  {/* Hair */}
                  <path
                    d="M155 265c0-30 22-52 52-52 22 0 40 10 48 26-10-6-24-10-39-7-22 4-41 18-61 33z"
                    fill="hsl(var(--foreground))"
                    opacity="0.18"
                  />
                  {/* Body */}
                  <path
                    d="M125 400c6-58 36-92 85-92s79 34 85 92c-28 20-60 30-85 30s-57-10-85-30z"
                    fill="hsl(var(--card))"
                    stroke="hsl(var(--border))"
                    strokeWidth="3"
                  />
                  {/* Shirt accent */}
                  <path
                    d="M158 332c12 18 28 28 52 28s40-10 52-28c10 8 18 18 23 30-26 20-54 30-75 30s-49-10-75-30c5-12 13-22 23-30z"
                    fill="hsl(var(--primary))"
                    opacity="0.18"
                  />

                  {/* Arm */}
                  <path
                    d="M260 370c-18-10-42-10-60 0-15 8-28 22-34 40l50 24c6-14 14-24 24-30 10-7 24-7 35 0l-15-34z"
                    fill="hsl(var(--card))"
                    stroke="hsl(var(--border))"
                    strokeWidth="3"
                  />

                  {/* Mug */}
                  <rect
                    x="585"
                    y="380"
                    width="64"
                    height="70"
                    rx="14"
                    fill="hsl(var(--card))"
                    stroke="hsl(var(--border))"
                    strokeWidth="3"
                  />
                  <path
                    d="M649 398h10c16 0 28 12 28 28s-12 28-28 28h-10"
                    fill="none"
                    stroke="hsl(var(--border))"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M604 372c6-16 18-22 36-22"
                    stroke="hsl(var(--accent))"
                    strokeWidth="6"
                    strokeLinecap="round"
                    opacity="0.5"
                  />
                </svg>
                {/* <img
                  src="/assets/dev-working.gif"
                  alt="Developer working"
                  className="w-full max-w-md object-contain"
                /> */}
              </div>
            </div>

            {/* RIGHT SIDE — TEXT */}
            <div className="space-y-6">
              <div className="rounded-2xl border bg-background/60 p-6 shadow-sm backdrop-blur">
                <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                  Experienced{" "}
                  <span className="font-semibold text-foreground">
                    Senior Flutter Developer
                  </span>{" "}
                  with 4 years of hands-on expertise in
                  <span className="font-semibold text-foreground">
                    {" "}
                    Flutter, Dart, Firebase, and Android Native (Java - Kotlin)
                  </span>
                  , along with strong knowledge of RESTful APIs and GraphQL. I
                  specialize in building responsive and scalable mobile
                  applications focused on performance, maintainability, and
                  delivering excellent user experiences.
                </p>

                <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                  I am an experienced developer with 3 years of extensive
                  expertise in mobile app development, particularly in hybrid
                  app development. I am proficient in Dart, Flutter SDK, and
                  related libraries, and I have a strong understanding of
                  RESTful APIs and JSON data modeling. I am skilled in version
                  control, continuous integration, and Agile methodologies. I
                  excel in problem-solving and thrive in dynamic environments. I
                  am comfortable with Android (Java - Kotlin) and API
                  development, and I am interested in iOS (Swift) development.
                </p>
              </div>

              {/* Skills */}
              <div className="rounded-2xl border bg-background/60 p-6 shadow-sm backdrop-blur">
                <h3 className="text-xl font-semibold text-foreground font-headline">
                  My Skillset
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="rounded-full px-3 py-1 text-sm"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="flex gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow transition hover:opacity-90"
                >
                  Let’s Work Together
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
