import Link from "next/link";
import { GlassCard } from "../ui/GlassCard";

export function Navbar() {
  return (
    <nav className="fixed top-6 left-0 right-0 z-50 px-6">
      <GlassCard className="max-w-5xl mx-auto px-8 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight text-white">
          Salem<span className="text-white/60">.dev</span>
        </Link>
        <div className="flex items-center gap-8">
          <Link href="/#services" className="text-sm font-medium text-white/70 hover:text-white transition-colors">
            Services
          </Link>
          <Link href="/#simulator" className="text-sm font-medium text-white/70 hover:text-white transition-colors">
            Simulateur
          </Link>
          <Link href="/#contact" className="text-sm font-medium text-white/70 hover:text-white transition-colors">
            Contact
          </Link>
        </div>
      </GlassCard>
    </nav>
  );
}
