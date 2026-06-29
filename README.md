# PetroFlow Dispatch

Sistema de despacho para operadores logísticos en hidrocarburos. Lo armé como referencia de un engagement donde el cliente necesitaba salir de releases mensuales y pasar a entregas cada dos semanas sin romper compliance.

## El problema

Una operadora regional movía ~200 cargas/semana entre campos y terminales. Las asignaciones vivían en hojas de cálculo compartidas; cuando alguien editaba una celda a las 11pm, el turno de mañana arrancaba con datos viejos. El dolor no era “falta de software”, era **falta de una fuente única de verdad** con auditoría.

## Qué hace este MVP

- API NestJS con módulos de `shipments`, `routes` y `drivers`
- PostgreSQL con migraciones SQL simples (sin ORM pesado)
- Frontend React mínimo para ver cola de despacho y marcar estados
- Docker Compose para levantar todo en local

## Stack

NestJS · TypeScript · React · PostgreSQL · Docker

## Correr en local

```bash
docker compose up -d
cd api && npm install && npm run start:dev
cd web && npm install && npm run dev
```

API en `http://localhost:3000`, UI en `http://localhost:5173`.

## Notas de diseño

- Estados de carga: `pending` → `assigned` → `in_transit` → `delivered` | `cancelled`
- Cada cambio de estado guarda `changed_by` y timestamp — el cliente lo pedía explícito para auditorías internas
- Pensado para desplegar en ECS/Fargate; el `Dockerfile` de la API está listo

## Industria y USP

**Petróleo y gas / logística pesada.** El diferencial no es otro CRUD de rutas: es el modelo de datos alineado a ventanas de carga, restricciones de terminal y trazabilidad por lote — cosas que en retail no existen.

---

Nestor Barrios · Bogotá
