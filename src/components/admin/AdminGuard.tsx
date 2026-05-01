"use client";

import { useEffect, useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { ShieldAlert, Lock } from "lucide-react";

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    const auth = typeof window !== 'undefined' ? localStorage.getItem("salem_admin_auth") : null;
    if (auth === "true") {
      setIsAuthenticated(true);
    }
    setIsChecking(false);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "salem2024") {
      localStorage.setItem("salem_admin_auth", "true");
      setIsAuthenticated(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  if (isChecking) return null;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6">
        <GlassCard className="max-w-md w-full p-8 text-center">
          <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Lock className="w-8 h-8 text-red-500" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Espace Sécurisé</h1>
          <p className="text-white/40 mb-8 text-sm">Veuillez entrer votre code d&apos;accès pour continuer.</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mot de passe"
              className={`w-full bg-white/5 border ${error ? 'border-red-500' : 'border-white/10'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-all`}
            />
            {error && (
              <div className="flex items-center gap-2 text-red-500 text-xs justify-center">
                <ShieldAlert className="w-4 h-4" /> Code incorrect
              </div>
            )}
            <PremiumButton type="submit" className="w-full">
              Se connecter
            </PremiumButton>
          </form>
        </GlassCard>
      </div>
    );
  }

  return <>{children}</>;
}
