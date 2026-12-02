const features = [
  {
    title: "Saltwater Fishing",
    text: "Love fishing? With some of the best spots available year-round, from coastline to the deep sea, you won’t be short for choice.",
  },
  {
    title: "Marine Snorkelling",
    text: "Go deep sea diving in some of the most pristine waters on the planet, from Costa Rica and the Canary Islands to Hawaii and Thailand.",
  },
  {
    title: "All-Day Parasailing",
    text: "Glide through the wide open, fresh air overlooking gorgeous open bodies of ocean water to sun-swept vistas and woodland hills.",
  },
];

export default function Hero({ onOpenDestination }) {
  const handleOpenDestination = (event) => {
    event.preventDefault();
    onOpenDestination();
  };

  return (
    <section className="journey-section mt-10 flex flex-col items-start justify-between px-6 lg:flex-row lg:px-8 xl:px-[200px]">
      {/* Left Content */}
      <div className="max-w-xl pb-[50px] text-center lg:pb-8 lg:text-left">
        <h2 className="text-4xl font-bold leading-[1.1] sm:text-5xl md:text-6xl lg:text-7xl">
          Discover the <span className="inline md:mt-3 md:block">water</span>
        </h2>

        <p className="mx-auto mt-8 max-w-lg text-2xl leading-[1.7] text-gray-200 md:text-[32px]">
          From pristine waters to majestic forests... we have it all.
        </p>

        <div className="journey-divider bg-muted"></div>

        <div className="journey-cta">
          <div className="journey-line bg-muted"></div>

          <span className="journey-arrow text-muted"> &gt; </span>

          <a
            href="#destination"
            className="journey-link text-muted"
            onClick={handleOpenDestination}
          >
            Start Your Journey Today
          </a>
        </div>
      </div>

      {/* Glass Card */}
      <div className="relative -mx-6 w-auto bg-gradient-to-br from-black/15 to-black/50 p-6 shadow-2xl backdrop-blur-[25px] lg:mx-0 lg:w-full lg:max-w-[580px] lg:left-16 lg:top-20">
        <div className="flex flex-col gap-8">
          {features.map(({ title, text }) => (
            <div
              key={title}
              tabIndex={0}
              className="group relative cursor-pointer overflow-hidden rounded-lg p-3 outline-none"
            >
              <span className="absolute inset-y-0 left-0 hidden w-[7px] rounded-r-full bg-text opacity-0 transition-all duration-300 lg:block group-hover:opacity-100 group-focus:opacity-100"></span>

              <div className="text-center transition-all duration-300 lg:pl-6 lg:text-left">
                <h2 className="text-3xl font-medium transition-colors duration-300 group-hover:text-white">
                  {title}
                </h2>

                <p className="mx-auto mt-4 max-w-[425px] text-gray-200 lg:mx-0">
                  {text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
