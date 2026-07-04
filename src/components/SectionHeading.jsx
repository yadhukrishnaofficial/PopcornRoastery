export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  titleClassName = "",
  descriptionClassName = "",
}) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={`max-w-3xl ${alignment}`}>
      {eyebrow ? (
        <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-amber-700">
          {eyebrow}
        </p>
      ) : null}
      <h2 className={`mt-3 text-3xl font-black tracking-tight text-slate-900 md:text-5xl ${titleClassName}`}>
        {title}
      </h2>
      {description ? (
        <p className={`mt-4 text-sm leading-7 text-slate-600 md:text-base ${descriptionClassName}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
