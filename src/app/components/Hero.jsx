import Image from "next/image";

export default function Hero() {
  return (
    <section
      className="relative min-h-[90vh] flex items-center px-margin-mobile md:px-stack-lg max-w-container-max mx-auto py-12 overflow-hidden"
      id="home"
    >
      {/* Premium Background Glows */}
      <div
        className="absolute top-1/4 left-0 w-72 h-72 bg-secondary/10 rounded-full blur-[100px] -z-10 animate-pulse"
        style={{ animationDuration: "8s" }}
      ></div>
      <div
        className="absolute bottom-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse"
        style={{ animationDuration: "12s" }}
      ></div>

      <div className="grid md:grid-cols-12 gap-12 items-center w-full relative z-10">
        {/* Text Content (Col Span 7) */}
        <div className="md:col-span-7 space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 py-1.5 px-4 bg-secondary-container text-on-secondary-container rounded-full font-label-md uppercase tracking-wider text-xs font-bold border border-secondary/20">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-ping"></span>
            Educator &amp; Researcher
          </div>

          {/* Headline */}
          <div className="space-y-2">
            <h1 className="font-display-lg text-4xl md:text-5xl lg:text-6xl text-primary leading-tight font-bold tracking-tight">
              Muhammad Rafliyanto,{" "}
              <span className="font-serif italic font-medium text-secondary">
                M.Pd.
              </span>
            </h1>
            <p className="text-lg md:text-xl font-medium text-secondary/80 font-body-md">
              Bridging Islamic Education with Academic &amp; Research Excellence
            </p>
          </div>

          {/* Description */}
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl leading-relaxed">
            A dedicated professional in Islamic Education and Research, committed
            to fostering intellectual growth and community leadership through
            scholarly excellence and institutional development.
          </p>

          {/* Key Highlights (Cards) */}
          <div className="grid grid-cols-3 gap-4 pt-2">
            <div className="bg-surface-container/60 backdrop-blur-sm p-4 rounded-xl border border-outline-variant/40 hover:border-secondary/40 transition-colors">
              <span className="material-symbols-outlined text-secondary text-2xl mb-1">
                school
              </span>
              <h4 className="font-bold text-primary font-headline-md text-sm">
                UMM Alumnus
              </h4>
              <p className="text-xs text-on-surface-variant">Magister PAI</p>
            </div>
            <div className="bg-surface-container/60 backdrop-blur-sm p-4 rounded-xl border border-outline-variant/40 hover:border-secondary/40 transition-colors">
              <span className="material-symbols-outlined text-secondary text-2xl mb-1">
                menu_book
              </span>
              <h4 className="font-bold text-primary font-headline-md text-sm">
                Journal Editor
              </h4>
              <p className="text-xs text-on-surface-variant">KABILAH Journal</p>
            </div>
            <div className="bg-surface-container/60 backdrop-blur-sm p-4 rounded-xl border border-outline-variant/40 hover:border-secondary/40 transition-colors">
              <span className="material-symbols-outlined text-secondary text-2xl mb-1">
                diversity_3
              </span>
              <h4 className="font-bold text-primary font-headline-md text-sm">
                Founder
              </h4>
              <p className="text-xs text-on-surface-variant">Insan Madani Library</p>
            </div>
          </div>

          {/* Call to Actions */}
          <div className="pt-4 flex flex-wrap gap-4 items-center">
            <a
              className="px-8 py-3.5 bg-primary text-on-primary rounded-xl font-label-md transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20 flex items-center gap-2 group"
              href="#contact"
            >
              Connect With Me
              <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </a>
            <a
              className="px-8 py-3.5 border border-primary text-primary rounded-xl font-label-md transition-all duration-300 hover:bg-primary-container hover:text-white hover:border-primary-container flex items-center gap-2"
              href="#experience"
            >
              View Portfolio
            </a>
          </div>
        </div>

        {/* Image Gallery/Presentation (Col Span 5) */}
        <div className="md:col-span-5 relative">
          {/* Decorative outline boxes behind image */}
          <div className="absolute -inset-4 border border-secondary/20 rounded-2xl transform rotate-2 pointer-events-none -z-10"></div>
          <div className="absolute -inset-2 bg-gradient-to-tr from-secondary/10 to-primary/5 rounded-2xl -z-10 transform -rotate-1 pointer-events-none"></div>

          {/* Main Image Wrapper */}
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden editorial-shadow border border-outline-variant">
            <Image
              className="object-cover w-full h-full grayscale-[10%] hover:scale-105 transition-transform duration-700 ease-out"
              alt="A professional portrait of Muhammad Rafliyanto"
              src="/rafli.jpeg"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent"></div>
          </div>

          {/* Floating Stats Badges */}
          <div
            className="absolute -bottom-6 -left-6 bg-surface/90 backdrop-blur-md p-4 rounded-xl border border-outline-variant shadow-lg max-w-[160px] animate-bounce"
            style={{ animationDuration: "4s" }}
          >
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-2xl">
                verified
              </span>
              <div>
                <p className="text-xs text-on-surface-variant font-medium">GPA Magister</p>
                <p className="font-bold text-primary font-headline-md">3.95 / 4.00</p>
              </div>
            </div>
          </div>

          <div className="absolute -top-6 -right-6 bg-surface/90 backdrop-blur-md p-4 rounded-xl border border-outline-variant shadow-lg max-w-[160px]">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-2xl">
                article
              </span>
              <div>
                <p className="text-xs text-on-surface-variant font-medium">Research</p>
                <p className="font-bold text-primary font-headline-md">PAI &amp; Social</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
