import Image from "next/image";

type ProjectPreviewProps = {
  image: string;
  imageAlt: string;
  isPlaceholder: boolean;
  category: string;
  period: string;
  sizes?: string;
};

export default function ProjectPreview({
  image,
  imageAlt,
  isPlaceholder,
  category,
  period,
  sizes = "(max-width: 1023px) 100vw, 48vw",
}: ProjectPreviewProps) {
  return (
    <div className="gallery-frame__visual">
      <Image
        src={image}
        alt={imageAlt}
        fill
        sizes={sizes}
        className="object-cover"
      />
      <div className="gallery-frame__caption">
        <span>{category}</span>
        <span>{period}</span>
      </div>
      {isPlaceholder ? (
        <span className="gallery-frame__preview">Project preview</span>
      ) : null}
      <svg
        viewBox="0 0 1000 640"
        preserveAspectRatio="none"
        className="gallery-frame__stroke"
        aria-hidden="true"
      >
        <path d="M8 16C221 5 409 22 621 11C773 3 887 14 991 9L988 627C796 637 590 619 403 631C239 640 110 625 12 633Z" />
      </svg>
    </div>
  );
}
