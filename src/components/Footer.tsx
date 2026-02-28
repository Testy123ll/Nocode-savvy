import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="py-12 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-xl">bolt</span>
          <span className="font-bold inline-block">
            <Link href="/">No Code Savvy</Link>
          </span>
        </div>
        <div className="flex gap-8 text-sm font-medium text-slate-500">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <Link href="/#services" className="hover:text-primary transition-colors">Services</Link>
          <Link href="/portfolio" className="hover:text-primary transition-colors">Portfolio</Link>
          <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="https://www.linkedin.com/in/nocodesavvy" target="_blank" aria-label="LinkedIn" className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-all">
            <span className="material-symbols-outlined text-lg">public</span>
          </Link>
          <Link href="https://twitter.com/nocodesavvy" target="_blank" aria-label="Twitter" className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-all">
            <span className="material-symbols-outlined text-lg">alternate_email</span>
          </Link>
          <Link href="https://instagram.com/nocodesavvy" target="_blank" aria-label="Instagram" className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-all">
            <span className="material-symbols-outlined text-lg">photo_camera</span>
          </Link>
        </div>
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} No Code Savvy. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
