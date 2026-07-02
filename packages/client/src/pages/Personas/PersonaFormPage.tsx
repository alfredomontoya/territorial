import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { usePersona, useCreatePersona, useUpdatePersona } from '../../hooks/usePersonas';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

const estadosCiviles = ['SOLTERO', 'CASADO', 'DIVORCIADO', 'VIUDO', 'CONVIVIENTE'] as const;
const expedidos = ['SANTA_CRUZ', 'LA_PAZ', 'COCHABAMBA', 'CHUQUISACA', 'ORURO', 'POTOSI', 'TARIJA', 'BENI', 'PANDO', 'EXTRANJERO'] as const;

const personaSchema = z.object({
  nroDocumento: z.string().min(1, 'Requerido'),
  expedido: z.string().min(1, 'Requerido'),
  nombres: z.string().min(1, 'Requerido'),
  apellidoPaterno: z.string().min(1, 'Requerido'),
  apellidoMaterno: z.string().min(1, 'Requerido'),
  email: z.string().email('Email inválido').optional().or(z.literal('')),
  telefono: z.string().optional().or(z.literal('')),
  estadoCivil: z.string().min(1, 'Requerido'),
  fechaNacimiento: z.string().min(1, 'Requerido'),
  direccion: z.string().optional().or(z.literal('')),
  latitud: z.coerce.number().optional(),
  longitud: z.coerce.number().optional(),
});

type PersonaFormValues = z.infer<typeof personaSchema>;

export function PersonaFormPage() {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();

  const { data: persona } = usePersona(id ?? '');
  const createMutation = useCreatePersona();
  const updateMutation = useUpdatePersona(id ?? '');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PersonaFormValues>({
    resolver: zodResolver(personaSchema),
  });

  useEffect(() => {
    if (persona) {
      reset({
        nroDocumento: persona.nroDocumento,
        expedido: persona.expedido,
        nombres: persona.nombres,
        apellidoPaterno: persona.apellidoPaterno,
        apellidoMaterno: persona.apellidoMaterno,
        email: persona.email ?? '',
        telefono: persona.telefono ?? '',
        estadoCivil: persona.estadoCivil,
        fechaNacimiento: persona.fechaNacimiento.split('T')[0],
        direccion: persona.direccion ?? '',
        latitud: persona.latitud ?? undefined,
        longitud: persona.longitud ?? undefined,
      });
    }
  }, [persona, reset]);

  async function onSubmit(data: PersonaFormValues) {
    const formData = {
      ...data,
      email: data.email || undefined,
      telefono: data.telefono || undefined,
      direccion: data.direccion || undefined,
      latitud: data.latitud || undefined,
      longitud: data.longitud || undefined,
    };

    try {
      if (isEdit) {
        await updateMutation.mutateAsync(formData);
      } else {
        await createMutation.mutateAsync(formData as any);
      }
      navigate('/propietarios');
    } catch {
      // error handled by react-query
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">{isEdit ? 'Editar Propietario' : 'Nuevo Propietario'}</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Nombres" error={errors.nombres?.message} {...register('nombres')} />
          <Input label="Apellido Paterno" error={errors.apellidoPaterno?.message} {...register('apellidoPaterno')} />
          <Input label="Apellido Materno" error={errors.apellidoMaterno?.message} {...register('apellidoMaterno')} />
          <Input label="Email" type="email" error={errors.email?.message} {...register('email')} />
          <Input label="Teléfono" error={errors.telefono?.message} {...register('telefono')} />
          <Input label="Fecha de Nacimiento" type="date" error={errors.fechaNacimiento?.message} {...register('fechaNacimiento')} />
          <Input label="Dirección" error={errors.direccion?.message} {...register('direccion')} />
          <Input label="Latitud" type="number" step="any" error={errors.latitud?.message} {...register('latitud')} />
          <Input label="Longitud" type="number" step="any" error={errors.longitud?.message} {...register('longitud')} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Nro. Documento</label>
            <input
              {...register('nroDocumento')}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            {errors.nroDocumento && <p className="text-xs text-red-500">{errors.nroDocumento.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Expedido</label>
            <select
              {...register('expedido')}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">Seleccionar...</option>
              {expedidos.map((e) => <option key={e} value={e}>{e}</option>)}
            </select>
            {errors.expedido && <p className="text-xs text-red-500">{errors.expedido.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Estado Civil</label>
            <select
              {...register('estadoCivil')}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">Seleccionar...</option>
              {estadosCiviles.map((e) => <option key={e} value={e}>{e}</option>)}
            </select>
            {errors.estadoCivil && <p className="text-xs text-red-500">{errors.estadoCivil.message}</p>}
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="secondary" onClick={() => navigate('/propietarios')}>Cancelar</Button>
          <Button type="submit" loading={isSubmitting}>
            {isEdit ? 'Guardar Cambios' : 'Crear Propietario'}
          </Button>
        </div>
      </form>
    </div>
  );
}
