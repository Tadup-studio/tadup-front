import Image from "next/image";

const brandStrokes = {
  negation: { file: "negation.svg#negation-stroke", width: 89.0173, height: 74.5053 },
  partnership: { file: "line13.svg#line-13", width: 164.098, height: 209.546 },
  contact: { file: "line15.svg#line-15", width: 862.006, height: 626.997 },
} as const;

export function Art({ file, width, height, className, alt = "", eager = false }: {
  file: string;
  width: number;
  height: number;
  className?: string;
  alt?: string;
  eager?: boolean;
}) {
  return (
    <Image
      src={`/tadup/${file}`}
      width={width}
      height={height}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      unoptimized
    />
  );
}

export function Arrow({ variant = "hero" }: { variant?: "hero" | "pack" | "student" | "partner" }) {
  const suffix = { hero: "", student: "1", pack: "2", partner: "3" }[variant];
  const size = { hero: 37, student: 26, pack: 26, partner: 39 }[variant];
  return <Art file={`icon-outlined-directions-straight-arrows-up-right${suffix}.svg`} width={size} height={size} className="button-arrow" eager={variant === "hero"} />;
}

export function BrandStroke({ name, className }: { name: keyof typeof brandStrokes; className: string }) {
  const { file, width, height } = brandStrokes[name];
  return (
    <svg className={className} width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none" overflow="visible" aria-hidden="true" focusable="false">
      <use href={`/tadup/${file}`} data-brand-stroke={name} />
    </svg>
  );
}
