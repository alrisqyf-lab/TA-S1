"use client";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Link from "next/link";
import Image from "next/image";
import { products, categories, type Category } from "@/Data/data";
import { useState } from "react";
const DashboardPage = () => {
  const [activeCategory, setActiveCategory] =
    useState<Category>("All Products");

  const [cartCount, setCartCount] = useState(0);
  const filteredProducts =
    activeCategory === "All Products"
      ? products
      : products.filter((product) => product.category === activeCategory);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <Header>
      <section className="relative min-h-[680px] md:min-h-[730px] overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/View.jpe')] bg-cover"></div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#F7F3EB] via-[#F7F3EB]/80 to-transparent"></div>

        <div className="relative z-10 flex flex-col justify-center min-h-[680px] md:min-h-[730px] px-6 md:px-10">
          <h2 className="text-[10px] font-semibold text-[#795B48] tracking-[0.25em] uppercase mb-5">
            Boutique Indonesian Roastery
          </h2>

          <h1 className="text-4xl md:text-6xl font-serif text-[#34251F] max-w-lg leading-tight">
            Find Your Moment of Calm.
          </h1>

          <p className="text-sm text-[#51443C] mt-4 max-w-md leading-relaxed">
            Meticulously sourced Indonesian single origins and balanced roastery
            blends, curated for mindful mornings and contemplative pauses.
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-6">
            <Link
              href="/menu"
              className="bg-[#34251F] text-white text-[10px] font-semibold px-6 py-3 rounded-sm hover:bg-[#795B48] transition duration-300"
            >
              EXPLORE OUR MENU
            </Link>

            <Link
              href="/story"
              className="bg-white text-[#34251F] text-[10px] font-semibold px-6 py-3 rounded-sm hover:bg-[#E8DDD0] transition duration-300"
            >
              DISCOVER OUR STORY
            </Link>
          </div>

          <div className="flex items-center gap-2 mt-8">
            <span className="w-1.5 h-1.5 bg-[#795B48] rounded-full"></span>

            <p className="text-[8px] tracking-widest text-[#796B60] uppercase">
              Ethically sourced from Sumatra, Java & Flores Smallholders
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#FFDCC7] px-6 md:px-10 py-5 w-full">
        <div className="grid grid-cols-3 gap-4 max-w-6xl mx-auto font-semibold">
          <div>
            <p className="text-[11px] tracking-widest text-[#796B60] uppercase">
              Food Grade
            </p>
            <p className="text-xs md:text-sm text-[#34251F] font-medium mt-1">
              Quality Ingredients
            </p>
          </div>

          <div className="text-center">
            <p className="text-[11px] tracking-widest text-[#796B60] uppercase">
              Total Subscription
            </p>
            <p className="text-xs md:text-sm text-[#34251F] font-medium mt-1">
              250 Subscribers from 299+Cafe
            </p>
          </div>

          <div className="text-right">
            <p className="text-[11px] tracking-widest text-[#796B60] uppercase">
              Total Penjualan
            </p>
            <p className="text-xs md:text-sm text-[#34251F] font-medium mt-1">
              5.000 Orders
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#fcf1e7] px-6 py-14 md:px-10">
        <div className="mx-auto">
          <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#92745f]">
                CURRENT HARVEST
              </p>

              <h2 className="font-serif text-4xl text-[#302219] md:text-5xl">
                Curated Selections
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-6 text-[#75665c]">
                Each batch is carefully selected and roasted to reveal the
                unique character of Indonesia's finest coffee origins.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-wrap gap-1 rounded-md bg-[#f3e9df] p-1">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-sm px-3 py-2 text-[10px] transition ${
                      activeCategory === category
                        ? "bg-[#38271e] text-white"
                        : "text-[#725c4c] hover:bg-white"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <span className="text-xs text-[#725c4c]">
                My Bag ({cartCount})
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group overflow-hidden rounded-md border border-[#eee2d8] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#eee3d7]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover duration-700"
                  />

                  <span
                    className={`absolute left-3 top-3 rounded-sm px-3 py-1.5 text-[9px] font-semibold tracking-wider ${product.badgeStyle}`}
                  >
                    {product.badge}
                  </span>
                </div>

                <div className="flex min-h-[260px] flex-col p-4">
                  <p className="mb-2 text-[9px] uppercase tracking-widest text-[#927967]">
                    {product.origin} · {product.process}
                  </p>

                  <h3 className="font-serif text-xl text-[#35251d]">
                    {product.name}
                  </h3>

                  <p className="mt-1 text-[11px] text-[#927d6d]">
                    {product.category} · {product.weight}
                  </p>

                  <p className="mt-3 flex text-xs leading-6 text-[#75665c]">
                    {product.description}
                  </p>

                  <div className="mt-5">
                    <p className="font-serif text-xl font-semibold text-[#302219]">
                      {formatPrice(product.price)}
                    </p>

                    <p className="mt-1 text-[9px] uppercase tracking-wider text-[#a18d7d]">
                      Per 1,000g Bag
                    </p>
                  </div>

                  <button
                    onClick={() => setCartCount((prev) => prev + 1)}
                    className="mt-3 w-full rounded-sm bg-[#38271e] px-4 py-3 text-[10px] font-medium tracking-wider text-white transition hover:bg-[#60432f]"
                  >
                    + ADD TO BAG
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex justify-end">
            <button className="text-xs font-medium tracking-wider text-[#765640] transition hover:text-[#302219]">
              VIEW FULL MENU →
            </button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 bg-[#FFDCC7]">
        <div className="p-5">
          <Image
            src="/images/v60.jpe"
            alt="Visit Us"
            width={550}
            height={450}
            className="h-full w-full rounded-lg object-cover"
          />
        </div>

        <div className="flex flex-col justify-center p-8 md:p-12">
          <h2 className="text-[10px] font-semibold text-[#5c473a] tracking-[0.25em] uppercase mb-5">
            Our Terroir Manifesto
          </h2>
          <p className="text-4xl font-serif font-semithin  text-[#4a3a2f]">
            From the Land to Your Cup: A Story of Indonesian Coffee
          </p>
          <p className="mt-6 text-sm font-light text-[#4a3a2f] leading-relaxed">
            Indonesia is home to some of the world's most distinctive coffee
            origins. From the highlands of Gayo to the hills of Temanggung and
            the beautiful landscapes of Bajawa, every region brings its own
            character, aroma, and flavor.
          </p>
          <p className="mt-4 text-sm font-light text-[#4a3a2f] leading-relaxed">
            At SÉRÉN, we believe great coffee begins with great care. We work
            closely with local coffee farmers to select quality coffee beans
            from trusted origins. Every bean is carefully chosen and roasted to
            bring out its natural character, from sweet and fruity notes to rich
            chocolate and warm spices.
          </p>
          <p className="mt-4 text-sm font-light text-[#4a3a2f] leading-relaxed">
            Our goal is simple: to share the authentic taste of Indonesian
            coffee, one carefully crafted cup at a time.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-3">
            <div className=" border-[#fff6ef] bg-[#fff6ec] pl-3 rounded-md p-3">
              <h3 className="font-serif text-2xl text-[#38271e] md:text-2xl">
                40+
              </h3>
              <p className="mt-1 text-[9px] font-semibold tracking-wider text-[#80634e]">
                TRUSTED SUPPLIERS
              </p>
              <p className="mt-0.5 text-[10px] leading-4 text-[#927967]">
                From local farmers
              </p>
            </div>

            <div className=" border-[#fff6ef] bg-[#fff6ec] pl-3 rounded-md p-3">
              <h3 className="font-serif text-2xl text-[#38271e] md:text-2xl">
                100%
              </h3>
              <p className="mt-1 text-[9px] font-semibold tracking-wider text-[#80634e]">
                ALL NATURAL
              </p>
              <p className="mt-0.5 text-[10px] leading-4 text-[#927967]">
                No added preservatives
              </p>
            </div>

            <div className=" border-[#fff6ef] bg-[#fff6ec] pl-3 rounded-md p-3">
              <h3 className="font-serif text-2xl text-[#38271e] md:text-2xl">
                20+
              </h3>
              <p className="mt-1 text-[9px] font-semibold tracking-wider text-[#80634e]">
                EXPORTS
              </p>
              <p className="mt-0.5 text-[10px] leading-4 text-[#927967]">
                International shipments
              </p>
            </div>
          </div>
          <Link
            href="/Report"
            className="mt-5 text-[12px] font-semibold tracking-widest text-[#38271e] hover:underline hover:text-[#815a46] duration-500"
          >
            Read Our Full Provenance Report
          </Link>
        </div>
      </section>

      <section className="bg-[#fcf1e7] w-full md:h-128 px-10 py-14 md:px-25">
        <div className="bg-[#38271e] md:h-100 rounded-[20px] container">
          <div className="p-15">
            <h1 className="text-white text-3xl md:text-5xl pt-7 font-thin leading-[1.1] tracking-tight font-serif">
              Your Coffee Supply, On Your Schedule.
            </h1>
            <p className="text-[#ebb58e] mt-5  md:pr-120 text-sm leading-relaxed">
              Enjoy your favorite SÉRÉN coffee beans without worrying about
              running out. Choose your preferred coffee, set a delivery schedule
              every 7 to 30 days, and enjoy freshly roasted beans for your home
              or business.
            </p>
            <div className="grid grid-cols-2 gap-5 mt-5 text-sm flex-row md:pr-70">
               <h1>Save 15% on every order.</h1>
               <h1>Flexible delivery schedule.</h1>
               <h1>Pause or cancel anytime.</h1>
               <h1>Your choice of beans and grind size.</h1>
            </div>
            <button className="mt-8">
              <Link
                href="/langganan"
                className=" bg-[#f3e9df] text-[#38271e] text-[9px] md:text-[11px] font-semibold tracking-widest px-6 py-3 rounded-sm hover:bg-[#725647]
                 hover:text-white transition duration-600"
              >
                Explore Subscription Plans
              </Link>
            </button>
          </div>
        </div>
      </section>
      <Footer />
      </Header>
    );
};

export default DashboardPage;
