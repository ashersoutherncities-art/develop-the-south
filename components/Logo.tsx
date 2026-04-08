export default function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: { text: "text-lg", sub: "text-[8px]" },
    md: { text: "text-2xl", sub: "text-[10px]" },
    lg: { text: "text-4xl", sub: "text-sm" },
  };

  return (
    <div className="flex flex-col leading-none">
      <span
        className={`${sizes[size].text} font-serif font-bold tracking-wide`}
        style={{
          background: "linear-gradient(135deg, #C9A84C 0%, #E2C97E 50%, #C9A84C 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        DEVELOP
      </span>
      <span
        className={`${sizes[size].sub} font-sans font-semibold tracking-[0.3em] text-white uppercase`}
      >
        THE SOUTH
      </span>
    </div>
  );
}
