
"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { products } from "@/Data/data";
import { getCartCount } from "@/lib/cart";

const Header = () => {
  const router = useRouter();
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCart = () => {
      setCartCount(getCartCount());
    };

    updateCart();

    window.addEventListener("seren-cart-updated", updateCart);
    window.addEventListener("storage", updateCart);

    return () => {
      window.removeEventListener("seren-cart-updated", updateCart);
      window.removeEventListener("storage", updateCart);
    };
  }, []);

  const filteredProducts = products
    .filter((product) =>
      `${product.name} ${product.category} ${product.origin}`
        .toLowerCase()
        .includes(search.toLowerCase().trim())
    )
    .slice(0, 5);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Our Beans", href: "/ourBeans" },
    { name: "Subscribe", href: "/subscribe" },
    { name: "Visit Us", href: "/visit" },
  ];

  const handleSearch = (productName: string) => {
    router.push(
      `/ourBeans?search=${encodeURIComponent(productName)}`
    );

    setSearch("");
    setSearchOpen(false);
    setIsOpen(false);
  };

  const handleViewAll = () => {
    router.push(
      `/ourBeans?search=${encodeURIComponent(search)}`
    );

    setSearchOpen(false);
    setIsOpen(false);
  };

  const getNavClass = (href: string) => {
    const isActive = pathname === href;

    return `transition duration-300 ${
      isActive
        ? "font-semibold text-[#34251F]"
        : "font-medium text-[#8C8177] hover:text-[#34251F]"
    }`;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E8E0D5] bg-[#F7F3EB]">
      <div className="relative flex items-center justify-between px-5 py-4 lg:px-10">

        <Link href="/dashboard">
          <h1 className="font-serif text-2xl tracking-wide text-[#34251F]">
            SÉRÉN
          </h1>
        </Link>

        <nav className="hidden items-center gap-7 text-[10px] uppercase tracking-[0.15em] md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={getNavClass(link.href)}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5">

          <div className="relative">
            <button
              onClick={() => {
                setSearchOpen(!searchOpen);
                setSearch("");
              }}
              className="text-[#34251F] transition hover:text-[#A58A70]"
              aria-label="Search products"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-4.34-4.34m0 0a7 7 0 1 0-9.9-9.9 7 7 0 0 0 9.9 9.9Z"
                />
              </svg>
            </button>

            {searchOpen && (
              <div className="absolute right-0 top-12 z-50 w-[300px] rounded-lg border border-[#E6DED2] bg-[#FFFDF8] p-4 shadow-xl sm:w-[360px]">

                <div className="flex items-center justify-between">
                  <p className="font-serif text-lg text-[#34251F]">
                    Search Coffee
                  </p>

                  <button
                    onClick={() => setSearchOpen(false)}
                    className="text-xl text-[#8C8177] hover:text-[#34251F]"
                    aria-label="Close search"
                  >
                    ×
                  </button>
                </div>

                <input
                  type="text"
                  autoFocus
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleViewAll();
                    }
                  }}
                  placeholder="Search coffee beans..."
                  className="mt-4 w-full border border-[#D8CEC1] bg-transparent px-4 py-3 text-sm text-[#34251F] outline-none transition placeholder:text-[#A99D90] focus:border-[#795B48]"
                />

                <div className="mt-4">
                  <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8C8177]">
                    {search ? "Search Results" : "Popular Products"}
                  </p>

                  {filteredProducts.length > 0 ? (
                    <div className="space-y-1">
                      {(search
                        ? filteredProducts
                        : products.slice(0, 4)
                      ).map((product) => (
                        <button
                          key={product.id}
                          onClick={() => handleSearch(product.name)}
                          className="flex w-full items-center justify-between gap-3 border-b border-[#E6DED2] py-3 text-left transition hover:bg-[#F7F2E9]"
                        >
                          <div>
                            <p className="text-xs font-semibold text-[#34251F]">
                              {product.name}
                            </p>

                            <p className="mt-1 text-[10px] text-[#8C8177]">
                              {product.category} · {product.origin}
                            </p>
                          </div>

                          <span className="text-xs text-[#795B48]">
                            View
                          </span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="py-5 text-center text-xs text-[#8C8177]">
                      No products found.
                    </p>
                  )}
                </div>

                <button
                  onClick={handleViewAll}
                  className="mt-4 w-full bg-[#34251F] py-3 text-[10px] font-semibold uppercase tracking-widest text-white transition hover:bg-[#795B48]"
                >
                  View All Results
                </button>
              </div>
            )}
          </div>

          <Link
            href="/cart"
            className="relative text-[#34251F] transition hover:text-[#A58A70]"
            aria-label="Shopping bag"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="size-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 7h12l1 14H5L6 7Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 7a3 3 0 0 1 6 0"
              />
            </svg>

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex min-h-4 min-w-4 items-center justify-center rounded-full bg-[#A58A70] px-1 text-[9px] text-white">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-[#34251F] md:hidden"
            aria-label="Toggle navigation"
          >
            {isOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav className="flex flex-col gap-5 border-t border-[#E8E0D5] px-6 py-6 text-xs uppercase tracking-widest md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={getNavClass(link.href)}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
