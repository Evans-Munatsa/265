// The 265Studios logo (concept D) in the logo font (Space Grotesk): crisp at every size, no image download.
// Colour follows the surrounding text colour; the dot is always lime.
export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const s = {
    sm: { num: "text-2xl", dot: "size-1.5 mb-1", word: "text-[7px] tracking-[0.42em]" },
    md: { num: "text-[30px]", dot: "size-2 mb-1.5", word: "text-[8.5px] tracking-[0.45em]" },
    lg: { num: "text-6xl", dot: "size-3.5 mb-2.5", word: "text-sm tracking-[0.45em]" },
  }[size];
  return (
    <span className="inline-flex flex-col font-[family-name:var(--font-logo)] leading-none" aria-label="265Studios">
      <span className="flex items-end">
        <span className={`${s.num} font-bold tracking-[-0.05em]`}>265</span>
        <span className={`${s.dot} ml-0.5 inline-block rounded-full bg-lime`} />
      </span>
      <span className={`${s.word} mt-1 pl-0.5 font-medium`}>STUDIOS</span>
    </span>
  );
}
