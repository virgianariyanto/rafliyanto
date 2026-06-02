export default function Contact() {
  return (
    <section
      className="py-stack-lg bg-surface-container-high relative overflow-hidden"
      id="contact"
    >
      <div
        className="absolute top-0 right-0 opacity-5 pointer-events-none select-none"
        style={{ zIndex: 0 }}
      >
        <span
          className="material-symbols-outlined text-[300px]"
          style={{ fontVariationSettings: "'wght' 100" }}
        >
          mail
        </span>
      </div>
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-stack-lg relative z-10">
        <div className="max-w-2xl">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-stack-sm">
            Let&apos;s Collaborate
          </h2>
          <p className="font-body-md text-on-surface-variant mb-stack-md">
            Open for research partnerships, educational consulting, and guest
            lecturing opportunities.
          </p>
          <div className="space-y-4">
            <a
              className="flex items-center gap-4 p-4 bg-surface rounded-xl border border-outline-variant hover:border-primary transition-all group"
              href="mailto:m.rafliyanto@email.com"
            >
              <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-primary-fixed group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">alternate_email</span>
              </div>
              <div>
                <p className="font-label-sm text-on-surface-variant">Email</p>
                <p className="font-label-md text-primary">m.rafliyanto@email.com</p>
              </div>
            </a>
            <a
              className="flex items-center gap-4 p-4 bg-surface rounded-xl border border-outline-variant hover:border-primary transition-all group"
              href="#"
            >
              <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-primary-fixed group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">public</span>
              </div>
              <div>
                <p className="font-label-sm text-on-surface-variant">LinkedIn</p>
                <p className="font-label-md text-primary">
                  linkedin.com/in/mrafliyanto
                </p>
              </div>
            </a>
            <div className="flex items-center gap-4 p-4 bg-surface rounded-xl border border-outline-variant">
              <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-primary-fixed">
                <span className="material-symbols-outlined">location_on</span>
              </div>
              <div>
                <p className="font-label-sm text-on-surface-variant">Location</p>
                <p className="font-label-md text-primary">
                  Malang, East Java, Indonesia
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
