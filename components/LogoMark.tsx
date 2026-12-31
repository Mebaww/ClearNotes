export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="inline-block shrink-0 bg-[#85551d] dark:bg-[#e7b861]"
      style={{
        width: size,
        height: size,
        mask: "url(/logo.svg) center / contain no-repeat",
      }}
    />
  );
}
