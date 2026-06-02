export default function About() {
  return (
    <section className="py-stack-lg bg-surface-container-low" id="about">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-stack-lg">
        <div className="grid md:grid-cols-12 gap-gutter">
          <div className="md:col-span-5">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-stack-sm">
              Philosophy &amp; Vision
            </h2>
            <div className="w-20 h-1 bg-secondary mb-stack-md"></div>
          </div>
          <div className="md:col-span-7 space-y-stack-sm">
            <p className="font-body-lg text-body-lg text-on-surface-variant italic border-l-4 border-primary-fixed-dim pl-6 py-2">
              &quot;Integrating traditional Islamic values with modern pedagogical
              research to create a balanced educational ecosystem.&quot;
            </p>
            <p className="font-body-md text-body-md text-on-surface">
              With an extensive background in Islamic Education from the University
              of Muhammadiyah Malang, my focus lies in the intersection of curriculum
              development, journal editorial excellence, and community empowerment.
              My role as an editor and educator is driven by a passion for intellectual
              rigor and social transformation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
