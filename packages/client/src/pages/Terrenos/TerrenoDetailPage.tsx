import { useParams, Link } from 'react-router-dom';
import { useTerreno } from '../../hooks/useTerrenos';
import { Button } from '../../components/ui/Button';

export function TerrenoDetailPage() {
  const { id } = useParams();
  const { data: terreno, isLoading } = useTerreno(id ?? '');

  if (isLoading) return <div className="text-center py-8 text-slate-500">Cargando...</div>;
  if (!terreno) return <div className="text-center py-8 text-slate-500">Terreno no encontrado</div>;

  const activeProps = terreno.propiedades?.filter(p => p.estado === 'AC') ?? [];
  const historicalProps = terreno.propiedades?.filter(p => p.estado === 'HI') ?? [];

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Terreno {terreno.nroInmueble}</h1>
        <div className="flex gap-2">
          <Link to={`/terrenos/${id}/editar`}>
            <Button variant="secondary">Editar</Button>
          </Link>
          <Link to="/terrenos">
            <Button variant="ghost">Volver</Button>
          </Link>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: 'Nro. Inmueble', value: terreno.nroInmueble },
            { label: 'Código Catastral', value: terreno.codCatastral ?? '—' },
            { label: 'Distrito', value: terreno.distrito },
            { label: 'UV', value: terreno.uv ?? '—' },
            { label: 'Manzana', value: terreno.mz ?? '—' },
            { label: 'Nro. Lote', value: terreno.nroLote },
            { label: 'Superficie Plano', value: terreno.superficiePlano ? `${terreno.superficiePlano} m²` : '—' },
            { label: 'Superficie Mensura', value: terreno.superficieMensura ? `${terreno.superficieMensura} m²` : '—' },
            { label: 'Coordenadas', value: terreno.latitud ? `${terreno.latitud}, ${terreno.longitud}` : '—' },
          ].map((item) => (
            <div key={item.label}>
              <dt className="text-xs font-medium text-slate-500 uppercase">{item.label}</dt>
              <dd className="mt-1 text-sm">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {terreno.latitud && terreno.longitud && (
        <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-4">
          <p className="text-sm text-slate-500 mb-2">Ubicación en Google Maps:</p>
          <a
            href={`https://www.google.com/maps?q=${terreno.latitud},${terreno.longitud}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-600 hover:underline text-sm"
          >
            Ver en Google Maps →
          </a>
        </div>
      )}

      <section>
        <h2 className="text-lg font-semibold mb-3">Propietarios Activos ({activeProps.length})</h2>
        {activeProps.length === 0 ? (
          <p className="text-sm text-slate-500">Sin propietarios activos</p>
        ) : (
          <div className="space-y-2">
            {activeProps.map((prop) => (
              <Link
                key={prop.id}
                to={`/propietarios/${prop.personaId}`}
                className="block bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-4 hover:border-primary-500 transition-colors"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">
                      {prop.persona?.nombres} {prop.persona?.apellidoPaterno}
                    </p>
                    <p className="text-sm text-slate-500">
                      {prop.persona?.nroDocumento} {prop.persona?.expedido}
                    </p>
                  </div>
                  <span className="text-xs text-slate-400">
                    Desde {new Date(prop.fechaInicio).toLocaleDateString('es-BO')}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {historicalProps.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold mb-3">Propietarios Anteriores ({historicalProps.length})</h2>
          <div className="space-y-2">
            {historicalProps.map((prop) => (
              <div key={prop.id} className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-4 opacity-70">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">
                      {prop.persona?.nombres} {prop.persona?.apellidoPaterno}
                    </p>
                    <p className="text-sm text-slate-500">
                      {prop.persona?.nroDocumento} {prop.persona?.expedido}
                    </p>
                  </div>
                  <span className="text-xs text-slate-400">
                    {new Date(prop.fechaInicio).toLocaleDateString('es-BO')} → {prop.fechaFin ? new Date(prop.fechaFin).toLocaleDateString('es-BO') : '?'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
