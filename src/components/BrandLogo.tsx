import { siteConfig } from "@/config/siteConfig";

type BrandLogoProps = {
  className?: string;
};

export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <img
      className={className}
      src={siteConfig.logo.url}
      width={siteConfig.logo.width}
      height={siteConfig.logo.height}
      alt="Sagara Villa Group"
    />
  );
}
