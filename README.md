# Portfolio Personal — Alejo Brites

Portfolio profesional desarrollado con **React**, **Vite**, **TypeScript** y **Tailwind CSS**, diseñado con una arquitectura modular basada en componentes, animaciones sutiles con **Framer Motion** e iconografía con **Lucide React**.

## Tecnologías Utilizadas

- **Core:** React + TypeScript + Vite
- **Estilos:** Tailwind CSS v4 (`@tailwindcss/vite` + tokens personalizados con `@theme`)
- **Animaciones:** Framer Motion (con soporte para `prefers-reduced-motion`)
- **Iconografía:** Lucide React
- **Despliegue:** Configurado para Netlify (`netlify.toml` y `public/_redirects`)

## Estructura del Proyecto

```text
public/
  certificaciones/    # Certificados verificables en formato WebP
  curriculum-vitae/   # CV descargable en PDF
  imgs/               # Fotografía de perfil y capturas de proyectos
  logos/              # Iconos de tecnologías
  _redirects          # Reglas de redirección SPA para Netlify
src/
  components/
    layout/           # Navbar y Footer
    ui/               # Componentes reutilizables (SectionHeader, ProjectCard, CertificateCard)
  data/               # Datos tipados del portfolio (portfolioData.ts)
  hooks/              # Custom hooks (useActiveSection.ts)
  sections/           # Secciones principales (Hero, About, Technologies, Projects, Certifications, Contact)
  styles/             # Tema y estilos base de Tailwind CSS (global.css)
  types/              # Interfaces TypeScript (portfolio.ts)
  App.tsx
  main.tsx
```

## Ejecución Local

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar entorno de desarrollo
npm run dev

# 3. Verificar tipos y generar build de producción
npm run build

# 4. Previsualizar build de producción localmente
npm run preview
```
