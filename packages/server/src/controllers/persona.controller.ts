import type { Request, Response, NextFunction } from 'express';
import { prisma } from '../lib/prisma.js';
import { AppError } from '../middleware/errorHandler.js';

export async function list(req: Request, res: Response, next: NextFunction) {
  try {
    const { search, page = '1', limit = '20' } = req.query;
    const skip = (Number(page) - 1) * Number(limit);
    const take = Number(limit);

    const where: Record<string, unknown> = { activo: true };

    if (search) {
      where.OR = [
        { nombres: { contains: search as string } },
        { apellidoPaterno: { contains: search as string } },
        { apellidoMaterno: { contains: search as string } },
        { nroDocumento: { contains: search as string } },
      ];
    }

    const [data, total] = await Promise.all([
      prisma.persona.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.persona.count({ where }),
    ]);

    res.json({ data, total, page: Number(page), limit: take });
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction) {
  try {
    const id = req.params.id as string;
    const persona = await prisma.persona.findUnique({
      where: { id },
      include: {
        propiedades: {
          include: { terreno: true },
          orderBy: { fechaInicio: 'desc' },
        },
      },
    });

    if (!persona) {
      throw new AppError(404, 'Persona no encontrada');
    }

    res.json(persona);
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction) {
  try {
    const data = req.body;

    const existing = await prisma.persona.findUnique({
      where: { nroDocumento: data.nroDocumento },
    });
    if (existing) {
      throw new AppError(400, 'Ya existe una persona con ese número de documento');
    }

    const persona = await prisma.persona.create({
      data: {
        nroDocumento: data.nroDocumento,
        expedido: data.expedido,
        nombres: data.nombres,
        apellidoPaterno: data.apellidoPaterno,
        apellidoMaterno: data.apellidoMaterno,
        email: data.email,
        telefono: data.telefono,
        estadoCivil: data.estadoCivil,
        fechaNacimiento: new Date(data.fechaNacimiento),
        direccion: data.direccion,
        latitud: data.latitud,
        longitud: data.longitud,
      },
    });

    res.status(201).json(persona);
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction) {
  try {
    const id = req.params.id as string;
    const data = req.body;

    const persona = await prisma.persona.findUnique({ where: { id } });
    if (!persona) {
      throw new AppError(404, 'Persona no encontrada');
    }

    if (data.nroDocumento && data.nroDocumento !== persona.nroDocumento) {
      const duplicate = await prisma.persona.findUnique({
        where: { nroDocumento: data.nroDocumento },
      });
      if (duplicate) {
        throw new AppError(400, 'Ya existe otra persona con ese número de documento');
      }
    }

    const updated = await prisma.persona.update({
      where: { id },
      data: {
        nroDocumento: data.nroDocumento,
        expedido: data.expedido,
        nombres: data.nombres,
        apellidoPaterno: data.apellidoPaterno,
        apellidoMaterno: data.apellidoMaterno,
        email: data.email,
        telefono: data.telefono,
        estadoCivil: data.estadoCivil,
        fechaNacimiento: data.fechaNacimiento ? new Date(data.fechaNacimiento) : undefined,
        direccion: data.direccion,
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

    const persona = await prisma.persona.findUnique({ where: { id } });
    if (!persona) {
      throw new AppError(404, 'Persona no encontrada');
    }

    await prisma.persona.update({
      where: { id },
      data: { activo: false },
    });

    res.json({ message: 'Persona dada de baja' });
  } catch (err) {
    next(err);
  }
}

export async function activate(req: Request, res: Response, next: NextFunction) {
  try {
    const id = req.params.id as string;

    const persona = await prisma.persona.findUnique({ where: { id } });
    if (!persona) {
      throw new AppError(404, 'Persona no encontrada');
    }

    await prisma.persona.update({
      where: { id },
      data: { activo: true },
    });

    res.json({ message: 'Persona dada de alta' });
  } catch (err) {
    next(err);
  }
}
