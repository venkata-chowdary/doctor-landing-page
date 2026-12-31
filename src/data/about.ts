import { Award, GraduationCap, Languages, Users } from "lucide-react";

export const about = {
  headingId: "about-heading",
  title: "About Dr. Phani Vardhan Ch",
  clinicPhoto: { src: "/images/clinic.jpg", alt: "Consultation desk beside a window" },
  viewLabel: "View",
  moreLabel: "more",
  lessLabel: "Show less",
  bio: [
    "Dr. Phani Vardhan Ch is a consultant endocrinologist and diabetologist in Hyderabad. He sees adults and children with diabetes, thyroid problems and other hormonal conditions.",
    "He has 15+ years of experience and consults in English, Hindi, Telugu, Kannada and Tamil.",
  ],
  credentials: [
    {
      title: "Qualifications",
      icon: GraduationCap,
      items: ["MBBS", "MD (General Medicine)", "DNB (Internal Medicine), NIMS", "DrNB (Endocrinology)"],
    },
    {
      title: "Fellowships",
      icon: Award,
      items: ["Paediatric Endocrinology", "ESPE", "ISPAD"],
    },
    {
      title: "Memberships",
      icon: Users,
      items: [
        "Endocrine Society of India",
        "Bone and Mineral Society of India",
        "Association of Physicians of India",
        "Endocrine Society (USA and UK)",
        "Thyroid Society of India",
      ],
    },
    {
      title: "Languages",
      icon: Languages,
      items: ["English, Hindi, Telugu, Kannada, Tamil"],
    },
  ],
};
