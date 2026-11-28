
import { Suspense } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/Data/data";
import { notFound } from "next/navigation";
import { createSlug } from "@/lib/slug";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

async function ProductDetailContent({ params }: Props) {
  const { slug } = await params;

  const product = products.find(
    (item) => createSlug(item.name) === slug
  );

  if (!product) {
    notFound();
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#FFF8F2] px-6 py-10 md:px-10 lg:px-16 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/ourBeans"
            className="text-xs uppercase tracking-widest text-[#795B48] hover:text-[#34251F]"
          >
            ← Back to Our Beans
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-16">
            <div className="relative min-h-[350px] overflow-hidden rounded-md bg-[#F3E9DF] md:min-h-[500px]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />

              <span
                className={`absolute left-5 top-5 rounded-sm px-4 py-2 text-[10px] font-semibold ${product.badgeStyle}`}
              >
                {product.badge.trim()}
              </span>
            </div>

            <div className="flex flex-col justify-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#795B48]">
                SÉRÉN SPECIALTY COFFEE
              </p>

              <h1 className="mt-5 font-serif text-3xl leading-tight text-[#34251F] md:text-5xl">
                {product.name}
              </h1>

              <p className="mt-5 text-sm leading-7 text-[#75665D]">
                {product.description}
              </p>

              <div className="mt-8 border-y border-[#E8DCD1] py-6">
                <p className="text-2xl font-semibold text-[#34251F]">
                  {formatPrice(product.price)}
                </p>

                <p className="mt-2 text-xs text-[#8C8177]">
                  Price per {product.weight}
                </p>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-5">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#8C8177]">
                    Origin
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#34251F]">
                    {product.origin}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#8C8177]">
                    Category
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#34251F]">
                    {product.category}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#8C8177]">
                    Process
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#34251F]">
                    {product.process}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#8C8177]">
                    Weight
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#34251F]">
                    {product.weight}
                  </p>
                </div>
              </div>

              <div className="mt-10">
                <Link
                  href="/ourBeans"
                  className="inline-flex w-full items-center justify-center bg-[#34251F] px-6 py-4 text-[10px] font-semibold uppercase tracking-widest text-white transition hover:bg-[#795B48]"
                >
                  Explore More Beans
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default function ProductDetailPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#FFF8F2]">
          <p className="text-sm text-[#795B48]">
            Loading product details...
          </p>
        </div>
      }
    >
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
