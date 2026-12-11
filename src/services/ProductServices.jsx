import axios from "axios";

export const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";
export const URL_BASE = `${BACKEND_URL}/api`;

export function getAuthHeaders() {
    const token = localStorage.getItem("token");
    return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function getProducts(category = "") {
    const url = category
        ? `${URL_BASE}/products?category=${encodeURIComponent(category)}`
        : `${URL_BASE}/products`;
    const response = await axios.get(url);
    return response.data.products || response.data;
}

export async function getProductsById(id) {
    const response = await axios.get(`${URL_BASE}/products/${id}`);
    return response.data.product || response.data;
}

export async function getCategories() {
    const response = await axios.get(`${URL_BASE}/categories`);
    return response.data.categories || response.data;
}

export async function createCategory(name) {
    const response = await axios.post(
        `${URL_BASE}/categories`,
        { name },
        { headers: getAuthHeaders() }
    );
    return response.data.category || response.data;
}

export async function getUsers() {
    const response = await axios.get(`${URL_BASE}/users`, {
        headers: getAuthHeaders(),
    });
    return response.data.users || response.data;
}

export async function getUserByid(id) {
    const response = await axios.get(`${URL_BASE}/users/${id}`, {
        headers: getAuthHeaders(),
    });
    return response.data.user || response.data;
}
