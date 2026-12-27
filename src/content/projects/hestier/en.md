---
title: "Hestier"
path: "hestier"
language: "en"
summary: "A self-hosted platform where a file store and a personal library share one authentication service."
date: "2026"
stack: ["TypeScript", "Express", "React", "Python", "FastAPI", "Kotlin", "PostgreSQL", "Docker"]
order: 2
links:
  - label: "Tomekeeper API"
    url: "https://github.com/ndrolp/hestier-tomekeeper-backend"
featured: true
---

## The goal

Run my own applications on my own server without rebuilding users, roles, and login for each one. Hestier separates identity from the apps that depend on it.

## The solution

Hestier has three parts, each with its own API and web client:

- **Warden** handles identity. It manages users, roles, client applications, and permissions, and issues signed access tokens.
- **Vault** stores files in nested folders, with authenticated upload, preview, and download.
- **Tomekeeper** manages a book library: editions, series, quotes, statistics, and an EPUB reader that runs in the browser.

Tomekeeper also has a native Android app written in Kotlin.

## Technical decisions

- **Asymmetric tokens.** Warden signs tokens with RS256 and publishes its public keys as a JWKS. Vault and Tomekeeper can verify a token without sharing a secret, even though one is written in Python and the other in TypeScript.
- **Refresh token rotation.** Each refresh token is replaced when used, and only its hash is stored in the database.
- **Offline-first Android.** The app reads from a local Room database first and queues changes to sync later.
- **One deployment.** Docker Compose starts the databases, migrations, APIs, and web clients together.
