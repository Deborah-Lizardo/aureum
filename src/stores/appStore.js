import { create } from 'zustand';

const useAppStore = create((set) => ({
  // --- Estado do Tema (Já existe) ---
  theme: 'dark', 
  toggleTheme: () => set((state) => ({
    theme: state.theme === 'dark' ? 'light' : 'dark'
  })),

  // --- NOVO: Estado do Gráfico ---
  mainChartType: 'line', // Valor padrão: 'line', 'bar', ou 'doughnut'
  
  // Ação para MUDAR o tipo de gráfico
  setMainChartType: (newType) => set({ mainChartType: newType }),
}));

export default useAppStore;