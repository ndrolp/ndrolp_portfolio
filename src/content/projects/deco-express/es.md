---
title: "deco-express"
path: "deco-express"
language: "es"
summary: "Una librería npm de código abierto para definir controladores, rutas y validación en Express con decoradores de TypeScript."
date: "2026"
stack: ["TypeScript", "Node.js", "Express", "Joi"]
order: 3
links:
  - label: "npm"
    url: "https://www.npmjs.com/package/deco-express"
  - label: "GitHub"
    url: "https://github.com/ndrolp/deco-express"
featured: true
---

## El objetivo

Reducir el código repetido de rutas y validación en las APIs con Express sin adoptar un framework completo.

## La solución

`deco-express` añade un pequeño conjunto de decoradores sobre Express. Una clase se convierte en controlador, sus métodos en rutas, y un esquema Joi valida el cuerpo de la petición antes de ejecutar el código que la atiende.

```ts
@Controller('/users')
class UserController {
  @Validate(createUserSchema)
  @Route('post', '/create')
  async create(req, res) {
    res.status(201).json({ created: req.body });
  }
}

defineRoutes([UserController], app);
```

## Características

- Controladores y rutas declarados junto al código que los atiende.
- Middleware estándar de Express en cualquier ruta.
- Respuestas `422` estructuradas cuando falla la validación.
- Prefijos de API con versión.

La uso en mis propios proyectos: las APIs de Warden y Tomekeeper, en Hestier, están construidas con ella.
