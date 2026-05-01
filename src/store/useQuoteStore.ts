import { create } from "zustand";

export type ProjectType = "VITRINE" | "EVENT" | "WEBAPP";

interface QuoteState {
  projectType: ProjectType | null;
  stages: {
    design: boolean;
    dev: boolean;
    seo: boolean;
    perf: boolean;
    security: boolean;
    delivery: boolean;
    support: boolean;
  };
  tjm: number;
  setProjectType: (type: ProjectType) => void;
  toggleStage: (stage: keyof QuoteState["stages"]) => void;
  reset: () => void;
  calculateTotal: () => number;
}

const STAGE_DAYS = {
  VITRINE: { design: 2, dev: 3, seo: 1, perf: 1, security: 1, delivery: 1, support: 1 },
  EVENT: { design: 3, dev: 5, seo: 1, perf: 2, security: 1, delivery: 1, support: 2 },
  WEBAPP: { design: 5, dev: 10, seo: 2, perf: 3, security: 3, delivery: 2, support: 5 },
};

export const useQuoteStore = create<QuoteState>((set, get) => ({
  projectType: null,
  stages: {
    design: true,
    dev: true,
    seo: false,
    perf: false,
    security: false,
    delivery: true,
    support: false,
  },
  tjm: 500, // Default TJM in euros/dollars
  setProjectType: (type) => set({ projectType: type }),
  toggleStage: (stage) =>
    set((state) => ({
      stages: { ...state.stages, [stage]: !state.stages[stage] },
    })),
  reset: () => set({ projectType: null, stages: { design: true, dev: true, seo: false, perf: false, security: false, delivery: true, support: false } }),
  calculateTotal: () => {
    const { projectType, stages, tjm } = get();
    if (!projectType) return 0;

    const daysMap = STAGE_DAYS[projectType];
    let totalDays = 0;

    (Object.keys(stages) as Array<keyof typeof stages>).forEach((stage) => {
      if (stages[stage]) {
        totalDays += daysMap[stage];
      }
    });

    return totalDays * tjm;
  },
}));
