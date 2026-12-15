import { Link } from "react-router-dom";

interface BrandLogoProps {
  size?: "md" | "lg";
}

export function BrandLogo({ size = "md" }: BrandLogoProps) {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#DFE7F6] bg-white shadow-[0_1px_3px_rgba(7,11,24,0.06)]">
        <img
          src="/images/Bolt%20Vector.svg"
          alt="Logo Cobalt Pulse"
          className="h-5 w-5 object-contain"
        />
      </span>
      <span
        className={`${
          size === "lg" ? "text-lg" : "text-base"
        } font-bold tracking-tight text-[#070B18]`}
      >
        Cobalt Pulse
      </span>
    </Link>
  );
}
