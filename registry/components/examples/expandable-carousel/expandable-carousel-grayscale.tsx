"use client";

import { useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ExpandableCarousel } from "@/registry/components/components/expandable-carousel/expandable-carousel";

const images = [
  { id: "sample01", src: "/samples/image01.png", alt: "Sample image 01" },
  { id: "sample02", src: "/samples/image02.png", alt: "Sample image 02" },
  { id: "sample03", src: "/samples/image03.png", alt: "Sample image 03" },
  { id: "sample04", src: "/samples/image04.png", alt: "Sample image 04" },
];

const modes = [
  { value: "none", label: "None" },
  { value: "inactive", label: "Inactive panels" },
  { value: "all", label: "All panels" },
] as const;

export default function ExpandableCarouselGrayscale() {
  const [grayscale, setGrayscale] =
    useState<(typeof modes)[number]["value"]>("inactive");

  return (
    <div className="grid w-full gap-4">
      <RadioGroup
        aria-label="Grayscale mode"
        value={grayscale}
        onValueChange={setGrayscale}
        className="flex flex-wrap gap-4"
      >
        {modes.map(({ value, label }) => (
          <label key={value} className="flex items-center gap-2 text-sm">
            <RadioGroupItem value={value} />
            {label}
          </label>
        ))}
      </RadioGroup>
      <ExpandableCarousel
        images={images}
        label="Makeine scenes"
        grayscale={grayscale}
        className="rounded-xl"
      />
    </div>
  );
}
