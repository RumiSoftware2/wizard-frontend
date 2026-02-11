# Guía de Desarrollo

## Primeros Pasos

### 1. Clonar y instalar

```bash
git clone <repo-url>
cd wizard-frontend
npm install
```

### 2. Crear archivo de entorno

```bash
cp .env.example .env
```

Actualiza `VITE_API_URL` con la URL de tu backend:

```env
VITE_API_URL=http://localhost:3000/api
```

### 3. Iniciar el servidor

```bash
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173)

## Crear una Página Nueva

### Paso 1: Crear el archivo

```tsx
// src/pages/MiPagina.tsx
import React from 'react';

export const MiPaginaPage: React.FC = () => {
  return (
    <main className="container mx-auto px-4 py-12">
      <h1>Mi Página</h1>
    </main>
  );
};
```

### Paso 2: Exportar desde index

```tsx
// Agregar a src/pages/index.ts
export { MiPaginaPage } from './MiPagina';
```

### Paso 3: Agregar ruta

```tsx
// En src/App.tsx
<Route path="/mi-pagina" element={<MiPaginaPage />} />
```

### Paso 4: Linkar desde navegación

```tsx
// En src/components/common/Header.tsx
<Link to="/mi-pagina">Mi Página</Link>
```

## Estado Global con Zustand

### Crear un nuevo store

```tsx
// src/store/ejemplo.store.ts
import { create } from 'zustand';

interface EjemploState {
  count: number;
  increment: () => void;
  decrement: () => void;
}

export const useEjemploStore = create<EjemploState>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
}));
```

### Usar en componente

```tsx
import { useEjemploStore } from '../../store';

export const MiComponente: React.FC = () => {
  const { count, increment } = useEjemploStore();

  return (
    <div>
      <p>Contador: {count}</p>
      <button onClick={increment}>+</button>
    </div>
  );
};
```

## Crear un Servicio API

### 1. Crear el servicio

```tsx
// src/services/ejemplo.service.ts
import { httpClient } from './http-client';
import { API_CONFIG } from '../config/api';

export const ejemploService = {
  getData: async () => {
    return httpClient.get('/endpoint');
  },
  
  postData: async (data: any) => {
    return httpClient.post('/endpoint', data);
  },
};
```

### 2. Exportar

```tsx
// src/services/index.ts
export * from './ejemplo.service';
```

### 3. Usar en store o componente

```tsx
const data = await ejemploService.getData();
```

## Crear un Componente Reutilizable

### Componente UI

```tsx
// src/components/ui/MiComponente.tsx
import React from 'react';

interface MiComponenteProps {
  titulo: string;
  contenido?: string;
  variant?: 'primary' | 'secondary';
}

export const MiComponente: React.FC<MiComponenteProps> = ({
  titulo,
  contenido,
  variant = 'primary',
}) => {
  return (
    <div className={`p-4 rounded-lg ${variant === 'primary' ? 'bg-blue-100' : 'bg-gray-100'}`}>
      <h2 className="font-bold">{titulo}</h2>
      {contenido && <p>{contenido}</p>}
    </div>
  );
};
```

### Exportar

```tsx
// src/components/ui/index.ts
export { MiComponente } from './MiComponente';
```

## Manejo de Formularios

```tsx
import { useForm } from '../../hooks';

interface MiFormulario {
  nombre: string;
  email: string;
}

export const MiFormulario: React.FC = () => {
  const form = useForm<MiFormulario>({
    nombre: '',
    email: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(form.values);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Nombre"
        name="nombre"
        value={form.values.nombre}
        onChange={form.handleChange}
        error={form.errors.nombre}
      />
      <Input
        label="Email"
        name="email"
        type="email"
        value={form.values.email}
        onChange={form.handleChange}
        error={form.errors.email}
      />
      <Button type="submit" variant="primary">
        Enviar
      </Button>
    </form>
  );
};
```

## Integración de Tailwind

El proyecto ya tiene Tailwind CSS configurado. Usa clases de Tailwind directamente:

```tsx
<div className="bg-blue-500 text-white p-4 rounded-lg">
  Esto está estilizado con Tailwind
</div>
```

Clases comúnmente usadas:
- **Espaciado**: `p-4`, `m-8`, `gap-4`
- **Colores**: `bg-blue-500`, `text-red-700`, `border-gray-300`
- **Flexbox**: `flex`, `gap-4`, `justify-between`, `items-center`
- **Grid**: `grid`, `grid-cols-3`, `gap-4`
- **Responsive**: `sm:`, `md:`, `lg:`, `xl:`

Ejemplo:
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  En mobile: 1 columna
  En tablet: 2 columnas
  En desktop: 3 columnas
</div>
```

## Testing (Futuro)

```bash
npm run test          # Unit tests
npm run test:e2e      # E2E tests
```

## Debugging

### Console en navegador
```tsx
console.log('Valor:', valor);
console.error('Error:', error);
```

### DevTools de Zustand (opcional)
```tsx
import { devtools } from 'zustand/middleware';

export const useStore = create(
  devtools((set) => ({
    // ...
  }))
);
```

### React DevTools
Instala la extensión de React DevTools en tu navegador para inspeccionar componentes.

## Build para Producción

```bash
npm run build
# Genera carpeta 'dist' optimizada

npm run preview
# Previsualiza la build
```

## Deployment

### Vercel (Recomendado)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Manual
```bash
npm run build
# Sube contenido de 'dist' a tu hosting
```

## Troubleshooting

### Puerto 5173 en uso
```bash
npm run dev -- --port 3000
```

### Limpiar caché
```bash
rm -rf node_modules dist
npm install
npm run dev
```

### Errores de TypeScript
```bash
npm run lint
# Revisa errores de tipado
```

## Recursos Útiles

- [React Docs](https://react.dev)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com)
- [Zustand](https://github.com/pmndrs/zustand)
- [React Router](https://reactrouter.com)
- [Vite Docs](https://vitejs.dev)
