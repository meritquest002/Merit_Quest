import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="mx-auto mt-10 max-w-7xl px-4 pb-8 sm:px-6">
      <div className="glass rounded-2xl p-6 sm:p-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="min-w-0">
            <Link to="/" className="flex items-center gap-2" aria-label="Merit Quest home">
              <img src="/logo.png" alt="Merit Quest" className="h-10 w-auto" />
            </Link>
            <p className="mt-3 text-sm text-muted-foreground">
              Merit Quest is an educational and examination-preparation platform helping students
              practise MCQs, take live exams, review mistakes, and prepare confidently.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Explore</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link to="/about" className="text-muted-foreground hover:text-foreground focus-visible:text-foreground outline-none">About Us</Link></li>
              <li><Link to="/contact" className="text-muted-foreground hover:text-foreground focus-visible:text-foreground outline-none">Contact Us</Link></li>
              <li><Link to="/privacy-policy" className="text-muted-foreground hover:text-foreground focus-visible:text-foreground outline-none">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Contact</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="mailto:meritquest002@gmail.com"
                  className="text-muted-foreground hover:text-foreground focus-visible:text-foreground outline-none break-all"
                >
                  meritquest002@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-4 text-center text-xs text-muted-foreground">
          © 2026 Merit Quest. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
