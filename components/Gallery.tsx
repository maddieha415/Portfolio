"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ZoomIn,
  X
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  galleryItems,
  type CaptionSample,
  type GalleryCategory,
  type GalleryItem
} from "@/data/gallery";
import { FallbackImage } from "@/components/FallbackImage";
import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";

type ArchiveFilter = GalleryCategory | "All";

const archiveFilters: Array<{ label: string; value: ArchiveFilter }> = [
  { label: "All", value: "All" },
  { label: "Brand", value: "Brand / Service Ads" },
  { label: "Social Media Content", value: "Social Media Content" },
  { label: "Newsletter / Editorial", value: "Newsletter / Editorial Design" },
  { label: "Website / Digital Experience", value: "Website / Digital Experience" },
  { label: "Product / Marketing Mockups", value: "Product / Marketing Mockups" }
];

export function Gallery() {
  const reduceMotion = useReducedMotion();
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<ArchiveFilter>("All");

  const filteredItems = useMemo(
    () =>
      activeFilter === "All"
        ? galleryItems
        : galleryItems.filter((item) => item.category === activeFilter),
    [activeFilter]
  );

  return (
    <MotionSection
      id="work"
      aria-labelledby="visual-archive-title"
      className="bg-white px-5 py-28 sm:px-8 sm:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="visual-archive-title"
          eyebrow="Visual Archive"
          title="A visual archive of brand, content, and digital work."
        />

        <div
          className="mt-10 flex gap-2 overflow-x-auto rounded-full border border-line bg-[#FAFAFA] p-1.5"
          aria-label="Visual archive categories"
        >
          {archiveFilters.map((filter) => {
            const isActive = activeFilter === filter.value;

            return (
              <button
                key={filter.value}
                type="button"
                onMouseEnter={() => setActiveFilter(filter.value)}
                onFocus={() => setActiveFilter(filter.value)}
                onClick={() => setActiveFilter(filter.value)}
                className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? "bg-white text-charcoal shadow-sm"
                    : "text-subtext hover:bg-white/70 hover:text-charcoal"
                }`}
                aria-pressed={isActive}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <motion.div
          key={activeFilter}
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          {filteredItems.map((item, itemIndex) => (
            <motion.div
              key={item.title}
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 18
                    }
              }
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{
                duration: 0.42,
                delay: reduceMotion ? 0 : itemIndex * 0.045,
                ease: [0.22, 1, 0.36, 1]
              }}
            >
              <ArchiveCard
                item={item}
                onOpen={() => setSelectedItem(item)}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <ArchiveModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </MotionSection>
  );
}

function ArchiveCard({
  item,
  onOpen
}: {
  item: GalleryItem;
  onOpen: () => void;
}) {
  return (
    <article className="group relative h-full overflow-hidden rounded-lg border border-line bg-[#FAFAFA] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blush-100 hover:bg-white hover:shadow-premium">
      <button
        type="button"
        onClick={onOpen}
        className="h-full w-full text-left"
      >
        <div className="aspect-[4/3] bg-blush-50/70 p-3">
          <FallbackImage
            src={item.image}
            alt={item.imageAlt}
            label={item.title}
            fit="contain"
            className="rounded-md transition duration-700 group-hover:scale-[1.018]"
          />
        </div>
        <div className="p-5">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-blush-400">
            {item.category}
          </p>
          <h4 className="mt-3 pr-12 text-lg font-semibold leading-snug text-charcoal">
            {item.title}
          </h4>
        </div>
      </button>
      {item.externalLink ? (
        <a
          href={item.externalLink}
          target="_blank"
          rel="noreferrer"
          className="absolute bottom-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-charcoal transition hover:border-blush-200"
          aria-label={`Open ${item.title}`}
        >
          <ExternalLink aria-hidden size={15} />
        </a>
      ) : null}
    </article>
  );
}

function ArchiveModal({
  item,
  onClose
}: {
  item: GalleryItem | null;
  onClose: () => void;
}) {
  const [zoomImage, setZoomImage] = useState<string | null>(null);

  useEffect(() => {
    if (!item) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (zoomImage) {
          setZoomImage(null);
        } else {
          onClose();
        }
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, onClose, zoomImage]);

  useEffect(() => {
    setZoomImage(null);
  }, [item?.title]);

  return (
    <AnimatePresence>
      {item ? (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-charcoal/40 px-4 py-6 backdrop-blur-md sm:px-6"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={onClose}
        >
          <motion.div
            className="relative grid max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-xl border border-white/60 bg-white shadow-premium lg:grid-cols-[1.18fr_0.82fr] lg:overflow-hidden"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/88 text-charcoal shadow-sm backdrop-blur transition hover:border-blush-200"
              aria-label="Close visual preview"
            >
              <X aria-hidden size={18} />
            </button>

            <div className="min-h-0 overflow-y-auto bg-[#FAFAFA] p-4 sm:p-6">
              <PreviewPanel item={item} onZoom={setZoomImage} />
            </div>

            <div className="flex min-h-0 flex-col justify-center overflow-y-auto p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blush-400">
                {item.category}
              </p>
              <h3 className="mt-4 text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
                {item.title}
              </h3>
              <p className="mt-5 text-base leading-8 text-subtext">
                {item.description}
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-line bg-[#FAFAFA] px-3 py-1.5 text-xs font-semibold text-charcoal"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              {item.externalLink ? (
                <a
                  href={item.externalLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-charcoal px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-ink"
                >
                  View Link
                  <ExternalLink aria-hidden size={16} />
                </a>
              ) : null}
            </div>
          </motion.div>

          <ImageZoom
            image={zoomImage}
            title={item.title}
            onClose={() => setZoomImage(null)}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function PreviewPanel({
  item,
  onZoom
}: {
  item: GalleryItem;
  onZoom: (image: string) => void;
}) {
  if (item.images?.length) {
    return <ArchiveCarousel item={item} onZoom={onZoom} />;
  }

  if (item.captionSamples?.length) {
    return (
      <div className="grid h-full gap-4 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="relative min-h-[18rem] rounded-lg bg-blush-50 p-3">
          <ZoomButton onClick={() => onZoom(item.image)} />
          <FallbackImage
            src={item.image}
            alt={item.imageAlt}
            label={item.title}
            fit="contain"
            className="rounded-md"
          />
        </div>
        <CaptionCluster samples={item.captionSamples} />
      </div>
    );
  }

  return (
    <div className="relative min-h-[24rem] rounded-lg bg-blush-50 p-3 lg:min-h-[34rem]">
      <ZoomButton onClick={() => onZoom(item.image)} />
      <FallbackImage
        src={item.image}
        alt={item.imageAlt}
        label={item.title}
        fit="contain"
        className="rounded-md"
      />
    </div>
  );
}

function ArchiveCarousel({
  item,
  onZoom
}: {
  item: GalleryItem;
  onZoom: (image: string) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const images = item.images ?? [item.image];

  useEffect(() => {
    if (images.length < 2) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [images.length]);

  const goToSlide = (index: number) => {
    setActiveIndex((index + images.length) % images.length);
  };

  return (
    <div className="flex h-full min-h-[26rem] flex-col rounded-lg bg-blush-50 p-3 lg:min-h-[36rem]">
      <div className="relative min-h-0 flex-1 overflow-hidden rounded-md bg-white">
        <ZoomButton onClick={() => onZoom(images[activeIndex])} />
        <AnimatePresence mode="wait">
          <motion.div
            key={images[activeIndex]}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          >
            <FallbackImage
              src={images[activeIndex]}
              alt={`${item.title} page ${activeIndex + 1}`}
              label={`${item.title} page ${activeIndex + 1}`}
              fit="contain"
              className="rounded-md"
            />
          </motion.div>
        </AnimatePresence>

        {images.length > 1 ? (
          <>
            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1)}
              className="absolute left-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white/82 text-charcoal shadow-sm backdrop-blur transition hover:border-blush-200"
              aria-label="Previous newsletter page"
            >
              <ChevronLeft aria-hidden size={18} />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1)}
              className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white/82 text-charcoal shadow-sm backdrop-blur transition hover:border-blush-200"
              aria-label="Next newsletter page"
            >
              <ChevronRight aria-hidden size={18} />
            </button>
          </>
        ) : null}
      </div>

      {images.length > 1 ? (
        <div className="mt-4 flex items-center justify-center gap-2">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => goToSlide(index)}
              className={`h-2.5 rounded-full transition ${
                activeIndex === index
                  ? "w-7 bg-blush-400"
                  : "w-2.5 bg-line hover:bg-blush-200"
              }`}
              aria-label={`Show newsletter page ${index + 1}`}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

function ZoomButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="absolute left-3 top-3 z-10 inline-flex items-center gap-2 rounded-full border border-line bg-white/88 px-3 py-2 text-xs font-semibold text-charcoal shadow-sm backdrop-blur transition hover:border-blush-200"
      aria-label="Enlarge image"
    >
      <ZoomIn aria-hidden size={14} />
      Zoom
    </button>
  );
}

function ImageZoom({
  image,
  title,
  onClose
}: {
  image: string | null;
  title: string;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {image ? (
        <motion.div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-charcoal/70 p-4 backdrop-blur-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            event.stopPropagation();
            onClose();
          }}
        >
          <motion.div
            className="relative h-full max-h-[92vh] w-full max-w-6xl rounded-xl bg-white p-3 shadow-premium"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/90 text-charcoal shadow-sm backdrop-blur transition hover:border-blush-200"
              aria-label="Close enlarged image"
            >
              <X aria-hidden size={18} />
            </button>
            <FallbackImage
              src={image}
              alt={`${title} enlarged preview`}
              label={title}
              fit="contain"
              className="rounded-lg"
            />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function CaptionCluster({ samples }: { samples: CaptionSample[] }) {
  return (
    <div className="grid content-center gap-3">
      {samples.map((sample) => (
        <div
          key={sample.label}
          className="rounded-lg border border-line bg-white/88 p-4 shadow-sm"
        >
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-blush-400">
            {sample.label}
          </p>
          <p className="mt-2 text-base font-semibold text-charcoal">
            {sample.hook}
          </p>
          <p className="mt-2 text-sm leading-6 text-subtext">
            {sample.details}
          </p>
          <p className="mt-3 text-sm font-semibold text-charcoal">
            {sample.cta}
          </p>
        </div>
      ))}
    </div>
  );
}
