import { create } from "zustand";
import { persist } from "zustand/middleware";

const courseCatalog = [
  {
    id: 1,
    title: "React desde cero",
    category: "Frontend",
    price: 18000,
    level: "Inicial",
    seats: 80,
    description: "Aprende componentes, props, estado y eventos con proyectos guiados.",
  },
  {
    id: 2,
    title: "Node.js practico",
    category: "Backend",
    price: 22000,
    level: "Intermedio",
    seats: 60,
    description: "Crea APIs simples y conecta tu frontend con servicios reales.",
  },
  {
    id: 3,
    title: "MongoDB para proyectos web",
    category: "Base de datos",
    price: 20000,
    level: "Intermedio",
    seats: 45,
    description: "Modela y consulta datos para aplicaciones de uso cotidiano.",
  },
  {
    id: 4,
    title: "Diseno web con Bootstrap",
    category: "UI",
    price: 15000,
    level: "Inicial",
    seats: 90,
    description: "Arma interfaces responsive y consistentes con componentes listos.",
  },
  {
    id: 5,
    title: "Testing de interfaces con React",
    category: "Frontend",
    price: 19500,
    level: "Avanzado",
    seats: 35,
    description: "Valida flujos criticos con Vitest y buenas practicas de testing.",
  },
  {
    id: 6,
    title: "SQL para productos digitales",
    category: "Base de datos",
    price: 21000,
    level: "Inicial",
    seats: 50,
    description: "Consulta, agrupa y analiza informacion para dashboards y reportes.",
  },
];

export const useInscriptionsStore = create(
  persist(
    (set, get) => ({
      courses: courseCatalog,
      inscriptions: [],
      addInscription: (courseId) => {
        const { courses, inscriptions } = get();
        const course = courses.find((item) => item.id === courseId);

        if (!course || inscriptions.some((item) => item.id === courseId)) {
          return;
        }

        set({ inscriptions: [...inscriptions, course] });
      },
      removeInscription: (courseId) =>
        set((state) => ({
          inscriptions: state.inscriptions.filter((item) => item.id !== courseId),
        })),
      clearInscriptions: () => set({ inscriptions: [] }),
    }),
    {
      name: "academia-react-inscriptions",
      partialize: (state) => ({ inscriptions: state.inscriptions }),
    },
  ),
);
