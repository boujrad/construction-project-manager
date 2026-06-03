# Architecture technique

Ce projet reprend la logique Qwen : un monorepo Turborepo avec backend NestJS, frontend Next.js et package Prisma partagé.

## Multi-tenant
Toutes les entités métier principales portent `tenantId` pour isoler les données par société. Le Super Admin peut être rattaché à plusieurs tenants via `UserTenantRole`.

## Modules métier
Project, ProjectUnit, Stakeholder, TradePackage, Task, Document, Reservation, NonConformity, Inspection, Meeting, MeetingMinutes, Contract, Invoice, Payment, Budget, ChangeRequest, Issue, Notification.

## Conformité Maroc
Champs prévus pour permis de construire, commune, réceptions provisoires/définitives, DOE, rapports laboratoire, rapports bureau de contrôle, plans As-Built.
