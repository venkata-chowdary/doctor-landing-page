import { Activity, Baby, Bone, Dumbbell, FlaskConical, HeartPulse, Scale, Stethoscope, Venus } from "lucide-react";

const conditions = [
  {
    title: "Diabetes",
    text: "High blood sugar, prediabetes, type 1, type 2 and diabetes in pregnancy.",
    icon: Activity,
    signs: ["Feeling very thirsty or passing urine more often", "Unusual tiredness", "Losing weight without trying", "Blurred vision or cuts that heal slowly", "A high sugar result, even if you feel well"],
    test: "A blood sugar test. In pregnancy, a glucose tolerance test, usually at 24 to 28 weeks.",
  },
  {
    title: "Thyroid disorders",
    text: "Underactive or overactive thyroid, neck swelling and thyroid nodules.",
    icon: HeartPulse,
    signs: ["Tiredness, feeling cold, weight gain or constipation", "Dry skin or hair loss", "Weight loss, a racing heart or shaky hands", "Feeling hot, anxious or sleeping badly", "A swelling in the neck"],
    test: "Blood tests for thyroid hormones (TSH and T4).",
  },
  {
    title: "PCOS and women's hormones",
    text: "Irregular periods, acne, extra hair growth and PCOS (now also called PMOS).",
    icon: Venus,
    signs: ["Irregular periods or long gaps between them", "Extra hair on the face or body, or thinning hair", "Acne or oily skin", "Weight that is hard to lose", "Difficulty getting pregnant", "Dark, thick skin on the neck or armpits"],
    test: "Blood tests for hormones and blood sugar. Adults may also need an ultrasound scan.",
  },
  {
    title: "Male hormonal health",
    text: "Low testosterone, low sex drive, tiredness and breast enlargement.",
    icon: Dumbbell,
    signs: ["Low sex drive or erection problems", "Tiredness or loss of muscle", "Less body or facial hair", "Breast enlargement"],
    test: "A morning blood test for testosterone.",
  },
  {
    title: "Obesity and metabolic health",
    text: "Weight problems linked to hormones, and insulin resistance.",
    icon: Scale,
    signs: ["Weight gain with no clear reason", "Weight that stays despite changes to food and activity", "Dark skin patches on the neck or armpits", "High blood sugar or cholesterol results"],
    test: "Blood tests for sugar, cholesterol and thyroid hormones.",
  },
  {
    title: "Bone and calcium",
    text: "Osteoporosis, calcium problems and low vitamin D.",
    icon: Bone,
    signs: ["A broken bone after a minor fall", "Losing height or a stooped back", "Back pain that does not settle", "An abnormal calcium or vitamin D result"],
    test: "Blood tests, and a bone density (DEXA) scan if needed.",
  },
  {
    title: "Pituitary, adrenal and parathyroid",
    text: "Abnormal hormone results or a gland finding on a scan.",
    icon: FlaskConical,
    signs: ["A hormone test outside the normal range", "A gland finding on a CT or MRI scan", "High blood calcium", "High blood pressure that is hard to control"],
    test: "Hormone blood tests, sometimes with urine tests or a scan.",
  },
  {
    title: "Growth and puberty",
    text: "A child who is short for their age, or puberty that starts early or late.",
    icon: Stethoscope,
    signs: ["Much shorter than others of the same age", "Growth that has slowed down", "Signs of puberty before age 8 in girls or 9 in boys", "No signs of puberty by age 13 in girls or 14 in boys"],
    test: "Blood hormone tests and a wrist X-ray to check bone age.",
  },
  {
    title: "Paediatric endocrinology",
    text: "Diabetes, thyroid and other hormone care for children and teenagers.",
    icon: Baby,
    signs: ["Very thirsty, passing urine often or losing weight (see a doctor the same day)", "An abnormal thyroid result", "Concerns about growth, weight or puberty"],
    test: "It depends on the concern. A blood test usually comes first.",
  },
];

export const services = {
  headingId: "services-heading",
  title: "Diabetes, thyroid and hormone care",
  lead: "Find your concern and see what the doctor can help with.",
  pageTitle: "Diabetes, thyroid and hormone conditions",
  metaTitle: "Diabetes, Thyroid & Hormone Conditions",
  metaDescription: "Signs of diabetes, thyroid problems, PCOS, weak bones and growth concerns, and the first tests used. Dr. Phani Vardhan Ch, Hyderabad.",
  pageLead: "Check which signs are worth a visit, and which test usually comes first.",
  signsHeading: "Get checked if you notice",
  testLabel: "First test",
  pageNote: "These signs can have other causes. A doctor can tell after examining you and checking your tests. If a child is very thirsty and also vomiting or unusually drowsy, go to a hospital straight away.",
  viewAll: `View all ${conditions.length} conditions`,
  pageHref: "/conditions",
  backLabel: "Back to home",
  items: conditions,
};
