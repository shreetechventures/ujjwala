export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <p
        className={`mb-3 text-xs font-bold uppercase tracking-[0.2em] ${light ? "text-orange-light" : "text-orange"}`}
      >
        {eyebrow}
      </p>
      <h2
        className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${light ? "text-white" : "text-navy"}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-5 leading-7 ${light ? "text-blue-100" : "text-steel"}`}>{description}</p>
      )}
    </div>
  );
}
