
"use client";

import Header from "@/components/header";
import Footer from "@/components/footer";
import Image from "next/image";
import { products } from "@/Data/data";
import { useMemo, useState } from "react";
import { toast } from "sonner";

const Subscribe = () => {
  const [selectedProducts, setSelectedProducts] = useState<
    Record<number, number>
  >({});

  const [frequency, setFrequency] = useState(14);
  const [duration, setDuration] = useState("3 months");
  const [customerType, setCustomerType] = useState("Cafe");
  const [deliveryAddress, setDeliveryAddress] = useState("");

  const selectedItems = useMemo(() => {
    return products
      .filter((product) => selectedProducts[product.id] > 0)
      .map((product) => ({
        ...product,
        quantity: selectedProducts[product.id],
      }));
  }, [selectedProducts]);

  const subtotal = selectedItems.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  );

  const discount = subtotal * 0.1;
  const total = subtotal - discount;

  const totalProducts = selectedItems.reduce(
    (total, product) => total + product.quantity,
    0
  );

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleAddProduct = (id: number) => {
    setSelectedProducts((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const handleRemoveProduct = (id: number) => {
    setSelectedProducts((prev) => {
      const newProducts = { ...prev };

      if (newProducts[id] > 1) {
        newProducts[id] -= 1;
      } else {
        delete newProducts[id];
      }

      return newProducts;
    });
  };

  const handleSubscribe = () => {
    if (selectedItems.length === 0) {
      toast.error("Pilih minimal satu jenis kopi terlebih dahulu.");
      return;
    }

    if (!deliveryAddress.trim()) {
      toast.error("Masukkan alamat pengiriman terlebih dahulu.");
      return;
    }

    toast.success("Rencana langganan berhasil dibuat!");

    console.log({
      customerType,
      selectedItems,
      frequency,
      duration,
      deliveryAddress,
      subtotal,
      discount,
      total,
    });
  };

  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#F7F2E9] text-[#34251F]">
        <section className="px-5 pb-12 pt-16 text-center md:px-10 md:pt-24">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#795B48]">
            SÉRÉN Coffee Subscription
          </p>

          <h1 className="font-serif text-4xl leading-tight md:text-6xl">
            Your Coffee, <br className="hidden md:block" />
            Delivered Your Way.
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#8C8177]">
            Nikmati pilihan biji kopi terbaik dari berbagai daerah Indonesia.
            Tentukan jenis kopi, jumlah, jadwal, dan durasi pengiriman sesuai
            kebutuhan bisnis maupun rumahmu.
          </p>
        </section>

        <section className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 px-5 pb-20 md:px-10 lg:grid-cols-[1fr_350px]">
          <div className="space-y-10">
            <div className="border-b border-[#E6DED2] pb-6">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#795B48]">
                    Step 01
                  </p>

                  <h2 className="mt-2 font-serif text-3xl">
                    Choose Your Beans
                  </h2>

                  <p className="mt-2 text-sm text-[#8C8177]">
                    Pilih satu atau beberapa jenis biji kopi.
                  </p>
                </div>

                <span className="text-xs text-[#8C8177]">
                  {totalProducts} items selected
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {products.map((product) => {
                  const quantity = selectedProducts[product.id] || 0;

                  return (
                    <article
                      key={product.id}
                      className="group overflow-hidden rounded-xl border border-[#E6DED2] bg-[#FFFDF8] transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div className="relative h-56 overflow-hidden bg-[#EAE2D7]">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />

                        <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[9px] font-semibold ${product.badgeStyle}`}>
                          {product.badge.trim()}
                        </span>
                      </div>

                      <div className="p-5">
                        <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8C8177]">
                          {product.category} · {product.origin}
                        </p>

                        <h3 className="mt-2 min-h-12 font-serif text-lg">
                          {product.name}
                        </h3>

                        <p className="mt-2 text-xs text-[#8C8177]">
                          {product.process} · {product.weight}
                        </p>

                        <p className="mt-4 text-sm font-semibold">
                          {formatPrice(product.price)}
                        </p>

                        <div className="mt-5 flex items-center justify-between border-t border-[#E6DED2] pt-4">
                          {quantity > 0 ? (
                            <div className="flex items-center gap-4">
                              <button
                                onClick={() => handleRemoveProduct(product.id)}
                                className="flex size-8 items-center justify-center border border-[#D8CEC1] transition hover:bg-[#F0E8DD]"
                              >
                                −
                              </button>

                              <span className="min-w-4 text-center text-sm font-semibold">
                                {quantity}
                              </span>

                              <button
                                onClick={() => handleAddProduct(product.id)}
                                className="flex size-8 items-center justify-center bg-[#34251F] text-white transition hover:bg-[#795B48]"
                              >
                                +
                              </button>
                            </div>
                          ) : (
                            <span className="text-xs text-[#8C8177]">
                              Add to your plan
                            </span>
                          )}

                          <button
                            onClick={() => handleAddProduct(product.id)}
                            className="text-[10px] font-semibold uppercase tracking-wider text-[#795B48] transition hover:text-[#34251F]"
                          >
                            {quantity > 0 ? "Add More +" : "Select +"}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="border-b border-[#E6DED2] pb-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#795B48]">
                Step 02
              </p>

              <h2 className="mt-2 font-serif text-3xl">
                Subscription Details
              </h2>

              <p className="mt-2 text-sm text-[#8C8177]">
                Sesuaikan langganan dengan kebutuhan pengirimanmu.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-3 block text-xs font-semibold">
                    Customer Type
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    {["Cafe", "Personal"].map((type) => (
                      <button
                        key={type}
                        onClick={() => setCustomerType(type)}
                        className={`border px-4 py-3 text-sm transition ${
                          customerType === type
                            ? "border-[#34251F] bg-[#34251F] text-white"
                            : "border-[#D8CEC1] bg-[#FFFDF8] hover:border-[#795B48]"
                        }`}
                      >
                        {type === "Cafe" ? "Cafe / Business" : "Personal"}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-3 block text-xs font-semibold">
                    Delivery Frequency
                  </label>

                  <select
                    value={frequency}
                    onChange={(e) => setFrequency(Number(e.target.value))}
                    className="w-full border border-[#D8CEC1] bg-[#FFFDF8] px-4 py-3 text-sm outline-none focus:border-[#795B48]"
                  >
                    <option value={7}>Every 7 Days</option>
                    <option value={14}>Every 14 Days</option>
                    <option value={21}>Every 21 Days</option>
                    <option value={30}>Every 30 Days</option>
                  </select>
                </div>

                <div>
                  <label className="mb-3 block text-xs font-semibold">
                    Subscription Duration
                  </label>

                  <select
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full border border-[#D8CEC1] bg-[#FFFDF8] px-4 py-3 text-sm outline-none focus:border-[#795B48]"
                  >
                    <option value="2 weeks">2 Weeks</option>
                    <option value="4 weeks">4 Weeks</option>
                    <option value="3 months">3 Months</option>
                    <option value="6 months">6 Months</option>
                    <option value="1 year">1 Year</option>
                    <option value="2 years">2 Years</option>
                  </select>
                </div>

                <div>
                  <label className="mb-3 block text-xs font-semibold">
                    Delivery Address
                  </label>

                  <input
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Enter your delivery address"
                    className="w-full border border-[#D8CEC1] bg-[#FFFDF8] px-4 py-3 text-sm outline-none transition placeholder:text-[#B3A89C] focus:border-[#795B48]"
                  />
                </div>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#795B48]">
                Step 03
              </p>

              <h2 className="mt-2 font-serif text-3xl">
                Delivery Information
              </h2>

              <div className="mt-5 flex flex-col gap-3 rounded-xl border border-[#E6DED2] bg-[#FFFDF8] p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold">
                    Your Subscription Schedule
                  </p>

                  <p className="mt-2 text-xs leading-6 text-[#8C8177]">
                    Pengiriman dilakukan setiap {frequency} hari selama{" "}
                    {duration}.
                  </p>
                </div>

                <span className="w-fit rounded-full bg-[#E8EDE1] px-4 py-2 text-[10px] font-semibold text-[#435C43]">
                  Flexible Schedule
                </span>
              </div>
            </div>
          </div>

          <aside className="h-fit rounded-xl border border-[#E6DED2] bg-[#FFFDF8] p-6 lg:sticky lg:top-28">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#795B48]">
              Subscription Summary
            </p>

            <h2 className="mt-2 font-serif text-2xl">
              Your Plan
            </h2>

            <div className="my-6 border-t border-[#E6DED2]" />

            <div className="space-y-4">
              {selectedItems.length > 0 ? (
                selectedItems.map((product) => (
                  <div
                    key={product.id}
                    className="flex justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs font-semibold">
                        {product.name}
                      </p>

                      <p className="mt-1 text-[10px] text-[#8C8177]">
                        {product.quantity} × {product.weight}
                      </p>
                    </div>

                    <p className="whitespace-nowrap text-xs font-medium">
                      {formatPrice(product.price * product.quantity)}
                    </p>
                  </div>
                ))
              ) : (
                <p className="py-5 text-center text-xs text-[#8C8177]">
                  Belum ada kopi yang dipilih.
                </p>
              )}
            </div>

            <div className="my-6 border-t border-[#E6DED2]" />

            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-[#8C8177]">Customer</span>
                <span className="font-medium">{customerType}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-[#8C8177]">Frequency</span>
                <span className="font-medium">{frequency} Days</span>
              </div>

              <div className="flex justify-between">
                <span className="text-[#8C8177]">Duration</span>
                <span className="font-medium">{duration}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-[#8C8177]">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              <div className="flex justify-between text-[#435C43]">
                <span>Subscription Discount (10%)</span>
                <span>-{formatPrice(discount)}</span>
              </div>
            </div>

            <div className="my-6 border-t border-[#E6DED2]" />

            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">Estimated Total</span>

              <span className="font-serif text-xl font-semibold">
                {formatPrice(total)}
              </span>
            </div>

            <p className="mt-2 text-[10px] leading-5 text-[#8C8177]">
              Harga ini merupakan estimasi untuk satu pengiriman, belum
              termasuk biaya pengiriman.
            </p>

            <button
              onClick={handleSubscribe}
              className="mt-7 w-full bg-[#34251F] px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition duration-300 hover:bg-[#795B48]"
            >
              Confirm Subscription
            </button>

            <p className="mt-4 text-center text-[10px] leading-5 text-[#8C8177]">
              Kamu dapat meninjau kembali detail langganan sebelum pembayaran.
            </p>
          </aside>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Subscribe;
