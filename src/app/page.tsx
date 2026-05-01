"use client";

import { Navbar } from "@/components/layout/Navbar";
import { QuoteSimulator } from "@/components/simulator/QuoteSimulator";
import { GlassCard } from "@/components/ui/GlassCard";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { ArrowRight, Code, Layout, Sparkles, ShieldCheck, Zap, Globe } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-48 pb-24 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full -z-10" />
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm mb-8"
          >
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span>Développement & Design Premium • Kinshasa / Global</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-bold tracking-tight mb-8"
          >
            Donnez vie à vos <br />
            <span className="bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent">ambitions digitales.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/60 max-w-2xl mx-auto mb-12"
          >
            Architecte logiciel créant des expériences web d&apos;exception.
            Design minimaliste, performance maximale et sécurité garantie.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col md:flex-row items-center justify-center gap-4"
          >
            <PremiumButton onClick={() => document.getElementById("simulator")?.scrollIntoView({ behavior: "smooth" })}>
              Lancer un projet
            </PremiumButton>
            <PremiumButton variant="secondary">Mon Portfolio</PremiumButton>
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
      <section id="services" className="py-32 px-6 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">Ingénierie de Valeur</h2>
            <p className="text-white/60 max-w-xl mx-auto">Chaque projet est unique. Choisissez l&apos;architecture qui correspond à votre ambition.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <GlassCard className="p-10 flex flex-col group hover:border-blue-500/50 transition-all duration-500">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Layout className="w-7 h-7 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Site Vitrine</h3>
              <p className="text-white/50 text-sm mb-8 leading-relaxed flex-grow">
                L&apos;excellence visuelle pour votre image de marque. Focus sur le **SEO local & international** et un design qui convertit.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-xs text-white/70"><Zap className="w-3 h-3 text-blue-400" /> Performance Core Web Vitals</li>
                <li className="flex items-center gap-2 text-xs text-white/70"><Globe className="w-3 h-3 text-blue-400" /> Responsive Design</li>
              </ul>
              <div className="text-lg font-bold text-white pt-6 border-t border-white/5">Dès 1 500 €</div>
            </GlassCard>

            <GlassCard className="p-10 flex flex-col group hover:border-purple-500/50 transition-all duration-500 border-white/20">
              <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Sparkles className="w-7 h-7 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Site Événementiel</h3>
              <p className="text-white/50 text-sm mb-8 leading-relaxed flex-grow">
                Capturez l&apos;attention instantanément. Expériences immersives avec **animations complexes (GSAP/Framer)**.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-xs text-white/70"><Zap className="w-3 h-3 text-purple-400" /> Micro-interactions fluides</li>
                <li className="flex items-center gap-2 text-xs text-white/70"><Globe className="w-3 h-3 text-purple-400" /> Impact visuel premium</li>
              </ul>
              <div className="text-lg font-bold text-white pt-6 border-t border-white/5">Dès 3 000 €</div>
            </GlassCard>

            <GlassCard className="p-10 flex flex-col group hover:border-emerald-500/50 transition-all duration-500">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Code className="w-7 h-7 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Application Web</h3>
              <p className="text-white/50 text-sm mb-8 leading-relaxed flex-grow">
                Automatisez vos processus. Logiciel métier sur mesure avec **gestion de données interactives** et sécurité bancaire.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-xs text-white/70"><ShieldCheck className="w-3 h-3 text-emerald-400" /> Sécurité maximale</li>
                <li className="flex items-center gap-2 text-xs text-white/70"><Zap className="w-3 h-3 text-emerald-400" /> Scalabilité garantie</li>
              </ul>
              <div className="text-lg font-bold text-white pt-6 border-t border-white/5">Dès 7 000 €</div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Simulator Section */}
      <QuoteSimulator />

      {/* Footer / CTA */}
      <footer className="py-24 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-20">
            <div>
              <h2 className="text-4xl font-bold mb-4">Prêt à transformer votre business ?</h2>
              <p className="text-white/60">Discutons de votre stratégie digitale dès aujourd&apos;hui.</p>
            </div>
            <Link
              href="https://wa.me/243800000000"
              className="group flex items-center gap-4 bg-white text-black px-10 py-5 rounded-full font-bold hover:bg-white/90 transition-all shadow-lg shadow-white/5"
            >
              Contact Direct WhatsApp <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12 border-t border-white/5 text-white/40 text-xs">
            <div className="space-y-4">
              <div className="text-white font-bold text-sm mb-2">Mentions Juridiques</div>
              <p>Conformité : Les contrats de prestation sont régis par le droit OHADA.</p>
              <p>Juridiction : Tout litige sera soumis aux tribunaux compétents de Kinshasa, RDC.</p>
              <p>Propriété : Le code source reste la propriété exclusive de Salem.dev jusqu&apos;au paiement intégral de la facture.</p>
            </div>
            <div className="flex flex-col items-end gap-6">
              <div className="flex gap-8">
                <Link href="/salem-control-room" className="hover:text-white transition-colors">Espace Admin</Link>
                <Link href="#" className="hover:text-white transition-colors">CGV Complètes</Link>
              </div>
              <p>© 2024 Salem.dev • Kinshasa / International • Tous droits réservés.</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
