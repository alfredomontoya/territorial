import type { Request, Response, NextFunction } from 'express';
import { prisma } from '../lib/prisma.js';
import { AppError } from '../middleware/errorHandler.js';

export async function list(req: Request, res: Response, next: NextFunction) {
  try {
    const { search, personaId, page = '1', limit = '20' } = req.query;
    const skip = (Number(page) - 1) * Number(limit);
    const take = Number(limit);

    const where: Record<string, unknown> = { activo: true };

    if (search) {
      where.OR = [
        { nroInmueble: { contains: search as string } },
        { codCatastral: { contains: search as string } },
        { distrito: { contains: search as string } },
      ];
    }

    if (personaId) {
      where.propiedades = {
        some: { personaId: personaId as string, activo: true },
      };
    }

    const [data, total] = await Promise.all([
      prisma.terreno.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: 'desc' },
        include: {
          propiedades: {
            where: { activo: true, estado: 'AC' },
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
          },
        },
      }),
      prisma.terreno.count({ where }),
    ]);

    res.json({ data, total, page: Number(page), limit: take });
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction) {
  try {
    const terreno = await prisma.terreno.findUnique({
      where: { id: req.params.id as string },
      include: {
        propiedades: {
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
          orderBy: { fechaInicio: 'desc' },
        },
      },
    });

    if (!terreno) {
      throw new AppError(404, 'Terreno no encontrado');
    }

    res.json(terreno);
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction) {
  try {
    const data = req.body;

    const terreno = await prisma.terreno.create({
      data: {
        nroInmueble: data.nroInmueble,
        codCatastral: data.codCatastral,
        distrito: data.distrito,
        uv: data.uv,
        mz: data.mz,
        nroLote: data.nroLote,
        superficiePlano: data.superficiePlano,
        superficieMensura: data.superficieMensura,
        latitud: data.latitud,
        longitud: data.longitud,
      },
    });

    res.status(201).json(terreno);
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction) {
  try {
    const id = req.params.id as string;
    const data = req.body;

    const terreno = await prisma.terreno.findUnique({ where: { id } });
    if (!terreno) {
      throw new AppError(404, 'Terreno no encontrado');
    }

    const updated = await prisma.terreno.update({
      where: { id },
      data: {
        nroInmueble: data.nroInmueble,
        codCatastral: data.codCatastral,
        distrito: data.distrito,
        uv: data.uv,
        mz: data.mz,
        nroLote: data.nroLote,
        superficiePlano: data.superficiePlano,
        superficieMensura: data.superficieMensura,
        latitud: data.latitud,
        longitud: data.longitud,
      },
    });

    res.json(updated);
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction) {
  try {
    const id = req.params.id as string;

    const terreno = await prisma.terreno.findUnique({ where: { id } });
    if (!terreno) {
      throw new AppError(404, 'Terreno no encontrado');
    }

    await prisma.terreno.update({
      where: { id },
      data: { activo: false },
    });

    res.json({ message: 'Terreno dado de baja' });
  } catch (err) {
    next(err);
  }
}

export async function activate(req: Request, res: Response, next: NextFunction) {
  try {
    const id = req.params.id as string;

    const terreno = await prisma.terreno.findUnique({ where: { id } });
    if (!terreno) {
      throw new AppError(404, 'Terreno no encontrado');
    }

    await prisma.terreno.update({
      where: { id },
      data: { activo: true },
    });

    res.json({ message: 'Terreno dado de alta' });
  } catch (err) {
    next(err);
  }
}
