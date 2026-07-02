import { usePersonas } from '../hooks/usePersonas';
import { useTerrenos } from '../hooks/useTerrenos';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import type { Persona } from '../types/persona';
import type { Terreno } from '../types/terreno';

export function Dashboard() {
  const { data: personasData } = usePersonas({ limit: 5 });
  const { data: terrenosData } = useTerrenos({ limit: 5 });

  const totalPersonas = personasData?.total ?? 0;
  const totalTerrenos = terrenosData?.total ?? 0;
  const personas = personasData?.data ?? [];
  const terrenos = terrenosData?.data ?? [];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
          <p className="text-sm text-slate-500">Total Propietarios</p>
          <p className="text-3xl font-bold mt-1">{totalPersonas}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
          <p className="text-sm text-slate-500">Total Terrenos</p>
          <p className="text-3xl font-bold mt-1">{totalTerrenos}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
          <p className="text-sm text-slate-500">Terrenos con coordenadas</p>
          <p className="text-3xl font-bold mt-1">{terrenos.filter(t => t.latitud).length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Últimos Propietarios</h2>
            <Link to="/propietarios"><Button size="sm" variant="ghost">Ver todos</Button></Link>
          </div>
          <div className="space-y-3">
            {personas.map(p => (
              <Link key={p.id} to={`/propietarios/${p.id}`}
                className="block text-sm hover:text-primary-600 transition-colors">
                {p.nombres} {p.apellidoPaterno}
                <span className="text-slate-400 ml-2">({p.nroDocumento})</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Últimos Terrenos</h2>
            <Link to="/terrenos"><Button size="sm" variant="ghost">Ver todos</Button></Link>
          </div>
          <div className="space-y-3">
            {terrenos.map(t => (
              <Link key={t.id} to={`/terrenos/${t.id}`}
                className="block text-sm hover:text-primary-600 transition-colors">
                {t.nroInmueble}
                <span className="text-slate-400 ml-2">({t.distrito})</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
