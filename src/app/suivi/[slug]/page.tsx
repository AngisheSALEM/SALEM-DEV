import { getProjectBySlug } from "@/lib/actions";
import { GlassCard } from "@/components/ui/GlassCard";
import { Navbar } from "@/components/layout/Navbar";
import { notFound } from "next/navigation";
import { CheckCircle2, Circle } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ProjectTrackingPage({ params }: { params: { slug: string } }) {
  const project = await getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  const stages = [
    { label: "Design & UX", estimated: project.designEstimated, worked: project.designWorked },
    { label: "Développement", estimated: project.devEstimated, worked: project.devWorked },
    { label: "SEO & Visibilité", estimated: project.seoEstimated, worked: project.seoWorked },
    { label: "Performance", estimated: project.perfEstimated, worked: project.perfWorked },
    { label: "Sécurité", estimated: project.securityEstimated, worked: project.securityWorked },
    { label: "Livraison", estimated: project.deliveryEstimated, worked: project.deliveryWorked },
    { label: "Accompagnement", estimated: project.supportEstimated, worked: project.supportWorked },
  ];

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Navbar />

      <div className="pt-40 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <header className="mb-12">
            <h1 className="text-4xl font-bold mb-2">{project.name}</h1>
            <p className="text-white/40">Suivi de l&apos;avancement en temps réel.</p>
          </header>

          <div className="space-y-4">
            {stages.map((stage, index) => {
              const isCompleted = stage.worked >= stage.estimated && stage.estimated > 0;
              const isInProgress = stage.worked > 0 && !isCompleted;

              return (
                <GlassCard key={index} className="p-6">
                  <div className="flex items-center gap-4">
                    {isCompleted ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                    ) : (
                      <Circle className={`w-6 h-6 ${isInProgress ? "text-blue-400" : "text-white/10"}`} />
                    )}

                    <div className="flex-grow">
                      <div className="flex justify-between items-center mb-1">
                        <span className={`font-medium ${isCompleted ? "text-white" : "text-white/60"}`}>
                          {stage.label}
                        </span>
                        <span className="text-xs text-white/40">
                          {stage.worked}j / {stage.estimated}j
                        </span>
                      </div>

                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-1000 ${isCompleted ? "bg-emerald-400" : "bg-blue-500"}`}
                          style={{ width: `${stage.estimated > 0 ? (stage.worked / stage.estimated) * 100 : 0}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>

          <footer className="mt-12 p-8 border border-white/5 bg-white/5 rounded-2xl text-center">
            <p className="text-white/60 text-sm">
              Une question ? Contactez-moi directement sur WhatsApp pour une réponse rapide.
            </p>
          </footer>
        </div>
      </div>
    </main>
  );
}
