import Link from "next/link";
import Logo from "@/app/components/Logo";

export default function PublicFooter() {
  return (
    <footer className="bg-[#064515] px-5 py-12 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <div className="mb-5">
              <Logo size="md" variant="white" />
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/80">
              The Liberia Marketing Association Project Management Unit —
              strengthening market development, improving sanitation, and
              empowering market communities across Liberia.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-white">Explore</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/80">
              <Link href="/about" className="hover:text-[#F5C328]">About LMA-PMU</Link>
              <Link href="/leadership" className="hover:text-[#F5C328]">Leadership</Link>
              <Link href="/departments" className="hover:text-[#F5C328]">Departments</Link>
              <Link href="/projects" className="hover:text-[#F5C328]">Projects</Link>
              <Link href="/programs" className="hover:text-[#F5C328]">Programs</Link>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-white">Organization</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/80">
              <Link href="/partnerships" className="hover:text-[#F5C328]">Partnerships</Link>
              <Link href="/news" className="hover:text-[#F5C328]">News & Updates</Link>
              <Link href="/contact" className="hover:text-[#F5C328]">Contact</Link>
              <Link href="/verification" className="hover:text-[#F5C328]">Staff Verification</Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-7 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright {new Date().getFullYear()} LMA-PMU. All rights reserved.</p>
          <p>
            Liberia Marketing Association — Project Management Unit
          </p>
        </div>
      </div>
    </footer>
  );
}
