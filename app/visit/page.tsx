
import Header from "@/components/header";
import Footer from "@/components/footer";
import Link from "next/link";

const sourcingRegions = [
  {
    province: "Aceh",
    origin: "Gayo",
    type: "Arabica",
    description: "Highland coffee with distinctive Indonesian character.",
    number: "01",
  },
  {
    province: "North Sumatra",
    origin: "Mandailing",
    type: "Arabica",
    description: "Coffee sourced from the highlands of North Sumatra.",
    number: "02",
  },
  {
    province: "Lampung",
    origin: "Lampung",
    type: "Robusta",
    description: "Robusta beans with a rich and full-bodied profile.",
    number: "03",
  },
  {
    province: "West Java",
    origin: "Java Preanger",
    type: "Arabica",
    description: "Selected beans from the West Java highlands.",
    number: "04",
  },
  {
    province: "Central Java",
    origin: "Temanggung",
    type: "Robusta",
    description: "Carefully selected beans from Central Java.",
    number: "05",
  },
  {
    province: "East Java",
    origin: "Dampit",
    type: "Robusta",
    description: "Our selected Robusta coffee from Malang region.",
    number: "06",
  },
  {
    province: "Bali",
    origin: "Kintamani",
    type: "Arabica",
    description: "Highland coffee from the Kintamani region.",
    number: "07",
  },
  {
    province: "South Sulawesi",
    origin: "Toraja",
    type: "Arabica",
    description: "Specialty coffee from the Toraja highlands.",
    number: "08",
  },
  {
    province: "East Nusa Tenggara",
    origin: "Flores Bajawa",
    type: "Arabica",
    description: "Selected coffee beans from Flores.",
    number: "09",
  },
];

const operations = [
  {
    number: "01",
    title: "Processing Facility",
    subtitle: "MALANG, EAST JAVA",
    description:
      "Our planned processing facility is where selected coffee beans are received, sorted, quality-checked, and prepared for distribution.",
    details: [
      "Green bean receiving",
      "Sorting and quality control",
      "Roasting and product preparation",
      "Packaging and storage",
    ],
  },
  {
    number: "02",
    title: "Main Office",
    subtitle: "MALANG, EAST JAVA",
    description:
      "The central office manages business operations, supplier relationships, customer inquiries, and distribution coordination.",
    details: [
      "Business and administration",
      "Supplier coordination",
      "Customer and partner relations",
      "Distribution management",
    ],
  },
];

