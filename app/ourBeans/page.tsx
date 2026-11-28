
"use client";

import Header from "@/components/header";
import Footer from "@/components/footer";
import Link from "next/link";
import Image from "next/image";
import { Product, products } from "@/Data/data";
import { useMemo, useState } from "react";
import { addToCart } from "@/lib/cart";
import { toast } from "sonner";
import { createSlug } from "@/lib/slug";

const DashboardPage = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Beans");

  const categories = [
    "All Beans",
    "Arabica",
    "Robusta",
    "Blend",
  ];

  const handleAddToBag = (product: Product) => {
  addToCart(product);
  toast.success(`${product.name} added to your bag!`);
};

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All Beans" ||
        product.category === activeCategory;

      const matchesSearch = [
        product.name,
        product.origin,
        product.process,
        product.category,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <>
    <Header/>
      <div className="bg-[#FFF8F2] min-h-screen">

        <section className="bg-[#FFDCC7] px-6 md:px-10 lg:px-16 py-12 md:py-16">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8">

            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#795B48] mb-4">
                SÉRÉN SPECIALTY COFFEE · INDONESIAN ORIGINS
              </p>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-normal tracking-tight text-[#34251F]">
                Our Curated Beans
              </h1>

              <p className="text-sm md:text-base text-[#634F43] mt-4 max-w-xl leading-7">
                Discover our collection of 15 Indonesian specialty coffee
                beans, carefully selected and freshly roasted for your
                everyday coffee moments.
              </p>
            </div>

            <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider font-semibold text-[#634F43]">
              <span className="bg-[#FFF8F2] px-4 py-3 rounded-md">
                Coffee Beans
              </span>
              <span className="bg-[#F3CDB5] px-4 py-3 rounded-md">
                15 Products
              </span>
            </div>

          </div>
        </section>

        <section className="px-6 md:px-10 lg:px-16 py-6 border-b border-[#E8DCD1]">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-5">

            <div className="relative w-full md:max-w-md">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-[#8C8177]"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-4.34-4.34m0 0a7 7 0 1 0-9.9-9.9 7 7 0 0 0 9.9 9.9Z"
                />
              </svg>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search coffee by name, origin, or process..."
                className="w-full bg-[#FCEDE2] pl-11 pr-4 py-3 text-xs text-[#34251F] outline-none placeholder:text-[#9A887C] rounded-sm focus:ring-1 focus:ring-[#A58A70]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-3 text-[9px] font-semibold uppercase tracking-widest transition rounded-sm ${
                    activeCategory === category
                      ? "bg-[#34251F] text-white"
                      : "bg-[#FCEDE2] text-[#634F43] hover:bg-[#EED8C7]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

          </div>
        </section>

        <section className="px-6 md:px-10 lg:px-16 py-12">
          <div className="max-w-7xl mx-auto">

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-serif text-[#34251F]">
                  Micro-Lot & Heritage Harvests
                </h2>
              </div>

              <p className="text-xs text-[#795B48]">
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white border border-[#EEE4DA] rounded-md p-3 group hover:shadow-lg hover:shadow-[#34251F]/5 transition duration-300"
                  >

                    <div className="relative h-64 sm:h-56 md:h-60 overflow-hidden rounded-sm bg-[#F3E9DF]">

                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition duration-500"
                      />

                      <span className={`absolute top-3 left-3 px-3 py-1 text-[9px] font-semibold rounded-sm ${product.badgeStyle}`}>
                        {product.badge.trim()}
                      </span>

                      <span className="absolute top-3 right-3 bg-white/90 text-[#34251F] px-3 py-1 text-[9px] font-semibold rounded-sm">
                        {product.weight}
                      </span>

                    </div>

                    <div className="pt-4 px-1">

                      <div className="flex justify-between items-center gap-2 text-[9px] uppercase tracking-wider text-[#8C8177]">
                        <span>{product.origin}</span>
                        <span>{product.process}</span>
                      </div>

                      <h3 className="text-xl font-serif text-[#34251F] mt-3 leading-snug">
                        {product.name}
                      </h3>

                      <p className="text-xs text-[#75665D] mt-2 leading-6 min-h-[48px]">
                        {product.description}
                      </p>

                      <div className="border-t border-[#EEE4DA] mt-4 pt-4 flex items-center justify-between gap-2">

                        <div>
                          <p className="text-base font-semibold text-[#34251F]">
                            {formatPrice(product.price)}
                          </p>
                          <p className="text-[10px] text-[#8C8177] mt-1">
                            Per {product.weight}
                          </p>
                        </div>

                        <Link
                            href={`/ourBeans/${createSlug(product.name)}`}
                            className="bg-[#34251F] text-white px-4 py-3 text-[9px] font-semibold tracking-wider uppercase rounded-sm hover:bg-[#795B48] transition"
                          >
                            View Details
                          </Link>

                      </div>

                    </div>
                  </div>
                ))}

              </div>
            ) : (
              <div className="text-center py-20">
                <h3 className="font-serif text-2xl text-[#34251F]">
                  No Coffee Found
                </h3>
                <p className="text-sm text-[#8C8177] mt-3">
                  Try another coffee name or category.
                </p>

                <button
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All Beans");
                  }}
                  className="mt-5 bg-[#34251F] text-white px-6 py-3 text-xs uppercase tracking-wider"
                >
                  Clear Filters
                </button>
              </div>
            )}

          </div>
        </section>

        <Footer />

      </div>
    </>
  );
};

export default DashboardPage;
