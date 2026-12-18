# Conversor de unidades

Web app sencilla hecha con **Next.js + TypeScript** para convertir unidades de:

- **Longitud**: mm, cm, m, km, pulgadas, pies, yardas y millas
- **Peso**: mg, g, kg, toneladas, onzas y libras
- **Temperatura**: Celsius, Fahrenheit y Kelvin
- **Volumen**: ml, litros, m³, galones y onzas líquidas (EE. UU.)

El proyecto servirá como base para montar, en tareas posteriores, un proceso de CI/CD completo.

## Requisitos

- Node.js 20 o superior
- npm

## Puesta en marcha

```bash
npm install
npm run dev
```

Abre <http://localhost:3000>.

## Scripts

| Script              | Qué hace                                  |
| ------------------- | ----------------------------------------- |
| `npm run dev`       | Servidor de desarrollo                    |
| `npm run build`     | Build de producción                       |
| `npm start`         | Sirve el build de producción              |
| `npm run lint`      | Análisis estático con ESLint              |
| `npm run typecheck` | Genera tipos de rutas y comprueba tipos   |

## CI y despliegue

- `.github/workflows/ci.yml`: lint, typecheck y build en cada pull request y en `main`.
- `.github/workflows/deploy.yml`: exporta el sitio estático y lo publica en GitHub Pages.

## Estructura

```
src/
├── app/                  # Rutas de Next.js (App Router)
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   └── Conversor.tsx     # Interfaz del conversor (componente cliente)
└── lib/
    └── conversiones.ts   # Lógica de conversión pura, sin React
```

La lógica de conversión está aislada en `src/lib/conversiones.ts` para poder cubrirla con tests unitarios sin depender de la interfaz.
