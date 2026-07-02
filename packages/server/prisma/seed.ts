import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const modules = [
  { name: 'Dashboard', description: 'Panel principal', icon: '📊' },
  { name: 'Propietarios', description: 'Gestión de personas', icon: '👤' },
  { name: 'Terrenos', description: 'Gestión de terrenos', icon: '🏠' },
  { name: 'Reportes', description: 'Reportes del sistema', icon: '📋' },
  { name: 'Usuarios', description: 'Gestión de usuarios', icon: '👥' },
  { name: 'Roles', description: 'Gestión de roles y permisos', icon: '🔐' },
] as const;

const actions = [
  'consultar',
  'buscar',
  'crear',
  'editar',
  'eliminar',
  'dar_de_baja',
  'dar_de_alta',
] as const;

const moduleActions: Record<string, typeof actions[number][]> = {
  Dashboard: ['consultar'],
  Propietarios: [...actions],
  Terrenos: [...actions],
  Reportes: ['consultar', 'buscar'],
  Usuarios: ['consultar', 'buscar', 'crear', 'editar', 'eliminar', 'dar_de_baja', 'dar_de_alta'],
  Roles: ['consultar', 'buscar', 'crear', 'editar', 'eliminar'],
};

interface RoleDef {
  name: string;
  description: string;
  permissions: { module: string; actions: string[] }[];
}

const roles: RoleDef[] = [
  {
    name: 'Administrador',
    description: 'Acceso total a todos los módulos y acciones',
    permissions: modules.map(m => ({ module: m.name, actions: moduleActions[m.name] })),
  },
  {
    name: 'Consultor',
    description: 'Solo consultar y buscar en Propietarios y Terrenos',
    permissions: [
      { module: 'Dashboard', actions: ['consultar'] },
      { module: 'Propietarios', actions: ['consultar', 'buscar'] },
      { module: 'Terrenos', actions: ['consultar', 'buscar'] },
    ],
  },
  {
    name: 'Editor',
    description: 'CRUD básico en Propietarios y Terrenos',
    permissions: [
      { module: 'Dashboard', actions: ['consultar'] },
      { module: 'Propietarios', actions: ['consultar', 'buscar', 'crear', 'editar'] },
      { module: 'Terrenos', actions: ['consultar', 'buscar', 'crear', 'editar'] },
    ],
  },
  {
    name: 'Operador',
    description: 'CRUD completo incluyendo dar de baja/alta en Propietarios y Terrenos',
    permissions: [
      { module: 'Dashboard', actions: ['consultar'] },
      {
        module: 'Propietarios',
        actions: ['consultar', 'buscar', 'crear', 'editar', 'dar_de_baja', 'dar_de_alta'],
      },
      {
        module: 'Terrenos',
        actions: ['consultar', 'buscar', 'crear', 'editar', 'dar_de_baja', 'dar_de_alta'],
      },
    ],
  },
];

