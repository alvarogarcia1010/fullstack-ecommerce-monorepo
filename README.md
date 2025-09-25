# Monorepo E-commerce con Turbo Repo

Este es un monorepo que incluye una aplicación web (Next.js) y una aplicación móvil (Expo) que comparten servicios y estado usando Zustand.

## Estructura del Proyecto

```
monorepo-ecommerce/
├── apps/
│   ├── web/                 # Aplicación web con Next.js
│   └── mobile/              # Aplicación móvil con Expo
├── packages/
│   ├── hooks/               # Hooks compartidos (useProducts, etc.)
│   ├── services/            # Servicios compartidos para API
│   ├── store/               # Store de Zustand para carrito
│   ├── ui/                  # Componentes UI compartidos
│   ├── eslint-config/       # Configuración ESLint compartida
│   └── typescript-config/   # Configuración TypeScript compartida
└── ...
```

## Características

- **Aplicación Web**: Next.js con TypeScript
- **Aplicación Móvil**: Expo con React Native
- **Hooks Compartidos**: Lógica de negocio reutilizable entre apps
- **Servicios Compartidos**: API para productos usando FakeStore API
- **Estado Global**: Zustand para manejo del carrito
- **Gestión de Paquetes**: pnpm para mejor aislamiento de dependencias
- **Monorepo**: Turbo Repo para gestión eficiente

## Instalación

```bash
# Instalar pnpm si no lo tienes
npm install -g pnpm

# Instalar dependencias
pnpm install
```

## Comandos Disponibles

### Desarrollo
```bash
# Ejecutar todas las aplicaciones en modo desarrollo
pnpm run dev

# Ejecutar solo la aplicación web
pnpm --filter web dev
# O alternativamente:
cd apps/web && pnpm dev

# Ejecutar solo la aplicación móvil
pnpm --filter mobile start
# O alternativamente:
cd apps/mobile && pnpm start
```

### Construcción
```bash
# Construir todas las aplicaciones
pnpm run build

# Construir solo la aplicación web
pnpm --filter web build
```

### Linting y Type Checking
```bash
# Ejecutar linting en todo el proyecto
pnpm run lint

# Type checking en todo el proyecto
pnpm run check-types

# Formatear código
pnpm run format
```

## Aplicaciones

### Aplicación Web (Next.js)
- **Puerto**: 3000
- **URL**: http://localhost:3000
- Características:
  - Lista de productos desde FakeStore API
  - Carrito de compras con Zustand
  - Interfaz responsive
  - Gestión de cantidad de productos

### Aplicación Móvil (Expo)
- **Comando**: `cd apps/mobile && pnpm start`
- Características:
  - Lista de productos usando hook `useProducts` compartido
  - Carrito de compras con Zustand
  - Interfaz nativa móvil
  - Alertas nativas para confirmaciones
  - Compatible con Expo Go y simuladores

## Packages Compartidos

### Hooks Compartidos (`@monorepo/hooks`)
- `useProducts()`: Hook para gestión de productos
  - Retorna: `{ products, loading, error, refetch }`
  - `products`: Array de productos
  - `loading`: Estado de carga
  - `error`: Mensaje de error si existe
  - `refetch`: Función para recargar productos

### API de Productos (`@monorepo/services`)
- `productService.getProducts()`: Obtener todos los productos
- `productService.getProduct(id)`: Obtener producto por ID
- `productService.getProductsByCategory(category)`: Obtener productos por categoría

### Store de Carrito (`@monorepo/store`)
- `useCartStore()`: Hook para acceder al store
- Métodos disponibles:
  - `addItem(product, quantity?)`: Agregar producto al carrito
  - `removeItem(productId)`: Eliminar producto del carrito
  - `updateQuantity(productId, quantity)`: Actualizar cantidad
  - `clearCart()`: Limpiar carrito
  - `items`: Array de items en el carrito
  - `total`: Total del carrito
  - `itemCount`: Cantidad total de items

### Componentes UI (`@repo/ui`)
- Componentes UI compartidos entre aplicaciones
- Button, Card, Code y otros componentes reutilizables

## API Externa

El proyecto utiliza la [FakeStore API](https://fakestoreapi.com/products) para obtener los productos.

## Tecnologías Utilizadas

- **Turbo Repo**: Gestión del monorepo
- **pnpm**: Gestión de paquetes con aislamiento de dependencias
- **Next.js**: Framework web
- **Expo**: Framework móvil
- **TypeScript**: Tipado estático
- **Zustand**: Estado global
- **Axios**: Cliente HTTP
- **React**: Biblioteca de UI
- **ESLint**: Linting
- **Prettier**: Formateo de código

## Desarrollo

1. Clona el repositorio
2. Instala pnpm: `npm install -g pnpm`
3. Ejecuta `pnpm install`
4. Para desarrollo web: `pnpm --filter web dev`
5. Para desarrollo móvil: `pnpm --filter mobile start`

### Comandos útiles de pnpm en monorepos
```bash
# Ejecutar comando en una app específica
pnpm --filter mobile start
pnpm --filter web dev

# Agregar dependencia a una app específica
pnpm --filter mobile add react-navigation
pnpm --filter web add @next/font

# Instalar en todas las apps
pnpm install

# Ver dependencias del workspace
pnpm list -r --depth=0
```

## Estructura de Datos

### Producto
```typescript
interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}
```

### Item del Carrito
```typescript
interface CartItem {
  product: Product;
  quantity: number;
}
```

## Beneficios del Monorepo

- **Código Reutilizable**: Hooks, servicios y componentes compartidos entre apps
- **Tipado Compartido**: Interfaces TypeScript consistentes
- **Desarrollo Unificado**: Un solo repositorio para web y móvil
- **Gestión de Dependencias**: pnpm con aislamiento y deduplicación
- **CI/CD Optimizado**: Turbo Repo para builds incrementales
- **Consistencia**: Configuración ESLint y TypeScript compartida