import { Activity, Baby, Bone, Dumbbell, FlaskConical, HeartPulse, Scale, Stethoscope, Venus } from "lucide-react";

const conditions = [
  { title: "Diabetes", text: "Care for type 1, type 2 and gestational diabetes, with help managing blood sugar day to day.", icon: Activity },
  { title: "Thyroid disorders", text: "Assessment and treatment for an underactive or overactive thyroid and thyroid nodules.", icon: HeartPulse },
  { title: "PCOS and women's hormones", text: "Help with irregular periods, PCOS and other hormonal concerns in women.", icon: Venus },
  { title: "Male hormonal health", text: "Assessment of low testosterone and other hormonal concerns in men.", icon: Dumbbell },
  { title: "Obesity and metabolic health", text: "Support for weight and metabolic problems linked to hormones.", icon: Scale },
  { title: "Bone and calcium", text: "Care for weak bones, osteoporosis and calcium or vitamin D problems.", icon: Bone },
  { title: "Pituitary, adrenal and parathyroid", text: "Evaluation of conditions affecting these glands.", icon: FlaskConical },
  { title: "Growth and puberty", text: "Assessment for children with short stature or early or delayed puberty.", icon: Stethoscope },
  { title: "Paediatric endocrinology", text: "Hormonal and diabetes care for infants, children and teenagers.", icon: Baby },
];

export const services = {
  headingId: "services-heading",
  title: "Conditions we care for",
  lead: "Care for adults and children with diabetes, thyroid and other hormonal conditions.",
  viewAll: `View all ${conditions.length} conditions`,
  pageHref: "/conditions",
  backLabel: "Back to home",
  items: conditions,
};
