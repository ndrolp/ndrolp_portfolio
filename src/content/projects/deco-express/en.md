---
title: "deco-express"
path: "deco-express"
language: "en"
summary: "An open source npm library that defines Express controllers, routes, and validation with TypeScript decorators."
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

## The goal

Reduce the repeated routing and validation code in Express APIs without adopting a full framework.

## The solution

`deco-express` adds a small set of decorators on top of Express. A class becomes a controller, its methods become routes, and a Joi schema validates the request body before the handler runs.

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

## Features

- Controllers and routes declared next to the code that handles them.
- Standard Express middleware on any route.
- Structured `422` responses when validation fails.
- Versioned API prefixes.

I use it in my own projects: the Warden and Tomekeeper APIs in Hestier are built with it.
