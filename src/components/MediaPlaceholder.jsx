export default function MediaPlaceholder({
  image,
  alt = "",
  className = "",
  children,
  label = "Popcorn visual",
}) {
  if (image) {
    return <img src={image} alt={alt} className={`h-full w-full object-cover ${className}`} />;
  }

  return (
    <div
      aria-label={label}
      className={`flex h-full w-full items-center justify-center overflow-hidden rounded-[inherit] border border-dashed border-amber-200 bg-[linear-gradient(145deg,#fff8e7,#fef3c7_50%,#fff6dd)] ${className}`}
    >
      {children || (
        <div className="flex flex-col items-center gap-3 text-center text-slate-500">
          <div className="h-16 w-16 rounded-full bg-gradient-to-br from-amber-300 via-orange-300 to-amber-500 shadow-[0_20px_50px_rgba(180,83,9,0.25)]" />
          <span className="text-xs font-semibold uppercase tracking-[0.3em]">Image Placeholder</span>
        </div>
      )}
    </div>
  );
}
