import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTerreno, useCreateTerreno, useUpdateTerreno } from '../../hooks/useTerrenos';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

const terrenoSchema = z.object({
  nroInmueble: z.string().min(1, 'Requerido'),
  codCatastral: z.string().optional().or(z.literal('')),
  distrito: z.string().min(1, 'Requerido'),
  uv: z.string().optional().or(z.literal('')),
  mz: z.string().optional().or(z.literal('')),
  nroLote: z.string().min(1, 'Requerido'),
  superficiePlano: z.coerce.number().optional(),
  superficieMensura: z.coerce.number().optional(),
  latitud: z.coerce.number().optional(),
  longitud: z.coerce.number().optional(),
});

type TerrenoFormValues = z.infer<typeof terrenoSchema>;

export function TerrenoFormPage() {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();

  const { data: terreno } = useTerreno(id ?? '');
  const createMutation = useCreateTerreno();
  const updateMutation = useUpdateTerreno(id ?? '');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TerrenoFormValues>({
    resolver: zodResolver(terrenoSchema),
  });

  useEffect(() => {
    if (terreno) {
      reset({
        nroInmueble: terreno.nroInmueble,
        codCatastral: terreno.codCatastral ?? '',
        distrito: terreno.distrito,
        uv: terreno.uv ?? '',
        mz: terreno.mz ?? '',
        nroLote: terreno.nroLote,
        superficiePlano: terreno.superficiePlano ?? undefined,
        superficieMensura: terreno.superficieMensura ?? undefined,
        latitud: terreno.latitud ?? undefined,
        longitud: terreno.longitud ?? undefined,
      });
    }
  }, [terreno, reset]);

  async function onSubmit(data: TerrenoFormValues) {
    const formData = {
      ...data,
      codCatastral: data.codCatastral || undefined,
      uv: data.uv || undefined,
      mz: data.mz || undefined,
      superficiePlano: data.superficiePlano || undefined,
      superficieMensura: data.superficieMensura || undefined,
      latitud: data.latitud || undefined,
      longitud: data.longitud || undefined,
    };

    try {
      if (isEdit) {
        await updateMutation.mutateAsync(formData);
      } else {
        await createMutation.mutateAsync(formData as any);
      }
      navigate('/terrenos');
    } catch {
      // handled by react-query
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">{isEdit ? 'Editar Terreno' : 'Nuevo Terreno'}</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Nro. Inmueble" error={errors.nroInmueble?.message} {...register('nroInmueble')} />
          <Input label="Código Catastral" error={errors.codCatastral?.message} {...register('codCatastral')} />
          <Input label="Distrito" error={errors.distrito?.message} {...register('distrito')} />
          <Input label="UV" error={errors.uv?.message} {...register('uv')} />
          <Input label="MZ" error={errors.mz?.message} {...register('mz')} />
          <Input label="Nro. Lote" error={errors.nroLote?.message} {...register('nroLote')} />
          <Input label="Superficie Plano (m²)" type="number" step="any" error={errors.superficiePlano?.message} {...register('superficiePlano')} />
          <Input label="Superficie Mensura (m²)" type="number" step="any" error={errors.superficieMensura?.message} {...register('superficieMensura')} />
          <Input label="Latitud" type="number" step="any" error={errors.latitud?.message} {...register('latitud')} />
          <Input label="Longitud" type="number" step="any" error={errors.longitud?.message} {...register('longitud')} />
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="secondary" onClick={() => navigate('/terrenos')}>Cancelar</Button>
          <Button type="submit" loading={isSubmitting}>
            {isEdit ? 'Guardar Cambios' : 'Crear Terreno'}
          </Button>
        </div>
      </form>
    </div>
  );
}