async function main() {
  console.log('Seeding...');

  // 1. Create modules
  const moduleRecords: Record<string, string> = {};
  for (const mod of modules) {
    const created = await prisma.module.upsert({
      where: { name: mod.name },
      update: {},
      create: { name: mod.name, description: mod.description, icon: mod.icon },
    });
    moduleRecords[mod.name] = created.id;
  }
  console.log('Modules created');

  // 2. Create permissions
  const permissionRecords: Record<string, string> = {};
  for (const mod of modules) {
    const modActions = moduleActions[mod.name];
    for (const action of modActions) {
      const permName = `${mod.name.toLowerCase()}.${action}`;
      const created = await prisma.permission.upsert({
        where: { name: permName },
        update: {},
        create: {
          name: permName,
          description: `Permite ${action} en ${mod.name}`,
          moduleId: moduleRecords[mod.name],
          action,
        },
      });
      permissionRecords[permName] = created.id;
    }
  }
  console.log('Permissions created');

  // 3. Create roles and assign permissions
  const roleRecords: Record<string, string> = {};
  for (const roleDef of roles) {
    const role = await prisma.role.upsert({
      where: { name: roleDef.name },
      update: {},
      create: { name: roleDef.name, description: roleDef.description },
    });
    roleRecords[roleDef.name] = role.id;

    for (const perm of roleDef.permissions) {
      for (const action of perm.actions) {
        const permName = `${perm.module.toLowerCase()}.${action}`;
        const permId = permissionRecords[permName];
        if (permId) {
          await prisma.rolePermission.upsert({
            where: { roleId_permissionId: { roleId: role.id, permissionId: permId } },
            update: {},
            create: { roleId: role.id, permissionId: permId },
          });
        }
      }
    }
  }
  console.log('Roles created');

  // 4. Create admin user
  const passwordHash = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@territorial.app' },
    update: {},
    create: {
      nombres: 'Admin',
      email: 'admin@territorial.app',
      password: passwordHash,
    },
  });

  // Assign Admin role
  await prisma.userRole.upsert({
    where: { userId_roleId: { userId: admin.id, roleId: roleRecords['Administrador'] } },
    update: {},
    create: { userId: admin.id, roleId: roleRecords['Administrador'] },
  });
  console.log('Admin user created');

  // 5. Create test personas
  const testPersonas = [
    {
      nroDocumento: '1234567',
      expedido: 'SANTA_CRUZ' as const,
      nombres: 'Juan',
      apellidoPaterno: 'Pérez',
      apellidoMaterno: 'García',
      email: 'juan@gmail.com',
      telefono: '70012345',
      estadoCivil: 'CASADO' as const,
      fechaNacimiento: new Date('1985-03-15'),
      direccion: 'Av. San Martín #123',
      latitud: -17.7833,
      longitud: -63.1825,
    },
    {
      nroDocumento: '7654321',
      expedido: 'LA_PAZ' as const,
      nombres: 'María',
      apellidoPaterno: 'López',
      apellidoMaterno: 'Fernández',
      email: 'maria@gmail.com',
      telefono: '71123456',
      estadoCivil: 'SOLTERO' as const,
      fechaNacimiento: new Date('1990-07-22'),
      direccion: 'Calle Bolívar #456',
      latitud: -16.5000,
      longitud: -68.1500,
    },
    {
      nroDocumento: '9876543',
      expedido: 'COCHABAMBA' as const,
      nombres: 'Carlos',
      apellidoPaterno: 'Mendoza',
      apellidoMaterno: 'Ríos',
      email: 'carlos@hotmail.com',
      telefono: '72234567',
      estadoCivil: 'DIVORCIADO' as const,
      fechaNacimiento: new Date('1978-11-02'),
      direccion: 'Av. Heroínas #789',
      latitud: -17.3895,
      longitud: -66.1568,
    },
  ];

  const personaRecords: { id: string; nroDocumento: string }[] = [];
  for (const p of testPersonas) {
    const persona = await prisma.persona.upsert({
      where: { nroDocumento: p.nroDocumento },
      update: {},
      create: p,
    });
    personaRecords.push(persona);
  }
  console.log('Test personas created');

  // 6. Create test terrenos
  const testTerrenos = [
    {
      nroInmueble: '001-2024',
      codCatastral: 'CAT-001-2024',
      distrito: 'Distrito 1',
      uv: 'UV-5',
      mz: 'MZ-A',
      nroLote: 'L-01',
      superficiePlano: 450.0,
      superficieMensura: 442.5,
      latitud: -17.7833,
      longitud: -63.1825,
    },
    {
      nroInmueble: '002-2024',
      codCatastral: 'CAT-002-2024',
      distrito: 'Distrito 2',
      uv: 'UV-8',
      mz: 'MZ-B',
      nroLote: 'L-15',
      superficiePlano: 320.0,
      superficieMensura: 315.0,
      latitud: -17.7850,
      longitud: -63.1850,
    },
    {
      nroInmueble: '003-2024',
      codCatastral: 'CAT-003-2024',
      distrito: 'Distrito 1',
      uv: 'UV-3',
      mz: 'MZ-C',
      nroLote: 'L-08',
      superficiePlano: 600.0,
      superficieMensura: 598.0,
      latitud: -17.7900,
      longitud: -63.1800,
    },
  ];

  const terrenoRecords: { id: string }[] = [];
  for (const t of testTerrenos) {
    const terreno = await prisma.terreno.create({ data: t });
    terrenoRecords.push(terreno);
  }
  console.log('Test terrenos created');

  // 7. Create propiedades (assign terrenos to personas)
  await prisma.propiedad.create({
    data: {
      terrenoId: terrenoRecords[0].id,
      personaId: personaRecords[0].id,
      fechaInicio: new Date('2024-01-15'),
      estado: 'AC',
    },
  });

  await prisma.propiedad.create({
    data: {
      terrenoId: terrenoRecords[1].id,
      personaId: personaRecords[0].id,
      fechaInicio: new Date('2024-03-01'),
      estado: 'AC',
    },
  });

  // Terreno 2: copropietarios (Juan y María)
  await prisma.propiedad.create({
    data: {
      terrenoId: terrenoRecords[2].id,
      personaId: personaRecords[0].id,
      fechaInicio: new Date('2024-06-10'),
      estado: 'AC',
    },
  });

  await prisma.propiedad.create({
    data: {
      terrenoId: terrenoRecords[2].id,
      personaId: personaRecords[1].id,
      fechaInicio: new Date('2024-06-10'),
      estado: 'AC',
    },
  });

  // Historical: Carlos vendió su terreno (histórico)
  await prisma.propiedad.create({
    data: {
      terrenoId: terrenoRecords[0].id,
      personaId: personaRecords[2].id,
      fechaInicio: new Date('2020-05-01'),
      fechaFin: new Date('2024-01-14'),
      estado: 'HI',
    },
  });

  console.log('Propiedades created');
  console.log('Seed completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
