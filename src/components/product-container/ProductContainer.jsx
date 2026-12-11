import { useEffect, useState } from "react";
import ProductCard from "../product-card/ProductCard";
import { getProducts } from "../../services/ProductServices";
import "./ProductContainer.css";

export default function ProductContainer({ selectedCategory = "" }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [errorMsg, setErrorMsg] = useState("");

    useEffect(() => {
        let cancelled = false;

        async function loadProducts() {
            setLoading(true);
            setErrorMsg("");
            try {
                const fetchedProducts = await getProducts(selectedCategory);
                if (!cancelled) {
                    setProducts(Array.isArray(fetchedProducts) ? fetchedProducts : []);
                }
            } catch (error) {
                console.error("Error al obtener productos:", error);
                if (!cancelled) {
                    setErrorMsg(
                        "No se pudieron cargar los productos. Verificá que el servidor backend esté corriendo en http://localhost:3000."
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadProducts();
        return () => {
            cancelled = true;
        };
    }, [selectedCategory]);

    if (loading) {
        return <p className="text-center my-4">Cargando productos...</p>;
    }

    if (errorMsg) {
        return <p className="text-center my-4 text-danger">{errorMsg}</p>;
    }

    if (products.length === 0) {
        return <p className="text-center my-4">No hay productos disponibles.</p>;
    }

    return (
        <div className="products">
            {products.map((prod) => (
                <ProductCard key={prod._id || prod.id} prod={prod} />
            ))}
        </div>
    );
}
