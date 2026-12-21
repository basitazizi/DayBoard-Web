import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Device frames. Each takes only screenshots from its own platform:
 * Android captures go in AndroidFrame, iPhone captures in IPhoneFrame, web captures in LaptopFrame.
 * Screens keep their own aspect ratio and are never stretched or tinted.
 */

type Shot = { src: string; alt: string; priority?: boolean; sizes?: string };

/** Galaxy-style Android phone: 9:19.5 screen, thin even bezel, centred punch-hole camera. */
export function AndroidFrame({ src, alt, priority, sizes = "240px", className = "" }: Shot & { className?: string }) {
  return (
    <div className={className}>
      <div className="relative rounded-[12%/5.6%] bg-[#0b0b0b] p-[2.7%] shadow-[0_0_0_1.5px_#5b5e63,0_0_0_3px_#1c1d1f,0_40px_70px_-20px_rgba(0,0,0,1)]">
      <Image
        src={src}
        alt={alt}
        width={1080}
        height={2340}
        priority={priority}
        sizes={sizes}
        className="block h-auto w-full rounded-[9.6%/4.4%]"
      />
      <span aria-hidden="true" className="absolute left-1/2 top-[2.8%] aspect-square w-[4%] -translate-x-1/2 rounded-full bg-black shadow-[0_0_0_1.5px_#1a1a1a]" />
      </div>
    </div>
  );
}

/** iPhone 16 Pro-style frame: 1206 × 2622 screen, Dynamic Island, titanium edge. */
export function IPhoneFrame({ src, alt, priority, sizes = "240px", className = "" }: Shot & { className?: string }) {
  return (
    <div className={className}>
      <div className="relative rounded-[18%/8.3%] bg-[#050505] p-[3%] shadow-[0_0_0_1.5px_#a7a8ab,0_0_0_3.5px_#4a4b4e,0_40px_70px_-20px_rgba(0,0,0,1)]">
      <Image
        src={src}
        alt={alt}
        width={1206}
        height={2622}
        priority={priority}
        sizes={sizes}
        className="block h-auto w-full rounded-[15.5%/7.2%]"
      />
      <span aria-hidden="true" className="absolute left-1/2 top-[3.4%] h-[4%] w-[30%] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}

/** Unbranded laptop: 16:10 screen and a silver base. */
export function LaptopFrame({ src, alt, priority, sizes = "(min-width: 1024px) 780px, 100vw", className = "" }: Shot & { className?: string }) {
  return (
    <div className={`px-[4.5%] ${className}`}>
      <div className="rounded-t-[2.3%] rounded-b-[0.6%] bg-[#0b0b0b] p-[1.5%] pb-[2%] shadow-[0_0_0_1.5px_#34363a,0_50px_100px_-40px_rgba(0,0,0,1)]">
        <Image
          src={src}
          alt={alt}
          width={2880}
          height={1800}
          priority={priority}
          sizes={sizes}
          className="block h-auto w-full rounded-[0.5%]"
        />
      </div>
      <div className="relative mx-[-4.7%] h-2.5 rounded-b-xl md:h-4 md:rounded-b-2xl bg-gradient-to-b from-[#e3e4e6] via-[#9b9da1] to-[#6d6f73]">
        <span className="absolute left-1/2 top-0 h-1/3 w-[15%] -translate-x-1/2 rounded-b-lg bg-[#7d7f83]" />
      </div>
    </div>
  );
}

/** A plain monitor on a stand, for the wall display. */
export function MonitorFrame({ src, alt, className = "" }: Shot & { className?: string }) {
  return (
    <div className={className}>
      <div className="rounded-[1.4%] bg-[#070707] p-[1.4%] shadow-[0_0_0_1.5px_#2c2d30,0_60px_120px_-40px_rgba(0,0,0,1)]">
        <Image src={src} alt={alt} width={3840} height={2160} sizes="(min-width: 1080px) 1000px, 100vw" className="block h-auto w-full rounded-[0.4%]" />
      </div>
      <div aria-hidden="true" className="mx-auto h-[7%] min-h-8 w-[18%] bg-gradient-to-r from-[#1a1a1a] via-[#3a3a3a] to-[#1a1a1a] [clip-path:polygon(30%_0,70%_0,80%_100%,20%_100%)]" />
      <div aria-hidden="true" className="mx-auto h-2 w-[30%] rounded bg-gradient-to-b from-[#3a3a3a] to-[#151515]" />
    </div>
  );
}

export function Caption({ children }: { children: ReactNode }) {
  return <p className="mt-4 text-center text-[13px] text-mute-2">{children}</p>;
}
