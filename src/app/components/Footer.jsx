export default function Footer() {
  return (
    <footer className="w-full py-stack-md px-margin-mobile md:px-stack-lg flex flex-col md:flex-row justify-between items-center gap-4 bg-surface-container border-t border-outline-variant mt-auto">
      <div className="font-headline-md text-headline-md text-primary">
        Muhammad Rafliyanto
      </div>
      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="flex gap-4 font-label-md">
          <a
            className="text-on-surface-variant hover:text-secondary transition-colors"
            href="#"
          >
            LinkedIn
          </a>
          <a
            className="text-on-surface-variant hover:text-secondary transition-colors"
            href="#"
          >
            Academic Profile
          </a>
          <a
            className="text-on-surface-variant hover:text-secondary transition-colors"
            href="#"
          >
            Privacy Policy
          </a>
        </div>
        <p className="font-body-md text-label-md text-on-surface-variant">
          &copy; {new Date().getFullYear()} Muhammad Rafliyanto. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
