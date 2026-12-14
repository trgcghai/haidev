import { ExpandableCarousel } from "@/registry/components/components/expandable-carousel/expandable-carousel";

const images = [
  {
    id: "sample01",
    src: "/samples/image01.png",
    alt: "Sample image 01",
  },
  {
    id: "sample02",
    src: "/samples/image02.png",
    alt: "Sample image 02",
  },
  {
    id: "sample03",
    src: "/samples/image03.png",
    alt: "Sample image 03",
  },
  {
    id: "sample04",
    src: "/samples/image04.png",
    alt: "Sample image 04",
  },
];

export default function ExpandableCarouselShowAlt() {
  return (
    <ExpandableCarousel
      images={images}
      label="Makeine scenes"
      gap={4}
      className="rounded-xl"
      showAlt
    />
  );
}
