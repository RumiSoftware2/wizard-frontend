# Arquitectura del Frontend - KARRA Ecommerce

## Visión General

Este es un frontend de ecommerce moderno y escalable desarrollado con **React + TypeScript + Vite + Tailwind CSS**. Sigue una arquitectura por capas que facilita el mantenimiento, testing y escalabilidad.

## Estructura de Carpetas

```
src/
├── components/          # Componentes reutilizables
│   ├── common/         # Componentes globales (Header, Footer)
│   ├── ui/             # Componentes primitivos (Button, Card, Input)
│   └── product/        # Componentes específicos de productos
├── pages/              # Páginas/vistas principales
├── services/           # Lógica de comunicación con API
├── store/              # Estado global (Zustand)
├── types/              # Interfaces y tipos TypeScript
├── hooks/              # Hooks personalizados
├── config/             # Configuración global
├── utils/              # Utilidades y helpers
├── assets/             # Imágenes y recursos estáticos
├── App.tsx             # Componente principal con rutas
├── main.tsx            # Punto de entrada
└── index.css           # Estilos globales
```

## Descripción por Capas

### 1. **Capa de Presentación (Components)**

Componentes reutilizables divididos en:

- **UI**: Componentes primitivos sin lógica de negocio
  - `Button.tsx` - Botones con variantes
  - `Card.tsx` - Tarjeta contenedora
  - `Input.tsx` - Input con validación
  - `Badge.tsx` - Etiquetas/badges

- **Common**: Componentes globales
  - `Header.tsx` - Navegación principal
  - `Footer.tsx` - Pie de página

- **Product**: Componentes específicos del dominio
  - `ProductCard.tsx` - Tarjeta de producto
  - `ProductGrid.tsx` - Grid de productos
  - `ProductFilter.tsx` - Panel de filtros

### 2. **Capa de Enrutamiento (Pages)**

Páginas principales:
- `HomePage.tsx` - Inicio con hero section
- `ShopPage.tsx` - Listado de productos con filtros
- `ProductDetailPage.tsx` - Detalle del producto
- `CartPage.tsx` - Carrito de compras
- `CheckoutPage.tsx` - Flujo de compra (3 steps)
- `LoginPage.tsx` - Autenticación

### 3. **Capa de Estado Global (Store)**

Manejado con **Zustand**:

- `auth.store.ts` - Estado de usuario y autenticación
- `cart.store.ts` - Estado del carrito
- `products.store.ts` - Estado de productos

**Ejemplo de uso:**
```tsx
const { user, isAuthenticated, login } = useAuthStore();
const { cart, addToCart } = useCartStore();
```

### 4. **Capa de Servicios (Services)**

Comunicación con el backend:

- `http-client.ts` - Cliente HTTP personalizado con:
  - Autenticación automática
  - Manejo de errores
  - Renovación de tokens
  
- `product.service.ts` - Operaciones de productos
- `cart.service.ts` - Operaciones del carrito
- `order.service.ts` - Órdenes y checkout
- `auth.service.ts` - Autenticación

**Ejemplo:**
```tsx
const products = await productService.getProducts(1, 12);
await cartService.addToCart(productId, quantity);
```

### 5. **Capa de Tipos (Types)**

Interfaces TypeScript compartidas:

```tsx
// product.ts
interface Product {
  id: string;
  title: string;
  price: number;
  // ...
}

// cart.ts
interface CartItem {
  id: string;
  product: Product;
  quantity: number;
}
```

### 6. **Capa de Utilidades**

- **Hooks personalizados:**
  - `useAsync` - Para operaciones asincrónicas
  - `useForm` - Para formularios

- **Configuración:**
  - `config/api.ts` - URLs y endpoints de API

## Flujo de Datos

```
User Interaction
       ↓
Component (UI)
       ↓
Zustand Store (State Management)
       ↓
Service (API Call)
       ↓
Backend/Microservicio
       ↓
Response → Store → Component → UI Update
```

## Instalación y Setup

### Dependencias Principales

- **React 19**: Framework UI
- **TypeScript**: Tipado estático
- **Vite**: Build tool rápido
- **Tailwind CSS**: Utilidades CSS
- **Zustand**: State management
- **React Router**: Enrutamiento

### Instalación

```bash
# Clonar repository
git clone <repo-url>
cd wizard-frontend

# Instalar dependencias
npm install

# Crear archivo .env
cp .env.example .env

# Desarrollar
npm run dev

# Producción
npm run build
```

### Variables de Entorno

```env
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=KARRA
VITE_ENABLE_ANALYTICS=true
```

## Patrones y Buenas Prácticas

### 1. **Estructura de Componentes**

```tsx
interface ComponentProps {
  // Props requeridas
  required: string;
  // Props opcionales
  optional?: boolean;
}

export const Component: React.FC<ComponentProps> = ({ required, optional = false }) => {
  return null;
};
```

### 2. **Uso de Zustand**

```tsx
// En el componente
const { data, isLoading, error, fetchData } = useStore();

useEffect(() => {
  fetchData();
}, []);
```

### 3. **Manejo de Errores**

```tsx
try {
  await actionThatMightFail();
} catch (error: any) {
  setError(error.message);
}
```

### 4. **Rutas (React Router v7)**

```tsx
<Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/product/:id" element={<ProductDetailPage />} />
  <Route path="*" element={<NotFoundPage />} />
</Routes>
```

## Escalabilidad

Este proyecto está diseñado para crecer:

### Fase 1 (Actual)
✅ Catálogo de productos
✅ Carrito de compras
✅ Sistema de autenticación
✅ Checkout básico

### Fase 2 (Próxima)
- [ ] Panel de usuario (órdenes, perfil)
- [ ] Reseñas y ratings
- [ ] Wishlist
- [ ] Búsqueda avanzada
- [ ] Sistema de recomendaciones

### Phase 3 (Futuro)
- [ ] PWA
- [ ] Integración de pagos (Stripe, PayPal)
- [ ] Chat en vivo
- [ ] Notificaciones
- [ ] Analytics

## Testing (Futuro)

```bash
npm run test          # Unit tests
npm run test:e2e      # E2E tests
npm run coverage      # Coverage report
```

## Performance

- **Code Splitting**: Rutas divididas automáticamente
- **Lazy Loading**: Imágenes con lazy load
- **Caching**: Headers de caché en API
- **Bundle Size**: Optimizado con Vite

## Deployment

```bash
# Build optimizado
npm run build

# Previsualizar
npm run preview

# Deploy a producción (sugerencias)
# - Vercel
# - Netlify
# - AWS Amplify
# - GitHub Pages
```

## Contribución

Para agregar nuevas características:

1. Crear feature branch
2. Mantener estructura de carpetas
3. Seguir convenciones de nombres
4. Usar TypeScript completo
5. Documentar cambios importantes

## Licencia

© 2026 KARRA. Todos los derechos reservados.
