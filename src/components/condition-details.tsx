import { services } from "@/data/services";

export default function ConditionDetails({ condition }: { condition: (typeof services.items)[number] }) {
  return (
    <div className="grid content-start gap-3 text-body-sm text-muted-foreground">
      <p>{condition.text}</p>
      <h3 className="font-semibold text-foreground">{services.signsHeading}</h3>
      <ul className="grid list-disc gap-1 pl-5">
        {condition.signs.map((sign) => (
          <li key={sign}>{sign}</li>
        ))}
      </ul>
      <p>
        <span className="font-semibold text-foreground">{services.testLabel}:</span> {condition.test}
      </p>
    </div>
  );
}
