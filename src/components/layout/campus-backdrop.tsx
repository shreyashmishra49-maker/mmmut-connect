export function CampusBackdrop({
  imageSrc = "/backdrops/campus-main.jpg",
  overlayClassName = "bg-gradient-to-b from-white/78 via-[#eef4ff]/70 to-white/84",
}: {
  imageSrc?: string;
  overlayClassName?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageSrc}
        alt=""
        className="h-full w-full scale-[1.03] object-cover object-center opacity-70"
      />
      <div className={`absolute inset-0 backdrop-blur-[1.5px] ${overlayClassName}`} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.09),transparent_48%),radial-gradient(circle_at_bottom_right,rgba(16,42,67,0.07),transparent_45%)]" />
    </div>
  );
}
