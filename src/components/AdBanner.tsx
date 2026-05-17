type AdSize = '728x90' | '468x60' | '160x600' | '160x300';

interface AdBannerProps {
  size: AdSize;
  className?: string;
}

// Ad slots disabled while preparing for Google AdSense approval (policy pages,
// editorial standards, etc.). Component is a no-op so existing imports/layouts
// keep working without rendering anything.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const AdBanner = (_props: AdBannerProps) => null;
