import { PrismaClient, RoleType } from '@prisma/client';
import { hash } from 'bcryptjs';
const prisma = new PrismaClient();

const roles: { slug: RoleType; name: string }[] = [
  ['SUPER_ADMIN','Super Admin'], ['MOA','Maître d’Ouvrage'], ['PROJECT_MANAGER','Project Manager'],
  ['ARCHITECT','Architecte'], ['BET','BET'], ['CONTROL_OFFICE','Bureau de Contrôle'], ['LAB','Laboratoire'],
  ['CONDUCTEUR_TRAVAUX','Conducteur de Travaux'], ['ENTREPRISE_GENERALE','Entreprise Générale'],
  ['SOUS_TRAITANT','Sous-traitant'], ['COMPTABILITE','Comptabilité'], ['CLIENT','Client'], ['OBSERVATEUR','Observateur']
].map(([slug,name]) => ({ slug: slug as RoleType, name }));

async function main() {
  const tenant = await prisma.tenant.upsert({ where:{slug:'isterlab'}, update:{}, create:{name:'Isterlab Consulting', slug:'isterlab'} });
  const permissionsData = ['project','stakeholder','tradePackage','task','document','reservation','meeting','finance','notification','admin']
    .flatMap(resource => ['read','create','update','delete','validate'].map(action => ({resource, action, slug:`${resource}.${action}`})));
  for (const p of permissionsData) await prisma.permission.upsert({ where:{slug:p.slug}, update:{}, create:p });
  const allPerms = await prisma.permission.findMany();
  for (const r of roles) {
    const perms = r.slug === 'SUPER_ADMIN' ? allPerms : allPerms.filter(p => p.action === 'read' || ['PROJECT_MANAGER','MOA'].includes(r.slug));
    await prisma.role.upsert({ where:{slug:r.slug}, update:{permissions:{set: perms.map(p=>({id:p.id}))}}, create:{slug:r.slug, name:r.name, permissions:{connect:perms.map(p=>({id:p.id}))}} });
  }
  const passwordHash = await hash('SuperAdmin2024!', 10);
  const admin = await prisma.user.upsert({ where:{email:'admin@cpm.ma'}, update:{}, create:{email:'admin@cpm.ma', name:'Admin CPM', passwordHash} });
  const pm = await prisma.user.upsert({ where:{email:'chef@cpm.ma'}, update:{}, create:{email:'chef@cpm.ma', name:'Chef de Projet', passwordHash} });
  const project = await prisma.project.upsert({ where:{id:'demo-project-5-villas'}, update:{}, create:{id:'demo-project-5-villas', tenantId:tenant.id, name:'Construction 5 Villas Marrakech', city:'Marrakech', type:'VILLA', budgetGlobal:12500000, startDate:new Date('2024-06-01'), plannedEndDate:new Date('2025-12-31'), status:'PREPARATION', permitRef:'PC/MK/2024/0891', communeRef:'Commune de Marrakech'} });
  const superRole = await prisma.role.findUniqueOrThrow({where:{slug:'SUPER_ADMIN'}});
  const pmRole = await prisma.role.findUniqueOrThrow({where:{slug:'PROJECT_MANAGER'}});
  await prisma.userTenantRole.upsert({ where:{userId_tenantId_roleId_projectId:{userId:admin.id,tenantId:tenant.id,roleId:superRole.id,projectId:project.id}}, update:{}, create:{userId:admin.id,tenantId:tenant.id,roleId:superRole.id,projectId:project.id} });
  await prisma.userTenantRole.upsert({ where:{userId_tenantId_roleId_projectId:{userId:pm.id,tenantId:tenant.id,roleId:pmRole.id,projectId:project.id}}, update:{}, create:{userId:pm.id,tenantId:tenant.id,roleId:pmRole.id,projectId:project.id} });
  for (const name of ['Villa A','Villa B','Villa C','Villa D','Villa E']) await prisma.projectUnit.upsert({ where:{id:`unit-${name.replace(' ','-').toLowerCase()}`}, update:{}, create:{id:`unit-${name.replace(' ','-').toLowerCase()}`, tenantId:tenant.id, projectId:project.id, name, budget:2500000} });
  for (const name of ['Gros œuvre','Électricité','Plomberie','Climatisation','Menuiserie','Peinture','Piscine','Jardin','VRD']) await prisma.tradePackage.create({ data:{tenantId:tenant.id, projectId:project.id, name, budget:500000} }).catch(()=>{});
  await prisma.task.createMany({ data:[
    {tenantId:tenant.id, projectId:project.id, title:'Préparation terrain', startDate:new Date('2024-06-01'), endDate:new Date('2024-06-15'), progress:100, status:'DONE', predecessors:[]},
    {tenantId:tenant.id, projectId:project.id, title:'Fondations Villa A', startDate:new Date('2024-06-16'), endDate:new Date('2024-07-15'), progress:45, status:'IN_PROGRESS', predecessors:[]},
    {tenantId:tenant.id, projectId:project.id, title:'Réception provisoire', startDate:new Date('2025-12-15'), endDate:new Date('2025-12-15'), isMilestone:true, progress:0, status:'PLANNED', predecessors:[]}
  ], skipDuplicates:true });
  console.log('Seed terminé : tenant, rôles, permissions, users, projet 5 villas, unités, lots et tâches créés.');
}
main().finally(()=>prisma.$disconnect());
