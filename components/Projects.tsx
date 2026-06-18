"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { featuredProjects, type FeaturedProject } from "@/data/projects";
import { FallbackImage } from "@/components/FallbackImage";
import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";

export function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <MotionSection
      id="work"
      aria-labelledby="featured-work-title"
      className="relative px-5 py-28 sm:px-8 sm:py-36 lg:py-44"
    >
      <div
        aria-hidden
        className="absolute left-1/2 top-24 -z-10 h-72 w-[34rem] -translate-x-1/2 rounded-full bg-blush-50/80 blur-3xl"
      />
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="featured-work-title"
          eyebrow="Featured Work"
          title="Work that turns messy ideas into clear visual stories."
          description="Each card is built like a compact case study, with the challenge, action, result, and skills a viewer needs to understand quickly."
        />

        <div className="mt-14 grid gap-8">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

function ProjectCard({
  project,
  index,
  reduceMotion
}: {
  project: FeaturedProject;
  index: number;
  reduceMotion: boolean | null;
}) {
  const imageHeight =
    project.imageSize === "compact"
      ? "h-[430px] lg:h-[540px]"
      : project.imageSize === "carousel"
        ? "h-[440px] lg:h-[600px]"
        : project.imageSize === "portrait"
          ? "h-[500px] lg:h-[650px]"
          : project.imageSize === "captions"
            ? "min-h-[430px]"
            : "h-[360px] lg:h-[520px]";

  const imagePanel = (
    <motion.div
      className={`bg-blush-50/80 p-4 ${
        index % 2 === 1 ? "lg:order-2" : ""
      } ${imageHeight}`}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.8,
        delay: reduceMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      {project.images?.length ? (
        <ProjectCarousel title={project.title} images={project.images} />
      ) : project.captionSamples?.length ? (
        <CaptionPreview samples={project.captionSamples} />
      ) : (
        <FallbackImage
          src={project.image}
          alt={project.imageAlt}
          label={project.title}
          fit={project.imageFit ?? "cover"}
          loading="eager"
          className="rounded-md shadow-soft transition duration-500 group-hover:scale-[1.015]"
        />
      )}
    </motion.div>
  );

  const textPanel = (
    <motion.div
      className="p-6 sm:p-8 lg:p-10"
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.7,
        delay: reduceMotion ? 0 : 0.12 + index * 0.08,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      <p className="text-sm font-semibold uppercase tracking-[0.08em] text-blush-300">
        {project.category}
      </p>
      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <h3 className="text-balance text-2xl font-semibold text-charcoal sm:text-3xl">
          {project.title}
        </h3>
        {project.externalLink ? (
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-2 text-xs font-semibold text-charcoal shadow-sm transition group-hover:border-blush-200">
            <ExternalLink aria-hidden size={15} />
            Open project
          </span>
        ) : null}
      </div>
      <p className="mt-5 text-sm leading-7 text-subtext sm:text-base">
        {project.description}
      </p>

      <div className="mt-8 grid gap-5">
        <ProjectBlock label="Challenge" text={project.challenge} />
        <ProjectBlock label="Action" text={project.action} />
        <ProjectBlock label="Result" text={project.result} />
      </div>

      <div className="mt-8">
        <p className="text-sm font-semibold text-charcoal">Skills Used</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-line bg-[#FAF9F8] px-3 py-1.5 text-xs font-medium text-subtext"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );

  const cardClassName =
    "group grid overflow-hidden rounded-lg border border-white/80 bg-white/88 shadow-premium backdrop-blur transition duration-500 hover:-translate-y-1 hover:shadow-premium lg:grid-cols-[0.92fr_1.08fr]";
  const motionProps = {
    initial: reduceMotion ? false : { opacity: 0, y: 30 },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.16 },
    transition: {
      duration: 0.72,
      delay: reduceMotion ? 0 : index * 0.08,
      ease: [0.22, 1, 0.36, 1] as const
    }
  };

  if (project.externalLink) {
    return (
      <motion.a
        href={project.externalLink}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${project.title}`}
        className={`${cardClassName} cursor-pointer`}
        {...motionProps}
      >
        {imagePanel}
        {textPanel}
      </motion.a>
    );
  }

  return (
    <motion.article className={cardClassName} {...motionProps}>
      {imagePanel}
      {textPanel}
    </motion.article>
  );
}

function ProjectCarousel({
  title,
  images
}: {
  title: string;
  images: NonNullable<FeaturedProject["images"]>;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || images.length <= 1) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, 4200);

    return () => window.clearInterval(interval);
  }, [images.length, reduceMotion]);

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + images.length) % images.length);
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % images.length);
  };

  return (
    <div className="relative h-full overflow-hidden rounded-md bg-white shadow-soft">
      {images.map((image, index) => (
        <motion.div
          key={image.src}
          aria-hidden={index !== activeIndex}
          className="absolute inset-0"
          animate={{
            opacity: index === activeIndex ? 1 : 0,
            scale: index === activeIndex ? 1 : 0.985
          }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <FallbackImage
            src={image.src}
            alt={image.alt}
            label={`${title} page ${index + 1}`}
            fit="contain"
            loading="eager"
            className="rounded-md"
          />
        </motion.div>
      ))}

      <div className="absolute inset-x-4 top-1/2 flex -translate-y-1/2 justify-between">
        <button
          type="button"
          onClick={showPrevious}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/88 text-charcoal shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-blush-200"
          aria-label="Previous newsletter page"
        >
          <ChevronLeft aria-hidden size={18} />
        </button>
        <button
          type="button"
          onClick={showNext}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/88 text-charcoal shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-blush-200"
          aria-label="Next newsletter page"
        >
          <ChevronRight aria-hidden size={18} />
        </button>
      </div>

      <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-2">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`h-2.5 rounded-full transition ${
              index === activeIndex
                ? "w-7 bg-charcoal"
                : "w-2.5 bg-white/90 ring-1 ring-line"
            }`}
            aria-label={`Show newsletter page ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

function CaptionPreview({
  samples
}: {
  samples: NonNullable<FeaturedProject["captionSamples"]>;
}) {
  return (
    <div className="grid h-full gap-3 overflow-y-auto rounded-md bg-white p-4 shadow-soft">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blush-300">
          Caption Samples
        </p>
        <p className="mt-2 text-sm leading-6 text-subtext">
          Mock captions for student organization and education-focused content.
        </p>
      </div>
      {samples.map((sample) => (
        <article
          key={sample.label}
          className="rounded-lg border border-line bg-[#FAF9F8] p-4 shadow-sm"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-blush-300">
            {sample.label}
          </p>
          <p className="mt-3 text-base font-semibold leading-6 text-charcoal">
            {sample.hook}
          </p>
          <p className="mt-3 text-sm leading-6 text-subtext">
            {sample.details}
          </p>
          <p className="mt-3 text-sm font-semibold text-charcoal">
            {sample.cta}
          </p>
        </article>
      ))}
    </div>
  );
}

function ProjectBlock({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <h4 className="text-sm font-semibold text-charcoal">{label}</h4>
      <p className="mt-2 text-sm leading-7 text-subtext sm:text-base">
        {text}
      </p>
    </div>
  );
}
