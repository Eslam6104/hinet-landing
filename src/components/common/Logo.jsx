import Image from 'next/image';

import { Link } from "@/i18n/navigation";
export default function Logo({ width = 80, height = 80 }) {
  return (
    <Link href="/" className="flex items-center gap-2">
      <Image
        src="/logo.png"
        alt="HiNet"
        width={width}
        height={height}
        priority
        quality={100}
        sizes={`${width}px`}
        style={{ width: `${width}px`, height: `${height}px` }}
      />
    </Link>
  );
}
