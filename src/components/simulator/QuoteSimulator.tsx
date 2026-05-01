"use client";

import { useQuoteStore, ProjectType } from "@/store/useQuoteStore";
import { GlassCard } from "../ui/GlassCard";
import { PremiumButton } from "../ui/PremiumButton";
import { motion, AnimatePresence } from "framer-motion";
import { Check, RotateCcw, MessageCircle, FileText } from "lucide-react";
import { PDFDownloadLink, Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const STAGES_LABELS = {
  design: "Design & UX",
  dev: "Développement",
  seo: "SEO & Visibilité",
  perf: "Performance",
  security: "Sécurité",
  delivery: "Livraison & Mise en ligne",
  support: "Accompagnement",
};

const PROJECT_LABELS = {
  VITRINE: "Site Vitrine",
  EVENT: "Site Événementiel",
  WEBAPP: "Application Web",
};

// Styles for PDF
const styles = StyleSheet.create({
  page: { padding: 30, backgroundColor: '#ffffff' },
  header: { marginBottom: 20, borderBottomWidth: 1, borderBottomColor: '#eeeeee', paddingBottom: 10 },
  title: { fontSize: 24, fontWeight: 'bold' },
  subtitle: { fontSize: 12, color: '#666666', marginTop: 5 },
  section: { marginVertical: 10 },
  label: { fontSize: 10, color: '#999999', textTransform: 'uppercase' },
  value: { fontSize: 14, marginTop: 2 },
  table: { marginTop: 20 },
  tableRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#f0f0f0', paddingVertical: 8 },
  tableCol: { flex: 1 },
  totalSection: { marginTop: 30, paddingTop: 10, borderTopWidth: 2, borderTopColor: '#000000' },
  totalValue: { fontSize: 20, fontWeight: 'bold' },
  footer: { position: 'absolute', bottom: 30, left: 30, right: 30, fontSize: 8, color: '#999999', textAlign: 'center' }
});

const QuotePDF = ({ projectType, stages, total }: { projectType: ProjectType, stages: Record<string, boolean>, total: number }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>Salem.dev</Text>
        <Text style={styles.subtitle}>Devis de prestation de services numériques</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Type de Projet</Text>
        <Text style={styles.value}>{PROJECT_LABELS[projectType]}</Text>
      </View>

      <View style={styles.table}>
        <Text style={[styles.label, { marginBottom: 5 }]}>Détails des prestations incluses</Text>
        {Object.entries(stages).map(([key, enabled]) => enabled ? (
          <View key={key} style={styles.tableRow}>
            <Text style={styles.tableCol}>{STAGES_LABELS[key as keyof typeof STAGES_LABELS]}</Text>
            <Text style={{ width: 60, textAlign: 'right' }}>Inclus</Text>
          </View>
        ) : null)}
      </View>

      <View style={styles.totalSection}>
        <Text style={styles.label}>Montant Total Estimé (HT)</Text>
        <Text style={styles.totalValue}>{total.toLocaleString()} €</Text>
        <Text style={[styles.subtitle, { color: '#3b82f6' }]}>Acompte 50% requis : {(total * 0.5).toLocaleString()} €</Text>
      </View>

      <View style={{ marginTop: 40 }}>
        <Text style={{ fontSize: 10, fontWeight: 'bold' }}>Clauses Particulières :</Text>
        <Text style={{ fontSize: 9, marginTop: 5, color: '#444444' }}>
          - Transfert de propriété du code source après paiement intégral du solde final.
        </Text>
        <Text style={{ fontSize: 9, color: '#444444' }}>
          - Contrat régi par le droit OHADA. Juridiction : Kinshasa.
        </Text>
      </View>

      <Text style={styles.footer}>© 2024 Salem.dev - Kinshasa / International - Document généré le {new Date().toLocaleDateString()}</Text>
    </Page>
  </Document>
);

export function QuoteSimulator() {
  const { projectType, setProjectType, stages, toggleStage, calculateTotal, reset } = useQuoteStore();

  const total = calculateTotal();
  const deposit = total * 0.5;

  const getWhatsAppLink = () => {
    const activeStages = (Object.keys(stages) as Array<keyof typeof stages>)
      .filter((s) => stages[s])
      .map((s) => STAGES_LABELS[s])
      .join(", ");

    const message = `Bonjour Salem ! J'ai utilisé ton simulateur pour un projet de ${PROJECT_LABELS[projectType || "VITRINE"]}.
Estimation : ${total.toLocaleString()} €
Options choisies : ${activeStages}.
J'aimerais en discuter avec toi !`;

    return `https://wa.me/243800000000?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="simulator" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Simulateur de Devis Interactif</h2>
          <p className="text-white/60">Configurez votre solution sur mesure et obtenez une estimation instantanée.</p>
        </div>

        <GlassCard className="p-8">
          <AnimatePresence mode="wait">
            {!projectType ? (
              <motion.div
                key="step1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <h3 className="text-xl font-semibold text-white">1. Choisissez votre type de projet</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { id: "VITRINE", label: "Site Vitrine", desc: "Présence & Image" },
                    { id: "EVENT", label: "Site Événementiel", desc: "Impact & Engagement" },
                    { id: "WEBAPP", label: "Application Web", desc: "Outil & Performance" },
                  ].map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setProjectType(type.id as ProjectType)}
                      className="p-6 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all text-left group"
                    >
                      <div className="text-white font-bold mb-1 group-hover:text-blue-400 transition-colors">
                        {type.label}
                      </div>
                      <div className="text-white/40 text-sm">{type.desc}</div>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="step2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-white">2. Personnalisez les étapes clés</h3>
                  <button onClick={reset} className="text-white/40 hover:text-white flex items-center gap-2 text-sm transition-colors">
                    <RotateCcw className="w-4 h-4" /> Changer de projet
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {(Object.keys(stages) as Array<keyof typeof stages>).map((stage) => (
                    <button
                      key={stage}
                      onClick={() => toggleStage(stage)}
                      className={`p-4 rounded-xl border transition-all text-left flex items-center justify-between group ${
                        stages[stage]
                          ? "bg-white/20 border-white/40 text-white"
                          : "bg-white/5 border-white/10 text-white/40 hover:border-white/20"
                      }`}
                    >
                      <span className="text-sm font-medium">{STAGES_LABELS[stage]}</span>
                      {stages[stage] ? (
                        <Check className="w-4 h-4 text-blue-400" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-white/10 group-hover:border-white/30" />
                      )}
                    </button>
                  ))}
                </div>

                <div className="pt-8 border-t border-white/10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
                    <div>
                      <div className="text-white/40 text-sm mb-1 uppercase tracking-wider font-semibold">Estimation Totale</div>
                      <div className="text-5xl font-bold text-white tracking-tighter mb-2">
                        {total.toLocaleString()} <span className="text-xl font-normal opacity-50">€ HT</span>
                      </div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium">
                        Acompte de 50% requis : {deposit.toLocaleString()} €
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      <a
                        href={getWhatsAppLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full"
                      >
                        <PremiumButton className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white border-none">
                          <MessageCircle className="w-5 h-5" /> Discuter sur WhatsApp
                        </PremiumButton>
                      </a>

                      <PDFDownloadLink
                        document={<QuotePDF projectType={projectType} stages={stages} total={total} />}
                        fileName={`Devis_SalemDev_${projectType}.pdf`}
                        className="w-full"
                      >
                        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                        {({ loading }: any) => (
                          <PremiumButton variant="secondary" className="w-full flex items-center justify-center gap-2" disabled={loading}>
                            <FileText className="w-5 h-5" />
                            {loading ? "Génération..." : "Télécharger le Devis PDF"}
                          </PremiumButton>
                        )}
                      </PDFDownloadLink>
                    </div>
                  </div>

                  <p className="mt-6 text-[10px] text-white/30 leading-relaxed italic">
                    * Cette simulation est à titre indicatif. Le transfert de propriété intellectuelle du code source
                    s&apos;effectue uniquement après encaissement du solde final. Droit applicable : OHADA.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </GlassCard>
      </div>
    </section>
  );
}
