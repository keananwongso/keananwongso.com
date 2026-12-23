const paths = {
  arrow: "M4 20 20 4M5 4h15v15",
  right: "M2 12h19m-8-8 8 8-8 8",
  left: "M22 12H3m8-8-8 8 8 8",
  up: "M12 22V3m-8 8 8-8 8 8",
};

export function Icon({ name, size = 16 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
    >
      <path d={paths[name]} />
    </svg>
  );
}
