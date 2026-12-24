import { ImageStackHover } from "@/registry/components/components/image-stack-hover/image-stack-hover";

export default function ImageStackHoverBasic() {
  return (
    <div className="h-100 flex items-center justify-center">
      <ImageStackHover
        images={[
          { id: "one", src: "/samples/image01.png", alt: "Sample image 1" },
          { id: "two", src: "/samples/image02.png", alt: "Sample image 2" },
          { id: "three", src: "/samples/image03.png", alt: "Sample image 3" },
        ]}
      />
    </div>
  );
}
