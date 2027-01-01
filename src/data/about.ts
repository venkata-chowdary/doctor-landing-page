import { Award, GraduationCap, Languages, Users } from "lucide-react";

export const about = {
  listLabel: "About Dr. Phani Vardhan Ch",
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
