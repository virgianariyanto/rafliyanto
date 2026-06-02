export default function Education() {
  return (
    <section
      className="py-stack-lg bg-primary-container text-on-primary"
      id="education"
    >
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-stack-lg">
        <div className="flex flex-col md:flex-row justify-between items-end mb-stack-lg gap-4">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-primary-fixed">
              Academic Credentials
            </h2>
            <p className="font-body-md text-on-primary-container">
              University of Muhammadiyah Malang (UMM)
            </p>
          </div>
          <span className="material-symbols-outlined text-primary-fixed scale-150">
            school
          </span>
        </div>
        <div className="grid md:grid-cols-2 gap-gutter">
          {/* Master's */}
          <div className="p-8 border border-on-primary-container rounded-xl hover:bg-primary-fixed/5 transition-colors group">
            <span className="font-label-sm text-primary-fixed-dim uppercase tracking-widest">
              Master of Education (M.Pd.)
            </span>
            <h3 className="font-headline-md text-headline-md mt-2 text-white">
              Magister Pendidikan Agama Islam
            </h3>
            <div className="flex items-center gap-4 mt-4">
              <div className="bg-primary px-3 py-1 rounded border border-primary-fixed-dim">
                <span className="font-label-md text-primary-fixed">GPA 3.95</span>
              </div>
              <span className="font-label-sm italic text-primary-fixed-dim">
                Graduated with Honors
              </span>
            </div>
          </div>
          {/* Bachelor's */}
          <div className="p-8 border border-on-primary-container rounded-xl hover:bg-primary-fixed/5 transition-colors group">
            <span className="font-label-sm text-primary-fixed-dim uppercase tracking-widest">
              Bachelor of Education (S.Pd.)
            </span>
            <h3 className="font-headline-md text-headline-md mt-2 text-white">
              Pendidikan Agama Islam
            </h3>
            <div className="flex items-center gap-4 mt-4">
              <div className="bg-primary px-3 py-1 rounded border border-primary-fixed-dim">
                <span className="font-label-md text-primary-fixed">GPA 3.82</span>
              </div>
              <span className="font-label-sm italic text-primary-fixed-dim">
                Cum Laude Distinction
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
