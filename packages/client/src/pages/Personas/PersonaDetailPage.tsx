import { useParams, Link } from 'react-router-dom';
import { usePersona } from '../../hooks/usePersonas';
import { Button } from '../../components/ui/Button';

export function PersonaDetailPage() {
  const { id } = useParams();
  const { data: persona, isLoading } = usePersona(id ?? '');

  if (isLoading) return <div className="text-center py-8 text-slate-500">Cargando...</div>;
  if (!persona) return <div className="text-center py-8 text-slate-500">Persona no encontrada</div>;

  const activeProps = persona.propiedades?.filter(p => p.estado === 'AC') ?? [];
  const historicalProps = persona.propiedades?.filter(p => p.estado === 'HI') ?? [];

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          {persona.nombres} {persona.apellidoPaterno} {persona.apellidoMaterno}
        </h1>
        <div className="flex gap-2">
          <Link to={`/propietarios/${id}/editar`}>
            <Button variant="secondary">Editar</Button>
          </Link>
          <Link to="/propietarios">
            <Button variant="ghost">Volver</Button>
          </Link>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: 'Doc. Identidad', value: `${persona.nroDocumento} ${persona.expedido}` },
            { label: 'Estado Civil', value: persona.estadoCivil },
            { label: 'Fecha de Nacimiento', value: new Date(persona.fechaNacimiento).toLocaleDateString('es-BO') },
            { label: 'Email', value: persona.email ?? '—' },
            { label: 'Teléfono', value: persona.telefono ?? '—' },
            { label: 'Dirección', value: persona.direccion ?? '—' },
            { label: 'Coordenadas', value: persona.latitud ? `${persona.latitud}, ${persona.longitud}` : '—' },
          ].map((item) => (
            <div key={item.label}>
              <dt className="text-xs font-medium text-slate-500 uppercase">{item.label}</dt>
              <dd className="mt-1 text-sm">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <section>
        <h2 className="text-lg font-semibold mb-3">Terrenos Activos ({activeProps.length})</h2>
        {activeProps.length === 0 ? (
          <p className="text-sm text-slate-500">No tiene terrenos activos</p>
        ) : (
          <div className="space-y-2">
            {activeProps.map((prop) => (
              <Link
                key={prop.id}
                to={`/terrenos/${prop.terrenoId}`}
                className="block bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-4 hover:border-primary-500 transition-colors"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">{prop.terreno?.nroInmueble}</p>
                    <p className="text-sm text-slate-500">
                      {prop.terreno?.distrito} - Lote {prop.terreno?.nroLote}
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
          <h2 className="text-lg font-semibold mb-3">Terrenos Históricos ({historicalProps.length})</h2>
          <div className="space-y-2">
            {historicalProps.map((prop) => (
              <div key={prop.id} className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-4 opacity-70">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">{prop.terreno?.nroInmueble}</p>
                    <p className="text-sm text-slate-500">
                      {prop.terreno?.distrito} - Lote {prop.terreno?.nroLote}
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
