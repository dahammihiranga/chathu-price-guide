
export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  layout: string;
}

export const galleryImages: GalleryImage[] = [
  {
    id: 1,
    src: "/images/weddings/gallery-01.png",
    alt: "A beautiful wedding couple",
    layout: "md:row-span-2",
  },
  {
    id: 2,
    src: "/images/weddings/gallery-02.jpg",
    alt: "Elegant wedding reception",
    layout: "md:col-span-2",
  },
  {
    id: 3,
    src: "/images/weddings/gallery-03.jpg",
    alt: "Beautiful wedding ceremony",
    layout: "",
  },
  {
    id: 4,
    src: "/images/weddings/gallery-04.png",
    alt: "Thoughtfully arranged wedding details",
    layout: "",
  },
  {
    id: 5,
    src: "/images/weddings/gallery-05.jpg",
    alt: "A memorable wedding celebration",
    layout: "md:col-span-2",
  },
  {
    id: 6,
    src: "/images/weddings/gallery-06.jpg",
    alt: "A beautiful wedding moment",
    layout: "",
  },
  {
    id: 7,
    src: "/images/weddings/gallery-07.jpg",
    alt: "A beautiful wedding moment",
    layout: "",
  },
  {
    id: 8,
    src: "/images/weddings/gallery-08.jpg",
    alt: "A beautiful wedding moment",
    layout: "",
  },
  {
    id: 9,
    src: "/images/weddings/gallery-09.jpg",
    alt: "A beautiful wedding moment",
    layout: "",
  },
  {
    id: 10,
    src: "/images/weddings/gallery-10.png",
    alt: "A beautiful wedding moment",
    layout: "",
  },
];
