# TECH SUPPORT PRO

Plataforma integral de gestión de soporte técnico informático.

## Requisitos

- Node.js 20 o superior
- npm 10 o superior
- Proyecto de Firebase configurado

## Instalación

```bash
npm install
Copy-Item .env.example .env
npm run dev
```

Configura las variables públicas `VITE_FIREBASE_*` en `.env` con los valores del proyecto Firebase.

## Comandos

```bash
npm run dev
npm run build
npm run preview
npm run test
npm run test:e2e
```

## Estado actual
La plataforma incluye arquitectura PWA, navegación responsive, módulos CRUD locales, cola offline, dashboard con datos reales locales, informes CSV compatibles con Excel, impresión, reglas Firebase, función segura de IA y pruebas.

## Configuración Firebase

Copie `.env.example` a `.env` y configure las variables públicas del SDK. Las credenciales privadas de IA deben almacenarse únicamente en secrets de Cloud Functions.

## Reglas y despliegue

```bash
firebase deploy --only firestore:rules,storage:rules,functions
firebase deploy --only hosting
```
