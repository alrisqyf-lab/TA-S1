import Link from "next/link";

const footer = () => {
    return(
        <footer className="bg-[#ffe7cbfe] px-10 py-12 w-full">
          <div className="flex flex-col md:flex-row justify-between gap-10 max-w-6xl mx-auto">

            <div className="text-[#34251F] w-full md:w-1/3">
              <h1 className="text-2xl font-serif tracking-wide">
                SÉRÉN
              </h1>
              <p className="text-md mt-5 leading-7">
                A curated ritual of Indonesian specialty origins and mindful craft.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h1 className="text-xl font-serif tracking-wide text-[#34251F]">
                Navigation
              </h1>
              <ul className="mt-3 space-y-2">
                <li><Link href="/" className="hover:text-[#6a4a3d] transition text-[#34251F]">
                  Home
                </Link></li>
                <li><Link href="/ourBeans" className="hover:text-[#6a4a3d] transition text-[#34251F]">
                  Our Beans
                </Link></li>
                <li><Link href="/subscribe" className="hover:text-[#6a4a3d] transition text-[#34251F]">
                  Subscribe
                </Link></li>
                <li><Link href="/visit" className="hover:text-[#6a4a3d] transition text-[#34251F]">
                  Visit Us
                </Link></li>
              </ul>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-serif tracking-wide text-[#34251F]">
                Contact Us
              </h3>
              <a
                href="https://www.instagram.com/username_kamu"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 hover:text-[#6a4a3d] transition text-[#34251F]"
              >
                Instagram
              </a>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#6a4a3d] transition text-[#34251F]"
              >
                WhatsApp
              </a>
            </div>
          </div>
          <div className="border-t border-[#d8c8b8] mt-10 px-10 pt-5 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-[#34251F]">
                © 2026 SÉRÉN Specialty Coffee. All rights reserved.
              </p>
              <Link
                href="/admin"
                className="text-xs tracking-widest text-[#ffe7cbfe] hover:text-[#34251F] transition cursor-pointer">
                ADMIN PORTAL
              </Link>
            </div>
        </footer>
    );
}
export default footer