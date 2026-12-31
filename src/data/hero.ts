import { clinic } from "./clinic";

export const hero = {
  headingId: "hero-heading",
  portrait: { src: "/images/doctor.jpg", alt: `Portrait of ${clinic.name}` },
  callPrefix: "Call",
  facts: [
    { title: clinic.timings.days, detail: "Clinic consultations" },
    { title: "Online consultation", detail: clinic.onlineConsultation },
    { title: "Adults and children", detail: "Diabetes, thyroid and hormones" },
    { title: "Five languages", detail: clinic.languages.join(", ") },
  ],
};
