"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { ReactNode, useState } from "react";

type Props = {
  children: ReactNode;
};

const Header = ({ children }: Props) => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [currency, setCurrency] = useState("IDR");

  const handleLogout = () => {
    toast.success("Berhasil keluar dari akun!");
    router.push("/Login");
  };

  return (
    <div className="bg-[#F7F3EB] min-h-screen">
      <main>
        <header className="bg-[#F7F3EB] sticky top-0 z-50 border-b border-[#E8E0D5]">
          <div className="">
            <div className="flex flex-row justify-between items-center px-6 lg:px-10 py-5">
              <div className="flex items-center gap-3">

                <Link href="/dashboard">
                  <h1 className="text-2xl font-serif tracking-wide text-[#34251F]">
                    SÉRÉN
                  </h1>
                </Link>
              </div>

              <nav className="hidden md:flex flex-row items-center gap-7 text-[10px] font-semibold tracking-widest uppercase">
                <Link
                  href="/dashboard"
                  className="text-[#8C8177] hover:text-[#34251F] transition duration-300"
                >
                  Home
                </Link>

                <Link
                  href="/ourBeans"
                  className="text-[#8C8177] hover:text-[#34251F] transition duration-300"
                >
                  Our Beans
                </Link>

                <Link
                  href="/langganan"
                  className="text-[#8C8177] hover:text-[#34251F] transition duration-300"
                >
                  Subscribe
                </Link>

                <Link
                  href="/story"
                  className="text-[#8C8177] hover:text-[#34251F] transition duration-300"
                >
                  Our Story
                </Link>

                <Link
                  href="/visit"
                  className="text-[#8C8177] hover:text-[#34251F] transition duration-300"
                >
                  Visit Us
                </Link>
              </nav>

              <div className="flex items-center gap-4">
                <div className="hidden sm:flex items-center border border-[#D8CEC1] rounded-sm text-[9px] overflow-hidden">
                  <button
                    onClick={() => setCurrency("IDR")}
                    className={`px-2 py-1 transition ${
                      currency === "IDR"
                        ? "bg-[#34251F] text-white"
                        : "text-[#34251F]"
                    }`}
                  >
                    IDR
                  </button>

                  <button
                    onClick={() => setCurrency("USD")}
                    className={`px-2 py-1 transition ${
                      currency === "USD"
                        ? "bg-[#34251F] text-white"
                        : "text-[#34251F]"
                    }`}
                  >
                    USD
                  </button>
                </div>

                <button
                  onClick={() => router.push("/menu")}
                  className="text-[#34251F] hover:text-[#A58A70] transition"
                  aria-label="Search menu"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="size-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m21 21-4.34-4.34m0 0a7 7 0 1 0-9.9-9.9 7 7 0 0 0 9.9 9.9Z"
                    />
                  </svg>
                </button>

                {/* SHOPPING BAG */}
                <Link
                  href="/cart"
                  className="relative text-[#34251F] hover:text-[#A58A70] transition"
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

                  <span className="absolute -top-2 -right-2 bg-[#A58A70] text-white text-[8px] rounded-full size-3 flex items-center justify-center">
                    2
                  </span>
                </Link>

                <button
                  onClick={handleLogout}
                  className="bg-[#34251F] text-white rounded-full p-2 hover:bg-[#8C8177] transition duration-300"
                  aria-label="Logout"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="size-3.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.1a7.5 7.5 0 0 1 15 0"
                    />
                  </svg>
                </button>

                {/* MOBILE MENU BUTTON */}
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="md:hidden text-[#34251F]"
                  aria-label="Toggle menu"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="size-6"
                  >
                    {isOpen ? (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18 18 6M6 6l12 12"
                      />
                    ) : (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                      />
                    )}
                  </svg>
                </button>
              </div>
            </div>

            {isOpen && (
              <nav className="md:hidden flex flex-col gap-5 pt-6 pb-4 border-t border-[#E8E0D5] mt-4 text-xs font-semibold tracking-widest uppercase">
                <Link href="/dashboard" onClick={() => setIsOpen(false)}>
                  Home
                </Link>

                <Link href="/menu" onClick={() => setIsOpen(false)}>
                  Our Menu
                </Link>

                <Link href="/langganan" onClick={() => setIsOpen(false)}>
                  Subscribe
                </Link>

                <Link href="/story" onClick={() => setIsOpen(false)}>
                  Our Story
                </Link>

                <Link href="/visit" onClick={() => setIsOpen(false)}>
                  Visit Us
                </Link>
              </nav>
            )}
          </div>
        </header>
      </main>

      <main className="w-full">
        {children}
      </main>
    </div>
  );
};

export default Header;
