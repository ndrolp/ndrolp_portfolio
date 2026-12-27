---
title: "Hestier"
path: "hestier"
language: "es"
summary: "Una plataforma autoalojada en la que un gestor de archivos y una biblioteca personal comparten un mismo servicio de autenticación."
date: "2026"
stack: ["TypeScript", "Express", "React", "Python", "FastAPI", "Kotlin", "PostgreSQL", "Docker"]
order: 2
links:
  - label: "API de Tomekeeper"
    url: "https://github.com/ndrolp/hestier-tomekeeper-backend"
featured: true
---

## El objetivo

Ejecutar mis propias aplicaciones en mi servidor sin volver a crear usuarios, roles e inicio de sesión para cada una. Hestier separa la identidad de las aplicaciones que dependen de ella.

## La solución

Hestier tiene tres partes, cada una con su API y su cliente web:

- **Warden** se encarga de la identidad. Gestiona usuarios, roles, aplicaciones cliente y permisos, y emite tokens de acceso firmados.
- **Vault** guarda archivos en carpetas anidadas, con subida, vista previa y descarga autenticadas.
- **Tomekeeper** gestiona una biblioteca de libros: ediciones, series, citas, estadísticas y un lector EPUB en el navegador.

Tomekeeper tiene además una aplicación Android nativa escrita en Kotlin.

## Decisiones técnicas

- **Tokens asimétricos.** Warden firma los tokens con RS256 y publica sus claves públicas como JWKS. Vault y Tomekeeper pueden verificar un token sin compartir ningún secreto, aunque uno esté escrito en Python y el otro en TypeScript.
- **Rotación de refresh tokens.** Cada refresh token se sustituye al usarse y en la base de datos solo se guarda su hash.
- **Android offline-first.** La aplicación lee primero de una base de datos local con Room y pone los cambios en cola para sincronizarlos después.
- **Un solo despliegue.** Docker Compose levanta juntos las bases de datos, las migraciones, las APIs y los clientes web.
