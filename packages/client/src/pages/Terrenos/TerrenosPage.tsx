import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTerrenos, useDeleteTerreno, useActivateTerreno } from '../../hooks/useTerrenos';
import { Button } from '../../components/ui/Button';

export function TerrenosPage() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const navigate = useNavigate();

  const { data, isLoading } = useTerrenos({ search, page, limit: 20 });
  const deleteMutation = useDeleteTerreno();
  const activateMutation = useActivateTerreno();

  const terrenos = data?.data ?? [];
  const total = data?.total ?? 0;
  const totalPages = Math.ceil(total / 20);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Terrenos</h1>
        <Link to="/terrenos/nuevo">
          <Button>Nuevo Terreno</Button>
        </Link>
      </div>

      <div className="relative">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="Buscar por inmueble, catastral o distrito..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>

      {isLoading ? (
        <div className="text-center py-8 text-slate-500">Cargando...</div>
      ) : terrenos.length === 0 ? (
        <div className="text-center py-8 text-slate-500">No se encontraron terrenos</div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {terrenos.map((t) => {
              const propietarios = t.propiedades?.filter(p => p.estado === 'AC') ?? [];
              return (
                <div
                  key={t.id}
                  className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-5 hover:border-primary-500 transition-colors cursor-pointer"
                  onClick={() => navigate(`/terrenos/${t.id}`)}
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-semibold text-lg">{t.nroInmueble}</h3>
                    <span className="text-xs text-slate-400">
                      {t.distrito}
                    </span>
                  </div>

                  <div className="space-y-1 text-sm text-slate-500 mb-3">
                    {t.codCatastral && <p>Catastro: {t.codCatastral}</p>}
                    {t.uv && <p>UV: {t.uv} | MZ: {t.mz ?? '—'} | Lote: {t.nroLote}</p>}
                    {t.superficiePlano && <p>Superficie: {t.superficiePlano} m²</p>}
                  </div>

                  {propietarios.length > 0 && (
                    <div className="border-t border-slate-200 dark:border-slate-700 pt-3">
                      <p className="text-xs font-medium text-slate-500 mb-1">Propietarios:</p>
                      {propietarios.map(p => (
                        <p key={p.id} className="text-sm">
                          {p.persona?.nombres} {p.persona?.apellidoPaterno}
                          <span className="text-xs text-slate-400 ml-1">
                            ({p.persona?.nroDocumento} {p.persona?.expedido})
                          </span>
                        </p>
                      ))}
                    </div>
                  )}

                  <div className="flex justify-end gap-1 mt-3 border-t border-slate-200 dark:border-slate-700 pt-3" onClick={(e) => e.stopPropagation()}>
                    {t.activo ? (
                      <Button size="sm" variant="danger" onClick={() => deleteMutation.mutate(t.id)}>
                        Dar de baja
                      </Button>
                    ) : (
                      <Button size="sm" variant="primary" onClick={() => activateMutation.mutate(t.id)}>
                        Dar de alta
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center gap-2">
              <Button size="sm" variant="secondary" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>
                Anterior
              </Button>
              <span className="text-sm text-slate-500 self-center">
                Página {page} de {totalPages}
              </span>
              <Button size="sm" variant="secondary" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>
                Siguiente
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
