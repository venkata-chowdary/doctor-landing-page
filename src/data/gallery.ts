export const gallery = {
  headingId: "gallery-heading",
  title: "Inside the clinic",
  lead: "Reception, waiting area and consultation rooms.",
  photoPending: "Photo to be added",
  photos: [
    { name: "Reception", alt: "Clinic reception", src: "/images/reception.jpg" },
    { name: "Consultation room", alt: "Consultation room", src: "/images/consultation.jpg" },
    { name: "Waiting area", alt: "Waiting area", src: "/images/waiting.jpg" },
    { name: "Examination room", alt: "Examination room", src: "/images/examination.jpg" },
    { name: "Clinic entrance", alt: "Clinic entrance", src: "/images/entrance.jpg" },
  ] as { name: string; alt: string; src?: string }[],
};
