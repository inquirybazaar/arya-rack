
import SitemapPage from "@/components/Sitemap";
import Link from "next/link";
import { catalogue, categoryList } from "@/Data/products";

export const metadata = {
  alternates: {
    canonical: "https://displayrackmanufacturer.co.in/sitemap",
  },
};

function Page() {
  return (
    <>
      <SitemapPage />

      <main className="bg-white">
        <section
          aria-label="Product and category sitemap"
          className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-10 
          g:px-10 lg:py-13"
        >
          {/* Product Categories */}
          <div className="mb-4 sm:mb-5 lg:mb-7">
            <div className="mb-7 border-b border-[#e5edf6] pb-6 sm:mb-9 sm:pb-8">
              <span className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#f58220] sm:text-sm">
                <span className="h-[3px] w-7 rounded-full bg-[#f58220]" />
                Explore Categories
              </span>

              <h2 className="text-2xl font-bold tracking-tight text-[#102e52] sm:text-3xl lg:text-4xl">
                Browse Product Categories
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#64748b] sm:text-base">
                Explore our display rack categories and find the right
                storage and retail display solutions.
              </p>
            </div>

            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {categoryList.map((category, index) => (
                <li key={category.slug} className="min-w-0">
                  <Link
                    href={`/${category.slug}`}
                    className="group flex min-h-[68px] items-center justify-between gap-3 rounded-xl border border-[#e5edf6] bg-[#f9fbfe] px-4 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#f58220]/60 hover:bg-white hover:shadow-[0_10px_25px_rgba(16,46,82,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f58220] sm:px-5"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="shrink-0 text-xs font-bold text-[#f58220]">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="break-words text-sm font-semibold leading-6 text-[#173b66] transition-colors group-hover:text-[#f58220] sm:text-base">
                        {category.name}
                      </span>
                    </span>

                    <span className="shrink-0 text-xl text-[#f58220] transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* All Products */}
          <div>
            <div className="mb-7 border-b border-[#e5edf6] pb-6 sm:mb-9 sm:pb-8">
              <span className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#f58220] sm:text-sm">
                <span className="h-[3px] w-7 rounded-full bg-[#f58220]" />
                Our Complete Collection
              </span>

              <h2 className="text-2xl font-bold tracking-tight text-[#102e52] sm:text-3xl lg:text-4xl">
                All Display Rack Products
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#64748b] sm:text-base">
                Browse our complete range of display racks, shelving,
                stands and custom retail fixtures.
              </p>
            </div>

            <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
              {catalogue.map((product, index) => (
                <li key={product.slug} className="min-w-0">
                  <Link
                    href={`/${product.slug}`}
                    className="group flex min-h-[68px] items-center justify-between gap-3 rounded-xl border border-[#e5edf6] bg-white px-4 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#f58220]/60 hover:bg-[#f9fbfe] hover:shadow-[0_10px_25px_rgba(16,46,82,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f58220] sm:px-5"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="shrink-0 text-xs font-bold text-[#f58220]">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="break-words text-sm font-semibold leading-6 text-[#173b66] transition-colors group-hover:text-[#f58220] sm:text-base">
                        {product.title}
                      </span>
                    </span>

                    <span className="shrink-0 text-xl text-[#f58220] transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}

export default Page;
