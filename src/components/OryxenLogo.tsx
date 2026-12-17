import Image from "next/image";

interface OryxenLogoProps {
  className?: string;
  variant?: "horizontal" | "stacked" | "emblem";
  priority?: boolean;
}

export default function OryxenLogo({
  className = "h-8 md:h-9 w-auto",
  variant = "horizontal",
  priority = false,
}: OryxenLogoProps) {
  const asset = {
    horizontal: {
      src: "/images/oryxen-logo-horizontal.png",
      width: 715,
      height: 120,
    },
    stacked: {
      src: "/images/oryxen-logo-transparent.png",
      width: 592,
      height: 344,
    },
    emblem: {
      src: "/images/oryxen-emblem-transparent.png",
      width: 504,
      height: 252,
    },
  }[variant];

  return (
    <div className={`relative inline-flex items-center select-none ${className}`}>
      <Image
        src={asset.src}
        alt="Oryxen Studios"
        width={asset.width}
        height={asset.height}
        priority={priority}
        className="w-auto h-full object-contain filter drop-shadow-[0_0_12px_rgba(0,191,255,0.22)]"
      />
    </div>
  );
}
