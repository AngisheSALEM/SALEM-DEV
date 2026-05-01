import { getLeads, getAppointments, getProjects } from "@/lib/actions";
import { Lead, Appointment, Project } from "@prisma/client";
import { GlassCard } from "@/components/ui/GlassCard";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { ClipboardList, Calendar, Hammer, ExternalLink } from "lucide-react";
import Link from "next/link";
import { AdminGuard } from "@/components/admin/AdminGuard";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const leads = await getLeads();
  const appointments = await getAppointments();
  const projects = await getProjects();

  return (
    <AdminGuard>
      <main className="min-h-screen bg-[#050505] text-white p-8">
        <div className="max-w-7xl mx-auto">
          <header className="flex justify-between items-center mb-12">
            <div>
              <h1 className="text-3xl font-bold">Salem Control Room</h1>
              <p className="text-white/40">Gestion des leads et des chantiers numériques.</p>
            </div>
            <Link href="/">
              <PremiumButton variant="outline">Retour au site</PremiumButton>
            </Link>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Column 1: Leads */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-4">
                <ClipboardList className="w-5 h-5 text-blue-400" />
                <h2 className="text-xl font-semibold">Leads (Simulation)</h2>
              </div>
              {leads.length === 0 ? (
                <p className="text-white/20 italic">Aucun lead pour le moment.</p>
              ) : (
                leads.map((lead: Lead) => (
                  <GlassCard key={lead.id} className="p-4 space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="font-medium">{lead.name}</span>
                      <span className="text-[10px] text-white/30">{new Date(lead.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-xs text-white/60">{lead.email}</p>
                    <p className="text-sm text-white/80">{lead.message}</p>
                  </GlassCard>
                ))
              )}
            </div>

            {/* Column 2: Appointments */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-5 h-5 text-purple-400" />
                <h2 className="text-xl font-semibold">Rendez-vous</h2>
              </div>
              {appointments.length === 0 ? (
                <p className="text-white/20 italic">Aucun RDV prévu.</p>
              ) : (
                appointments.map((apt: Appointment) => (
                  <GlassCard key={apt.id} className="p-4 space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="font-medium">{apt.name}</span>
                      <span className="text-xs px-2 py-0.5 bg-white/10 rounded-full text-white/60">{apt.status}</span>
                    </div>
                    <div className="text-xs text-blue-400 font-mono">
                      {new Date(apt.date).toLocaleString()}
                    </div>
                    <p className="text-sm text-white/80">{apt.message}</p>
                  </GlassCard>
                ))
              )}
            </div>

            {/* Column 3: Projects (L&apos;Établi) */}
            <div className="space-y-6 lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <Hammer className="w-5 h-5 text-emerald-400" />
                <h2 className="text-xl font-semibold">L&apos;Établi (Projets)</h2>
              </div>
              {projects.length === 0 ? (
                <p className="text-white/20 italic">Aucun projet actif.</p>
              ) : (
                projects.map((project: Project) => (
                  <GlassCard key={project.id} className="p-6 space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold">{project.name}</h3>
                      <Link href={`/suivi/${project.clientTrackingSlug}`} target="_blank">
                        <ExternalLink className="w-4 h-4 text-white/40 hover:text-white" />
                      </Link>
                    </div>

                    <div className="space-y-2">
                      <ProjectStage
                        label="Design"
                        estimated={project.designEstimated}
                        worked={project.designWorked}
                      />
                      <ProjectStage
                        label="Dev"
                        estimated={project.devEstimated}
                        worked={project.devWorked}
                      />
                    </div>

                    <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                      <span className="text-[10px] uppercase tracking-wider text-white/40">{project.status}</span>
                      <PremiumButton className="px-3 py-1 text-xs">Gérer</PremiumButton>
                    </div>
                  </GlassCard>
                ))
              )}
            </div>
          </div>
        </div>
      </main>
    </AdminGuard>
  );
}

function ProjectStage({ label, estimated, worked }: { label: string; estimated: number; worked: number }) {
  const ratio = estimated > 0 ? Math.min((worked / estimated) * 100, 100) : 0;
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-[10px] text-white/60">
        <span>{label}</span>
        <span>{worked}j / {estimated}j</span>
      </div>
      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-500 transition-all duration-500"
          style={{ width: `${ratio}%` }}
        />
      </div>
    </div>
  );
}
