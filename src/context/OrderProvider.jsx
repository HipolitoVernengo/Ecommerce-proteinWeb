import { createContext, useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { URL_BASE, getAuthHeaders } from "../services/ProductServices";

const OrderContext = createContext();

const OrderProvider = ({ children }) => {
    const [order, setOrder] = useState(() => {
        try {
            const saved = localStorage.getItem("cart_order");
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });
    const [total, setTotal] = useState(0);
    const [count, setCount] = useState(0);
    const [isCartOpen, setIsCartOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem("cart_order", JSON.stringify(order));
        updateOrdersTotal();
    }, [order]);

    function updateOrdersTotal() {
        let totalAcumulado = 0;
        let totalItemsAcumulados = 0;

        for (const producto of order) {
            const cantidadDeEseProducto = Number(producto.quantity || 1);
            const subtotal = cantidadDeEseProducto * Number(producto.price || 0);

            totalAcumulado += subtotal;
            totalItemsAcumulados += cantidadDeEseProducto;
        }

        setTotal(totalAcumulado);
        setCount(totalItemsAcumulados);
    }

    function addItemToCart(product, quantityToAdd = 1) {
        if (!product) return;
        const productId = product._id || product.id;
        const qty = Math.max(1, Number(quantityToAdd) || 1);

        const existingIndex = order.findIndex(
            (item) => (item._id || item.id) === productId
        );

        if (existingIndex >= 0) {
            const copiaOrder = structuredClone(order);
            const producto = copiaOrder[existingIndex];
            const maxStock = producto.stock > 0 ? producto.stock : Infinity;
            producto.quantity = Math.min(producto.quantity + qty, maxStock);
            setOrder(copiaOrder);
        } else {
            const maxStock = product.stock > 0 ? product.stock : Infinity;
            const newItem = {
                ...product,
                id: productId,
                quantity: Math.min(qty, maxStock),
            };
            setOrder([...order, newItem]);
        }
    }

    function removeItemFromCart(itemId) {
        const filteredOrder = order.filter(
            (item) => (item._id || item.id) !== itemId
        );
        setOrder(filteredOrder);
    }

    function clearCart() {
        setOrder([]);
        setCount(0);
        setTotal(0);
    }

    async function createOrder() {
        const token = localStorage.getItem("token");
        if (!token) {
            await Swal.fire({
                icon: "warning",
                title: "Iniciá sesión",
                text: "Debés iniciar sesión para finalizar la compra",
            });
            window.location.href = "/login";
            return null;
        }

        if (order.length === 0) {
            await Swal.fire({
                icon: "info",
                title: "Carrito vacío",
                text: "Agregá productos antes de finalizar la compra",
            });
            return null;
        }

        try {
            const orderPayload = {
                items: order.map((item) => ({
                    productId: item._id || item.id,
                    name: item.name,
                    price: Number(item.price),
                    quantity: Number(item.quantity),
                })),
                total,
            };

            const response = await axios.post(`${URL_BASE}/orders`, orderPayload, {
                headers: getAuthHeaders(),
            });

            clearCart();
            setIsCartOpen(false);

            await Swal.fire({
                icon: "success",
                title: "¡Compra realizada!",
                text: "Tu orden fue registrada exitosamente",
            });

            return response.data.order;
        } catch (error) {
            console.error(error);
            Swal.fire({
                icon: "error",
                title: "Error al crear la orden",
                text: error.response?.data?.message || "No se pudo procesar tu orden",
            });
            return null;
        }
    }

    async function checkout() {
        const token = localStorage.getItem("token");
        if (!token) {
            await Swal.fire({
                icon: "warning",
                title: "Iniciá sesión",
                text: "Debés iniciar sesión para pagar con MercadoPago",
            });
            window.location.href = "/login";
            return;
        }

        if (order.length === 0) {
            await Swal.fire({
                icon: "info",
                title: "Carrito vacío",
                text: "Agregá productos antes de continuar al pago",
            });
            return;
        }

        try {
            const items = order.map((item) => ({
                title: item.name,
                quantity: Number(item.quantity),
                unit_price: Number(item.price),
                currency_id: "ARS",
            }));

            const response = await axios.post(
                `${URL_BASE}/payments/create-preference`,
                { items },
                { headers: getAuthHeaders() }
            );

            const redirectUrl = response.data.init_point || response.data.sandbox_init_point;
            if (redirectUrl) {
                window.location.href = redirectUrl;
            } else {
                throw new Error("No se recibió URL de pago");
            }
        } catch (error) {
            console.error(error);
            Swal.fire({
                icon: "error",
                title: "Error en el pago",
                text:
                    error.response?.data?.message ||
                    "No se pudo iniciar el pago con MercadoPago",
            });
        }
    }

    return (
        <OrderContext.Provider
            value={{
                order,
                count,
                total,
                addItemToCart,
                removeItemFromCart,
                clearCart,
                createOrder,
                checkout,
                // Aliases para compatibilidad con componentes existentes
                totalItems: count,
                addToOrder: addItemToCart,
                removeOrder: removeItemFromCart,
                isCartOpen,
                setIsCartOpen,
                openCart: () => setIsCartOpen(true),
                closeCart: () => setIsCartOpen(false),
                toggleCart: () => setIsCartOpen((prev) => !prev),
            }}
        >
            {children}
        </OrderContext.Provider>
    );
};

export { OrderProvider, OrderContext };
