# KARRA - Ecommerce Frontend

Frontend moderno y escalable para un ecommerce de muestras vocales y presets de música.

## Características

✨ **Moderno y Rápido**
- React 19 con TypeScript
- Vite para bundling extremadamente rápido
- Tailwind CSS para estilos
- Zustand para estado global

🛍️ **Ecommerce Completo**
- Catálogo de productos con búsqueda y filtros
- Carrito de compras funcional
- Flujo de checkout (3 pasos)
- Autenticación de usuarios

🏗️ **Arquitectura Escalable**
- Organización por capas
- Servicios desacoplados
- Tipos TypeScript completos
- Fácil de mantener y extender

## Requisitos

- Node.js 16+
- npm o yarn

## Instalación Rápida

```bash
# 1. Clonar el repositorio
git clone <tu-repo-url>
cd wizard-frontend

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env

# 4. Iniciar servidor de desarrollo
npm run dev
```

El sitio estará disponible en `http://localhost:5173`

## Configuración del Entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
# API Backend
VITE_API_URL=http://localhost:3000/api

# Configuración de la App
VITE_APP_NAME=KARRA

# Features
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_NEWSLETTER=true
```

## Scripts Disponibles

```bash
# Desarrollo con HMR
npm run dev

# Build optimizado para producción
npm run build

# Preview del build
npm run preview

# Lint del código
npm run lint
```

## Estructura del Proyecto

Ver [ARCHITECTURE.md](./ARCHITECTURE.md) para documentación detallada.

```
src/
├── components/        # Componentes reutilizables
├── pages/            # Páginas principales
├── services/         # Comunicación con API
├── store/            # Estado global (Zustand)
├── types/            # Interfaces TypeScript
├── hooks/            # Hooks personalizados
├── config/           # Configuración
└── utils/            # Utilidades
```

## Tecnologías

| Tecnología | Propósito |
|-----------|-----------|
| **React 19** | Framework UI |
| **TypeScript** | Lenguaje tipado |
| **Vite** | Build tool rápido |
| **Tailwind CSS** | Framework CSS |
| **React Router v7** | Enrutamiento |
| **Zustand** | State Management |

## API Backend

Este frontend consume un backend de microservicios con los siguientes endpoints:

### Productos
```
GET    /api/v1/products                 # Listar productos
GET    /api/v1/products/:id             # Detalle del producto
GET    /api/v1/products/search          # Buscar productos
GET    /api/v1/products/categories      # Categorías
```

### Carrito
```
GET    /api/v1/cart                     # Obtener carrito
POST   /api/v1/cart/items               # Agregar item
PUT    /api/v1/cart/items/:id           # Actualizar item
DELETE /api/v1/cart/items/:id           # Eliminar item
```

### Órdenes
```
POST   /api/v1/orders                   # Crear orden
GET    /api/v1/orders/:id               # Detalle de orden
POST   /api/v1/checkout                 # Finalizar compra
```

### Autenticación
```
POST   /api/v1/auth/login              # Iniciar sesión
POST   /api/v1/auth/register           # Registrarse
POST   /api/v1/auth/refresh            # Renovar token
GET    /api/v1/auth/me                 # Perfil actual
```

## Desarrollo

### Agregar una Nueva Página

1. Crear archivo en `src/pages/NewPage.tsx`
2. Agregar ruta en `App.tsx`
3. Linkar desde navegación

```tsx
// src/pages/NewPage.tsx
export const NewPage: React.FC = () => {
  return <div>Nueva Página</div>;
};
```

### Agregar un Componente

```tsx
// src/components/ui/NewComponent.tsx
interface NewComponentProps {
  title: string;
}

export const NewComponent: React.FC<NewComponentProps> = ({ title }) => {
  return <div>{title}</div>;
};
```

### Usar el Store Global

```tsx
import { useAuthStore } from '../store';

const { user, logout } = useAuthStore();
```

## Producción

```bash
# Build optimizado
npm run build

# Output en carpeta 'dist'
# Deploy con: Vercel, Netlify, AWS S3, etc.
```

## Roadmap

- [ ] Panel de usuario
- [ ] Reseñas y ratings
- [ ] Wishlist
- [ ] PWA
- [ ] Integración de pagos
- [ ] Chat en vivo
- [ ] Analytics avanzado

## Contribución

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia

© 2026 KARRA. Todos los derechos reservados.
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
