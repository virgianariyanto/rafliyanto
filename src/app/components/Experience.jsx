export default function Experience() {
  return (
    <section
      className="py-stack-lg max-w-container-max mx-auto px-margin-mobile md:px-stack-lg"
      id="experience"
    >
      <div className="text-center mb-stack-lg">
        <h2 className="font-headline-lg text-headline-lg text-primary">
          Professional Journey
        </h2>
        <p className="font-label-md text-secondary uppercase tracking-widest mt-2">
          Work &amp; Leadership
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-stack-lg">
        {/* Professional Column */}
        <div>
          <h3 className="font-headline-md text-headline-md text-primary-container mb-stack-sm flex items-center gap-2">
            <span className="material-symbols-outlined">work</span> Professional Work
          </h3>
          <div className="space-y-stack-md pl-4 border-l border-outline-variant">
            {/* Role 1 */}
            <div className="relative pl-6">
              <div className="absolute left-[-5px] top-2 w-2 h-2 rounded-full bg-secondary"></div>
              <span className="font-label-sm text-secondary-fixed-variant">
                2023 — Present
              </span>
              <h4 className="font-headline-md text-headline-md mt-1">Editorial Team</h4>
              <p className="font-label-md text-primary font-bold">
                KABILAH: Journal of Social Community
              </p>
              <p className="font-body-md text-on-surface-variant mt-2">
                Managing scholarly submissions, coordinating peer reviews, and
                ensuring the highest standards of academic publishing in the social
                community sector.
              </p>
            </div>
            {/* Role 2 */}
            <div className="relative pl-6">
              <div className="absolute left-[-5px] top-2 w-2 h-2 rounded-full bg-secondary"></div>
              <span className="font-label-sm text-secondary-fixed-variant">
                2022 — 2023
              </span>
              <h4 className="font-headline-md text-headline-md mt-1">Guru PAI</h4>
              <p className="font-label-md text-primary font-bold">
                Lembaga Pendidikan Al-Azhar
              </p>
              <p className="font-body-md text-on-surface-variant mt-2">
                Designing and delivering comprehensive Islamic Education curricula
                for diverse student bodies, focusing on ethical development and
                scriptural understanding.
              </p>
            </div>
          </div>
        </div>

        {/* Organizational Column */}
        <div>
          <h3 className="font-headline-md text-headline-md text-primary-container mb-stack-sm flex items-center gap-2">
            <span className="material-symbols-outlined">groups</span> Leadership Roles
          </h3>
          <div className="space-y-stack-md pl-4 border-l border-outline-variant">
            {/* Role 1 */}
            <div className="relative pl-6">
              <div className="absolute left-[-5px] top-2 w-2 h-2 rounded-full bg-secondary"></div>
              <span className="font-label-sm text-secondary-fixed-variant">
                2021 — 2024
              </span>
              <h4 className="font-headline-md text-headline-md mt-1">
                Founder &amp; Director
              </h4>
              <p className="font-label-md text-primary font-bold">
                Insan Madani Library
              </p>
              <p className="font-body-md text-on-surface-variant mt-2">
                Established a community literacy hub focused on bridging the gap in
                educational resources for local youth and fostering a culture of
                reading.
              </p>
            </div>
            {/* Role 2 */}
            <div className="relative pl-6">
              <div className="absolute left-[-5px] top-2 w-2 h-2 rounded-full bg-secondary"></div>
              <span className="font-label-sm text-secondary-fixed-variant">
                2018 — 2020
              </span>
              <h4 className="font-headline-md text-headline-md mt-1">
                Regional Chairman
              </h4>
              <p className="font-label-md text-primary font-bold">
                Ikatan Pelajar Muhammadiyah (IPM)
              </p>
              <p className="font-body-md text-on-surface-variant mt-2">
                Led regional student initiatives, organized large-scale conferences,
                and advocated for student rights and educational reforms.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
