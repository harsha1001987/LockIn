import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col md:flex-row bg-[#0B0D0E] font-sans overflow-hidden selection:bg-[#1E4D3A] selection:text-white">

      {/* Absolute Header: Pinned to the top edge */}
      <div className="absolute top-10 left-0 w-full flex items-center justify-between pl-6 md:pl-8 lg:pl-12 xl:pl-16 pr-10 md:pr-16 lg:pr-24 xl:pr-32 z-50">

        {/* LOGO (Shifted Left, word 'LockIn' removed) */}
        <div className="flex items-center cursor-default">
          <div className="relative w-7 h-7 bg-transparent border-[1.5px] border-[#F2F2F2] flex items-center justify-center">
            <div className="absolute bottom-1.5 left-1.5 w-3 h-[1.5px] bg-[#F2F2F2]"></div>
            <div className="absolute bottom-1.5 left-1.5 w-[1.5px] h-3 bg-[#F2F2F2]"></div>
            <div className="absolute top-1 right-1 w-1 h-1 bg-[#1E4D3A]"></div>
          </div>
        </div>

        {/* LOGIN (Top Right) */}
        <Link
          href="/login"
          className="text-[#F2F2F2] text-[10px] font-bold tracking-[0.2em] uppercase hover:text-[#1E4D3A] transition-colors duration-300 border-b border-white/40 pb-1"
        >
          Login
        </Link>
      </div>

      {/* Left Side: Content (45%) */}
      <main className="flex-1 md:w-[45%] md:flex-none flex flex-col justify-center px-10 md:px-16 lg:px-24 xl:px-32 relative z-10">

        {/* Perfectly centered vertically via the flex parent. No artificial margins or padding. */}
        <div className="max-w-xl w-full">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight text-[#F2F2F2] mb-10">
            Lock In. <br />
            Build Financial Intelligence.
          </h1>

          <p className="text-lg md:text-xl text-[#F2F2F2]/90 mb-14 max-w-[85%] leading-relaxed font-normal">
            Structured knowledge in stocks, personal finance, and disciplined thinking.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Primary Button: Sharp corners, solid build */}
            <Link
              href="/signup"
              className="px-10 py-4 bg-[#1E4D3A] border border-[#1E4D3A] text-[#F2F2F2] font-bold text-[11px] tracking-[0.2em] uppercase transition-all duration-300 hover:bg-[#16382b] hover:border-[#16382b] w-full sm:w-auto text-center rounded-none"
            >
              Get Started
            </Link>

            {/* Secondary Button: Sharp outline */}
            <Link
              href="/learn-more"
              className="px-10 py-4 bg-transparent border border-white/20 text-[#F2F2F2] font-bold text-[11px] tracking-[0.2em] uppercase transition-all duration-300 hover:border-white/60 hover:bg-white/5 w-full sm:w-auto text-center rounded-none"
            >
              Learn More
            </Link>
          </div>
        </div>
      </main>

      {/* Right Side: Visual (55%) */}
      <div className="flex-1 md:w-[55%] md:flex-none relative h-[50vh] md:h-screen w-full bg-[#0E0E10]">
        <div className="absolute left-0 top-0 w-[1px] h-full bg-white/[0.08] z-30 hidden md:block"></div>

        <div className="w-full h-full relative">
          <Image
            src="/intro.png"
            alt="Cinematic workspace"
            fill
            className="object-cover object-center contrast-[1.05]"
            priority
            quality={70}
          />
        </div>
      </div>
    </div>
  );
}