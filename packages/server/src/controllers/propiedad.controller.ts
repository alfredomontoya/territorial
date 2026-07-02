import type { Request, Response, NextFunction } from 'express';
import { prisma } from '../lib/prisma.js';
import { AppError } from '../middleware/errorHandler.js';

export async function list(req: Request, res: Response, next: NextFunction) {
  try {
    const { terrenoId, personaId } = req.query;

    const where: Record<string, unknown> = { activo: true };

    if (terrenoId) where.terrenoId = terrenoId;
    if (personaId) where.personaId = personaId;

    const data = await prisma.propiedad.findMany({
      where,
      include: {
        persona: {
          select: {
            id: true,
            nombres: true,
            apellidoPaterno: true,
            apellidoMaterno: true,
            nroDocumento: true,
            expedido: true,
          },
        },
        terreno: {
          select: {
            id: true,
            nroInmueble: true,
            distrito: true,
            nroLote: true,
          },
        },
      },
      orderBy: { fechaInicio: 'desc' },
    });

    res.json(data);
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction) {
  try {
    const { terrenoId, personaId, fechaInicio } = req.body;

    const [terreno, persona] = await Promise.all([
      prisma.terreno.findUnique({ where: { id: terrenoId } }),
      prisma.persona.findUnique({ where: { id: personaId } }),
    ]);

    if (!terreno) throw new AppError(404, 'Terreno no encontrado');
    if (!persona) throw new AppError(404, 'Persona no encontrada');

    const propiedad = await prisma.propiedad.create({
      data: {
        terrenoId,
        personaId,
        fechaInicio: new Date(fechaInicio),
        estado: 'AC',
      },
      include: {
        persona: {
          select: {
            id: true,
            nombres: true,
            apellidoPaterno: true,
            apellidoMaterno: true,
            nroDocumento: true,
            expedido: true,
          },
        },
      },
    });

    res.status(201).json(propiedad);
  } catch (err) {
    next(err);
  }
}

export async function finalize(req: Request, res: Response, next: NextFunction) {
  try {
    const id = req.params.id as string;
    const { fechaFin } = req.body;

    const propiedad = await prisma.propiedad.findUnique({ where: { id } });
    if (!propiedad) {
      throw new AppError(404, 'Propiedad no encontrada');
    }

    if (propiedad.estado === 'HI') {
      throw new AppError(400, 'La propiedad ya es histórica');
    }

    const updated = await prisma.propiedad.update({
      where: { id },
      data: {
        estado: 'HI',
        fechaFin: new Date(fechaFin ?? new Date()),
      },
    });

    res.json(updated);
  } catch (err) {
    next(err);
  }
}