const VisitPage = () => {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#F7F3EB] text-[#34251F]">

        <section className="relative overflow-hidden bg-[#34251F] px-6 py-20 text-[#FFFDF8] md:px-12 md:py-28 lg:px-20">
          <div className="relative z-10 mx-auto max-w-7xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#D7B99B]">
              SÉRÉN SPECIALTY COFFEE
            </p>

            <h1 className="mt-7 max-w-4xl font-serif text-5xl leading-tight md:text-6xl lg:text-7xl">
              From Indonesian
              <br />
              Highlands to Your
              <br />
              Business.
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-7 text-[#D8C9BC] md:text-base">
              We connect carefully selected Indonesian coffee origins
              with businesses through responsible sourcing, quality
              control, and reliable supply.
            </p>

            <Link
              href="#sourcing"
              className="mt-9 inline-flex border border-[#C7A98B] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#C7A98B] hover:text-[#34251F]"
            >
              Explore Our Origins
            </Link>
          </div>

          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-[#8D705B]/30" />
          <div className="pointer-events-none absolute -right-12 -top-12 h-72 w-72 rounded-full border border-[#8D705B]/30" />
          <div className="pointer-events-none absolute bottom-[-180px] right-20 h-96 w-96 rounded-full bg-[#795B48]/20 blur-3xl" />
        </section>

        <section
          id="sourcing"
          className="px-6 py-20 md:px-12 lg:px-20 lg:py-24"
        >
          <div className="mx-auto max-w-7xl">

            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#795B48]">
                  Our Sourcing Network
                </p>

                <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">
                  Nine Regions.
                  <br />
                  One Coffee Standard.
                </h2>
              </div>

              <p className="max-w-md text-sm leading-7 text-[#75665D]">
                Our sourcing concept focuses on coffee-producing regions
                across Indonesia, celebrating the unique character
                of each origin.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {sourcingRegions.map((region) => (
                <div
                  key={region.number}
                  className="group border border-[#E6DED2] bg-[#FFFDF8] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#BBA48D] hover:shadow-lg hover:shadow-[#34251F]/5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold tracking-widest text-[#A58A70]">
                      {region.number}
                    </span>

                    <span className="border border-[#E6DED2] px-3 py-1 text-[9px] uppercase tracking-wider text-[#795B48]">
                      {region.type}
                    </span>
                  </div>

                  <h3 className="mt-8 font-serif text-2xl text-[#34251F]">
                    {region.province}
                  </h3>

                  <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-[#795B48]">
                    {region.origin}
                  </p>

                  <p className="mt-5 min-h-[48px] text-xs leading-6 text-[#8C8177]">
                    {region.description}
                  </p>

                  <div className="mt-6 border-t border-[#E6DED2] pt-4">
                    <span className="text-[9px] font-semibold uppercase tracking-widest text-[#A58A70]">
                      Indonesian Coffee Origin
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        <section className="bg-[#EDE3D7] px-6 py-20 md:px-12 lg:px-20">
          <div className="mx-auto max-w-7xl">

            <div className="max-w-2xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#795B48]">
                Our Operations
              </p>

              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
                Where Quality Meets
                <br />
                Consistency.
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#75665D]">
                Our planned operations are centered in Malang,
                East Java, bringing processing activities and
                business management together in one location.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {operations.map((operation) => (
                <div
                  key={operation.number}
                  className="border border-[#DDD0C1] bg-[#FFFDF8] p-7 md:p-9"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-widest text-[#A58A70]">
                      {operation.number}
                    </span>

                    <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#795B48]">
                      {operation.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-8 font-serif text-3xl text-[#34251F]">
                    {operation.title}
                  </h3>

                  <p className="mt-5 text-sm leading-7 text-[#75665D]">
                    {operation.description}
                  </p>

                  <div className="mt-8 border-t border-[#E6DED2] pt-6">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#A58A70]">
                      Main Activities
                    </p>

                    <div className="mt-5 space-y-4">
                      {operation.details.map((detail, index) => (
                        <div
                          key={detail}
                          className="flex items-center gap-3"
                        >
                          <span className="text-[10px] text-[#A58A70]">
                            0{index + 1}
                          </span>

                          <p className="text-xs text-[#634F43]">
                            {detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-9 border-t border-[#E6DED2] pt-5">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-[#795B48]">
                      Malang, East Java, Indonesia
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        <section className="px-6 py-20 md:px-12 lg:px-20 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:items-center">

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#795B48]">
                  Business Partnership
                </p>

                <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
                  Looking for a
                  <br />
                  Reliable Coffee
                  <br />
                  Supplier?
                </h2>

                <p className="mt-6 max-w-lg text-sm leading-7 text-[#75665D]">
                  Whether you are a coffee shop, roastery, distributor,
                  or business looking for Indonesian coffee beans,
                  SÉRÉN is ready to explore a potential partnership.
                </p>

                <Link
                  href="/contact"
                  className="mt-9 inline-flex bg-[#34251F] px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#795B48]"
                >
                  Contact Our Team
                </Link>
              </div>

              <div className="border border-[#E6DED2] bg-[#FFFDF8] p-8 md:p-10">
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A58A70]">
                  SÉRÉN Specialty Coffee
                </p>

                <h3 className="mt-5 font-serif text-3xl">
                  Our Business Focus
                </h3>

                <div className="mt-8 space-y-6">
                  {[
                    ["01", "Indonesian Coffee Sourcing"],
                    ["02", "Coffee Bean Processing"],
                    ["03", "Wholesale Coffee Supply"],
                    ["04", "Business Partnerships"],
                  ].map(([number, title]) => (
                    <div
                      key={number}
                      className="flex items-center gap-5 border-b border-[#E6DED2] pb-5"
                    >
                      <span className="text-xs text-[#A58A70]">
                        {number}
                      </span>

                      <p className="text-sm font-medium text-[#34251F]">
                        {title}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="mt-8 text-xs leading-6 text-[#8C8177]">
                  Connecting Indonesian coffee origins with businesses
                  through a focused supply chain.
                </p>
              </div>

            </div>
          </div>
        </section>

        <section className="bg-[#34251F] px-6 py-16 text-center text-[#FFFDF8] md:px-12">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C7A98B]">
            SÉRÉN SPECIALTY COFFEE
          </p>

          <h2 className="mx-auto mt-5 max-w-2xl font-serif text-3xl leading-tight md:text-4xl">
            Bringing Indonesian Coffee Closer to Your Business.
          </h2>

          <Link
            href="/ourBeans"
            className="mt-8 inline-flex border border-[#C7A98B] px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] transition hover:bg-[#C7A98B] hover:text-[#34251F]"
          >
            Explore Our Beans
          </Link>
        </section>

      </main>

      <Footer />
    </>
  );
};

export default VisitPage;
