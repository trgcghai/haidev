import { ExpandableCarousel } from "@/registry/components/components/expandable-carousel/expandable-carousel";

const images = [
  {
    id: "sample05",
    src: "/samples/image05.png",
    alt: "Sample image 05",
  },
  {
    id: "sample06",
    src: "/samples/image06.png",
    alt: "Sample image 06",
  },
  {
    id: "sample07",
    src: "/samples/image07.png",
    alt: "Sample image 07",
  },
  {
    id: "sample08",
    src: "/samples/image08.png",
    alt: "Sample image 08",
  },
];

export default function ExpandableCarouselSquare() {
  return (
    <ExpandableCarousel
      images={images}
      ratio="square"
      label="Makeine scenes"
      gap={4}
      className="rounded-xl"
    />
  );
}
