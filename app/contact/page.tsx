
"use client";

import Header from "@/components/header";
import Footer from "@/components/footer";
import Link from "next/link";
import { useState } from "react";

const ContactPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [subject, setSubject] = useState("Wholesale Coffee Supply");
  const [message, setMessage] = useState("");

  const contactInfo = [
    {
      number: "01",
      title: "Instagram",
      value: "@seren.specialtycoffee",
      description: "Follow our latest coffee collections and updates.",
      link: "https://instagram.com/seren.specialtycoffee",
      action: "Visit Instagram",
    },
    {
      number: "02",
      title: "WhatsApp",
      value: "+62 000-0000-0000",
      description: "Contact our team for product and business inquiries.",
      link: "https://wa.me/620000000000",
      action: "Chat With Us",
    },
    {
      number: "03",
      title: "Email",
      value: "hello@serencoffee.example",
      description: "Send us your business proposals and inquiries.",
      link: "mailto:hello@serencoffee.example",
      action: "Send Email",
    },
  ];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subjectText = encodeURIComponent(
      `SÉRÉN Business Inquiry - ${subject}`
    );

    const bodyText = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nBusiness: ${business}\nInquiry: ${subject}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:hello@serencoffee.example?subject=${subjectText}&body=${bodyText}`;
  };

  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#F7F3EB] text-[#34251F]">

        <section className="relative overflow-hidden bg-[#34251F] px-6 py-20 text-[#FFFDF8] md:px-12 md:py-28 lg:px-20">
          <div className="relative z-10 mx-auto max-w-7xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C7A98B]">
              GET IN TOUCH · SÉRÉN SPECIALTY COFFEE
            </p>

            <h1 className="mt-7 max-w-4xl font-serif text-5xl leading-tight md:text-6xl lg:text-7xl">
              Let's Build
              <br />
              Something
              <br />
              Exceptional.
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-7 text-[#D8C9BC] md:text-base">
              Looking for a reliable Indonesian coffee bean supplier?
              We would love to hear about your business and explore
              opportunities to work together.
            </p>

            <Link
              href="#contact-form"
              className="mt-9 inline-flex border border-[#C7A98B] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#C7A98B] hover:text-[#34251F]"
            >
              Start an Inquiry
            </Link>
          </div>

          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-[#8D705B]/30" />
          <div className="pointer-events-none absolute -right-12 -top-12 h-72 w-72 rounded-full border border-[#8D705B]/30" />
          <div className="pointer-events-none absolute bottom-[-180px] right-20 h-96 w-96 rounded-full bg-[#795B48]/20 blur-3xl" />
        </section>

        <section className="px-6 py-20 md:px-12 lg:px-20">
          <div className="mx-auto max-w-7xl">

            <div className="max-w-2xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#795B48]">
                Contact Information
              </p>

              <h2 className="mt-4 font-serif text-4xl md:text-5xl">
                We'd Love to Hear From You.
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#75665D]">
                Connect with our team through our official communication
                channels for product information, wholesale orders,
                and business partnerships.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
              {contactInfo.map((contact) => (
                <div
                  key={contact.number}
                  className="group border border-[#E6DED2] bg-[#FFFDF8] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#34251F]/5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold tracking-widest text-[#A58A70]">
                      {contact.number}
                    </span>

                    <span className="text-xl text-[#795B48]">
                      ↗
                    </span>
                  </div>

                  <h3 className="mt-8 font-serif text-2xl">
                    {contact.title}
                  </h3>

                  <p className="mt-3 break-words text-sm font-semibold text-[#795B48]">
                    {contact.value}
                  </p>

                  <p className="mt-4 min-h-[48px] text-xs leading-6 text-[#8C8177]">
                    {contact.description}
                  </p>

                  <a
                    href={contact.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex border-b border-[#795B48] pb-1 text-[9px] font-semibold uppercase tracking-widest text-[#34251F] transition hover:text-[#A58A70]"
                  >
                    {contact.action}
                  </a>
                </div>
              ))}
            </div>

          </div>
        </section>

        <section
          id="contact-form"
          className="bg-[#EDE3D7] px-6 py-20 md:px-12 lg:px-20"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr]">

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#795B48]">
                Business Inquiry
              </p>

              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
                Tell Us About
                <br />
                Your Business.
              </h2>

              <p className="mt-6 max-w-md text-sm leading-7 text-[#75665D]">
                Whether you are interested in wholesale coffee supply,
                bulk orders, or a long-term partnership, send us
                your inquiry.
              </p>

              <div className="mt-10 border-t border-[#D8C9B8] pt-7">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#795B48]">
                  Our Business Location
                </p>

                <h3 className="mt-4 font-serif text-2xl">
                  Malang, East Java
                </h3>

                <p className="mt-3 text-xs leading-6 text-[#75665D]">
                  SÉRÉN Main Office
                  <br />
                  Malang, East Java, Indonesia
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="border border-[#DDD0C1] bg-[#FFFDF8] p-6 md:p-9"
            >
              <h3 className="font-serif text-2xl">
                Send an Inquiry
              </h3>

              <p className="mt-2 text-xs text-[#8C8177]">
                Fill in the details below and tell us what you need.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">

                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-[#795B48]">
                    Full Name
                  </label>

                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-3 w-full border-b border-[#D8CEC1] bg-transparent py-3 text-sm outline-none transition placeholder:text-[#B0A398] focus:border-[#795B48]"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-[#795B48]">
                    Email Address
                  </label>

                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="mt-3 w-full border-b border-[#D8CEC1] bg-transparent py-3 text-sm outline-none transition placeholder:text-[#B0A398] focus:border-[#795B48]"
                  />
                </div>

              </div>

              <div className="mt-7">
                <label className="text-[10px] font-semibold uppercase tracking-widest text-[#795B48]">
                  Business / Company
                </label>

                <input
                  type="text"
                  value={business}
                  onChange={(e) => setBusiness(e.target.value)}
                  placeholder="Your business name"
                  className="mt-3 w-full border-b border-[#D8CEC1] bg-transparent py-3 text-sm outline-none transition placeholder:text-[#B0A398] focus:border-[#795B48]"
                />
              </div>

              <div className="mt-7">
                <label className="text-[10px] font-semibold uppercase tracking-widest text-[#795B48]">
                  Inquiry Type
                </label>

                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-3 w-full border-b border-[#D8CEC1] bg-transparent py-3 text-sm text-[#34251F] outline-none focus:border-[#795B48]"
                >
                  <option>Wholesale Coffee Supply</option>
                  <option>Bulk Coffee Order</option>
                  <option>Business Partnership</option>
                  <option>Product Information</option>
                  <option>Other Inquiry</option>
                </select>
              </div>

              <div className="mt-7">
                <label className="text-[10px] font-semibold uppercase tracking-widest text-[#795B48]">
                  Your Message
                </label>

                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your inquiry..."
                  className="mt-3 w-full resize-none border-b border-[#D8CEC1] bg-transparent py-3 text-sm outline-none transition placeholder:text-[#B0A398] focus:border-[#795B48]"
                />
              </div>

              <button
                type="submit"
                className="mt-9 w-full bg-[#34251F] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#795B48]"
              >
                Send Business Inquiry
              </button>

              <p className="mt-4 text-center text-[10px] leading-5 text-[#A09387]">
                This demo form opens your default email application.
              </p>
            </form>

          </div>
        </section>

        <section className="px-6 py-20 text-center md:px-12 lg:px-20">
          <div className="mx-auto max-w-3xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#795B48]">
              Discover SÉRÉN
            </p>

            <h2 className="mt-5 font-serif text-3xl leading-tight md:text-4xl">
              Good Coffee Begins with Good Origins.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#75665D]">
              Explore our collection of Indonesian specialty coffee
              beans and find the right origin for your business.
            </p>

            <Link
              href="/ourBeans"
              className="mt-8 inline-flex bg-[#34251F] px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#795B48]"
            >
              Explore Our Beans
            </Link>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
};

export default ContactPage;
