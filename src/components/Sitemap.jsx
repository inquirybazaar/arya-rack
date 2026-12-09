                 
                 "use client";

import Link from "next/link";

const sitemapLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Products", href: "/products" },
  { label: "Articles", href: "/articles" },
  { label: "Contact Us", href: "/contact-us" },
];

export default function SitemapPage() {
  return (
    <main className=" bg-white">
      {/* Sitemap Hero */}
      <section className="relative isolate overflow-hidden 
      bg-gradient-to-br from-[#f8fbff] via-[#eef6ff] to-[#e5f1ff]">
        {/* Soft background shapes */}
        <div className="pointer-events-none absolute -right-24 top-0 -z-10 h-[420px] w-[620px] 
        rounded-full bg-[#dcecff]/70 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 bottom-0 -z-10 h-[320px] w-[520px] rounded-full bg-white/80 blur-3xl" />

        <div className="mx-auto max-w-7xl px-5 pb-10 pt-10 sm:px-8 sm:pb-10 sm:pt-10 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            {/* Left content */}
            <div className="max-w-3xl">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-[4px] w-10 rounded-full bg-[#f58220]" />
                <span className="text-lg font-semibold text-[#142f50]">
                  Sitemap
                </span>
              </div>

              <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-[#102e52] sm:text-5xl lg:text-7xl">
                Website Sitemap
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-[#5b6470] sm:text-lg lg:text-xl">
                Quick access to all important pages of our website.
                <br className="hidden sm:block" />
                Find what you’re looking for easily.
              </p>
            </div>

            {/* Right-side sitemap illustration made with HTML/CSS */}
            <div className="relative mx-auto w-full max-w-[530px]">
              <div className="rounded-[28px] border border-[#d9e8f8] bg-white/80 p-3 shadow-[0_24px_60px_rgba(31,83,137,0.12)] backdrop-blur-sm sm:p-5">
                <div className="flex h-10 items-center gap-2 rounded-t-2xl bg-[#b9d9fa] px-4">
                  <span className="h-3.5 w-3.5 rounded-full bg-[#f58220]" />
                  <span className="h-3.5 w-3.5 rounded-full bg-[#f5bd36]" />
                  <span className="h-3.5 w-3.5 rounded-full bg-[#65bba7]" />
                </div>

                <div className="relative flex min-h-[245px] flex-col items-center px-3 pb-7 pt-8 sm:min-h-[270px]">
                  <div className="flex h-[66px] w-36 items-center justify-center rounded-xl bg-[#f58220] shadow-lg shadow-orange-200/60">
                    <span className="h-2 w-16 rounded-full bg-white/80" />
                  </div>

                  <div className="h-8 w-px bg-[#173b66]" />
                  <div className="relative h-7 w-[74%] border-t-2 border-[#173b66]">
                    <span className="absolute left-0 top-0 h-7 w-px bg-[#173b66]" />
                    <span className="absolute left-1/2 top-0 h-7 w-px -translate-x-1/2 bg-[#173b66]" />
                    <span className="absolute right-0 top-0 h-7 w-px bg-[#173b66]" />
                  </div>
                 <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
                    {[1, 2, 3].map((item) => (
                      <div
                        key={item}
                        className="flex h-[68px] items-center justify-center rounded-xl border border-[#c8e0fb] bg-[#d5e9ff] shadow-sm"
                      >
                        <div className="w-[58%] space-y-2">
                          <span className="block h-2 rounded-full bg-[#91c4f5]" />
                          <span className="block h-2 w-3/4 rounded-full bg-[#91c4f5]" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pointer-events-none absolute -bottom-5 -left-5 -z-10 h-28 w-28 rounded-full bg-[#b9def5]/70 blur-2xl" />
              <div className="pointer-events-none absolute -right-5 -top-5 -z-10 h-32 w-32 rounded-full bg-[#c6e2ff]/80 blur-2xl" />
            </div>
          </div>

          {/* Sitemap navigation buttons */}
          <nav
            aria-label="Sitemap page links"
            className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5"
          >
            {sitemapLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex min-h-[100px] items-center justify-center rounded-[22px] border border-[#e5edf6] bg-white px-5 py-6 text-center text-xl font-bold text-[#171717] shadow-[0_10px_25px_rgba(35,83,130,0.09)] transition-all duration-300 hover:-translate-y-1 hover:border-[#f58220]/50 hover:shadow-[0_16px_32px_rgba(35,83,130,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f58220] focus-visible:ring-offset-2 sm:text-2xl"
              >
                <span className="transition-colors duration-300 group-hover:text-[#f58220]">
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </main>
  );
}
