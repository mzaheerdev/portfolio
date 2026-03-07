"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ImagesIcon,
  ExternalLink,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { images } from "../../constants";

type ProjectImage = string | StaticImageData;

type Project = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  images: ProjectImage[];
  liveUrl?: string;
};

const projects: Project[] = [
  {
    id: "prime-store",
    title: "Prime Store - E-commerce App",
    description:
      "A cross-platform e-commerce app built with Mern Stack, featuring a custom UI, product catalog, shopping cart, and secure checkout process. Integrated with a node-express backend for product management and order processing.",
    tags: ["React js", "Node.js", "Stripe"],
    images: [images.prime1, images.prime2, images.prime3],
    liveUrl: "https://example.com/",
  },
  {
    id: "project-azz-medical",
    title: "Azz Provider Panel - Healthcare App",
    description:
      "A comprehensive provider panel for healthcare professionals, built with React js and Laravel. It offers appointment management, patient records, and real-time notifications, streamlining healthcare services and improving patient care.",
    tags: ["React js", "Laravel", "API Integration", "Lead Developer"],
    images: [images.azz1, images.azz2, images.azz3, images.azz4],
    liveUrl: "https://azzportal.com",
  },
  {
    id: "assistant-app",
    title: "Assistant App - Healthcare Services",
    description:
      "A healthcare assistant app designed to provide assistants with easy access to medical information, appointment scheduling, and health tracking features. Built with React js and Laravel, it offers a user-friendly interface and real-time data synchronization for a seamless healthcare experience.",
    tags: ["React js", "Laravel", "Lead Developer"],
    images: [images.assis1, images.assis2, images.assis3],
    liveUrl: "https://assistant.azzappointments.com/",
  },
  {
    id: "capital-psychiatry",
    title: "Capital Psychiatry Group - Healthcare App",
    description:
      "A mental health app for Capital Psychiatry Group, built with React js and Laravel. It provides patients with access to therapy resources, appointment scheduling, and secure communication with healthcare providers, enhancing mental health support and care.",
    tags: ["React js", "Laravel", "Lead Developer"],
    images: [
      images.cpeg1,
      images.cpeg2,
      images.cpeg3,
      images.cpeg4,
      images.cpeg5,
      images.cpeg6,
    ],
    liveUrl: "https://app.capitalpsychiatrygroup.com/",
  },
  {
    id: "dictatex",
    title: "DictaTex - AI-Powered Transcription App",
    description:
      "An AI-powered transcription app that converts audio recordings into accurate text. Built with React js and Node.js, it utilizes advanced speech recognition technology to provide users with a seamless transcription experience for meetings, interviews, and more.",
    tags: ["React js", "Node.js", "AI Integration"],
    images: [images.dic1, images.dic2, images.dic3],
    liveUrl: "https://qa.dictatex.com/",
  },
];

function ProjectGalleryModal({
  open,
  onClose,
  project,
}: {
  open: boolean;
  onClose: () => void;
  project: Project | null;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!project) return;

      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        setCurrentIndex((prev) => (prev + 1) % project.images.length);
      }
      if (e.key === "ArrowLeft") {
        setCurrentIndex(
          (prev) => (prev - 1 + project.images.length) % project.images.length,
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [open, onClose, project]);

  useEffect(() => {
    setCurrentIndex(0);
  }, [project]);

  if (!open || !project) return null;

  const hasMultipleImages = project.images.length > 1;

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % project.images.length);
  };

  const goPrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + project.images.length) % project.images.length,
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
      onClick={onClose}
    >
      <div
        className="relative flex h-[90vh] w-full max-w-6xl items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close gallery"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 rounded-full bg-white/90 p-2 text-black shadow-md transition hover:scale-105"
        >
          <X className="h-5 w-5" />
        </button>

        {hasMultipleImages && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={goPrev}
              className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-3 text-black shadow-md transition hover:scale-105"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              type="button"
              aria-label="Next image"
              onClick={goNext}
              className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-3 text-black shadow-md transition hover:scale-105"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}

        <div className="relative h-full w-full">
          <Image
            src={project.images[currentIndex]}
            alt={`${project.title} screenshot ${currentIndex + 1}`}
            fill
            sizes="100vw"
            className="object-contain"
            priority
          />
        </div>

        {hasMultipleImages && (
          <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2 rounded-full bg-black/50 px-4 py-2">
            {project.images.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to image ${index + 1}`}
                onClick={() => setCurrentIndex(index)}
                className={`h-2.5 rounded-full transition-all ${
                  currentIndex === index ? "w-6 bg-white" : "w-2.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <section id="projects" className="bg-card">
        <div className="container mx-auto px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              A selection of my work. Each project showcases my commitment to
              quality, performance, and user-centric design.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => {
              const previewImage = project.images[0];

              return (
                <Card
                  key={project.id}
                  className="group flex flex-col overflow-hidden bg-background"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                    <Image
                      src={previewImage}
                      alt={`${project.title} preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-top transition duration-300 "
                    />

                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 via-black/20 to-transparent p-4">
                      <Badge
                        variant="secondary"
                        className="border-0 bg-white/90 text-black"
                      >
                        {project.images.length} Screens
                      </Badge>

                      <Button
                        type="button"
                        size="sm"
                        className="gap-2"
                        onClick={() => setSelectedProject(project)}
                      >
                        <ImagesIcon className="h-4 w-4" />
                        View Screens
                      </Button>
                    </div>
                  </div>

                  <CardHeader>
                    <CardTitle className="font-headline text-xl">
                      {project.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground">
                      {project.description}
                    </p>
                  </CardContent>

                  <CardFooter className="flex-col items-start gap-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    {project.liveUrl && (
                      <Button asChild variant="outline" className="gap-2">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="h-4 w-4" />
                          Preview Live
                        </a>
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <ProjectGalleryModal
        open={!!selectedProject}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
