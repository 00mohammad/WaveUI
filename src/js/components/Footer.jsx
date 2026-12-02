import logo from "../../assets/icons/oceanica-logo-mark.svg";
import social1 from "../../assets/images/social-icon-01.png";
import social2 from "../../assets/images/social-icon-02.png";
import social3 from "../../assets/images/social-icon-03.png";
import social4 from "../../assets/images/social-icon-04.png";
import social5 from "../../assets/images/social-icon-05.png";

const address = [
  "1 The Marina",
  "Lakeside",
  "Oceanville",
  "STATE",
  "xxxxx-xxxxx",
];

const columns = [
  {
    title: "About & Support",
    titleClass: "mb-5 font-semibold",
    links: ["Home", "Tours", "Pricing", "Contact & Support", "FAQs"],
  },
  {
    title: "Packages & Deals",
    titleClass: "mb-5 text-center font-semibold lg:text-left",
    links: [
      "Travel Blog",
      "Subscriptions",
      "Popular Destinations",
      "Last Minute Packages",
      "Site Map",
    ],
  },
  {
    title: "Legal",
    titleClass: "mb-5 font-semibold",
    links: [
      "Terms & Conditions",
      "Privacy Statement",
      "Cookie Policy",
      "Disclaimer",
      "Payment Options",
    ],
  },
];

const socialIcons = [social1, social2, social3, social4, social5];

export default function Footer() {
  return (
    <footer>
      <section className="px-6 py-36 sm:px-10 md:px-16 lg:px-20 xl:px-[200px]">
        {/* Footer Top */}
        <div className="mb-14 flex items-center justify-center gap-2.5 lg:justify-start">
          <img src={logo} alt="Oceanica Logo" className="h-7 w-8" />
          <h1 className="text-4xl font-bold">Oceanica</h1>
        </div>

        {/* Footer Content */}
        <div className="grid grid-cols-3 gap-x-5 gap-y-12 md:gap-x-10 lg:grid-cols-4 lg:gap-x-16">
          <div className="col-span-3 space-y-3 text-center lg:col-span-1 lg:text-left">
            {address.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          {columns.map(({ title, titleClass, links }) => (
            <div key={title} className="space-y-3 font-normal">
              <p className={titleClass}>{title}</p>

              <div className="h-px w-full bg-white"></div>

              {links.map((link) => (
                <p key={link}>{link}</p>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="px-6 py-8 sm:px-10 md:px-16 lg:px-20 xl:px-[200px]">
        <p className="text-center text-sm font-semibold">
          Sign Up to receive 10% off your first package deal*
        </p>

        <form className="mx-auto mt-7 flex max-w-[420px] items-start gap-3">
          <div className="flex-1">
            <label
              htmlFor="email"
              className="block border-b border-white pb-2 text-xs"
            >
              Email Address
            </label>

            <input
              id="email"
              type="email"
              autoComplete="email"
              className="w-full bg-transparent pt-1 outline-none"
            />
          </div>

          <button
            type="submit"
            className="h-8 shrink-0 border border-white px-4 text-xs transition hover:text-primary hover:text-black"
          >
            Submit
          </button>
        </form>

        <div className="mx-auto mt-8 flex max-w-[420px] items-center gap-6">
          <input
            id="gdpr"
            type="checkbox"
            className="h-7 w-7 shrink-0 appearance-none border border-white bg-transparent"
          />

          <label htmlFor="gdpr" className="text-xs">
            GDPR STATEMENT
          </label>
        </div>

        <p className="mx-auto mt-6 max-w-[420px] text-xs leading-5">
          *Offer valid for a certain period and only on particular packages.
          T&amp;Cs apply.
        </p>
      </section>

      {/* Social Icons */}
      <div className="flex flex-wrap items-center justify-center gap-6 py-24 sm:gap-8 md:gap-10">
        {socialIcons.map((icon, index) => (
          <img key={index} src={icon} alt="" />
        ))}
      </div>
    </footer>
  );
}
