# Protein Web — Frontend

## Descripción

Protein Web es una tienda online de suplementos deportivos construida con React y Vite. Permite explorar productos, filtrar por categorías, gestionar un carrito de compras global, autenticarse con JWT, administrar productos y usuarios (para rol `admin`), y realizar pagos mediante MercadoPago Checkout Pro.

## Tecnologías utilizadas

- React + Vite
- React Router
- React Hook Form
- Axios
- SweetAlert2
- Font Awesome

## Variables de entorno

Creá un archivo `.env` en la raíz de `ecommerce-frontend` con la URL del backend:

```env
VITE_BACKEND_URL=http://localhost:3000
```

## Clonar e instalar

Requisitos: tener Node.js y npm instalados.

```bash
git clone https://github.com/HipolitoVernengo/Ecommerce-proteinWeb.git
cd ecommerce-frontend
npm install
npm run dev
```

Vite mostrará en la terminal la dirección local para abrir la aplicación en el navegador.
