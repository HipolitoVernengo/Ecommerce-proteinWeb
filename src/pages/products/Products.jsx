import { useEffect, useState } from "react";
import ProductContainer from "../../components/product-container/ProductContainer";
import { getCategories } from "../../services/ProductServices";

export default function Products() {
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("");

    useEffect(() => {
        async function fetchCategories() {
            try {
                const cats = await getCategories();
                setCategories(Array.isArray(cats) ? cats : []);
            } catch (error) {
                console.error("Error al obtener categorías:", error);
            }
        }
        fetchCategories();
    }, []);

    return (
        <div>
            <h2 className="text-center my-4">Productos disponibles</h2>
            <div className="products-category-container">
                <aside className="category-section">
                    <div className="category-container">
                        <p className="category-title">Categorías</p>
                        <ul className="category-list">
                            <li>
                                <button
                                    type="button"
                                    className="category-link w-100"
                                    style={{
                                        backgroundColor:
                                            selectedCategory === ""
                                                ? "var(--accent-color)"
                                                : undefined,
                                        cursor: "pointer",
                                    }}
                                    onClick={() => setSelectedCategory("")}
                                >
                                    Todas
                                </button>
                            </li>
                            {categories.map((cat) => (
                                <li key={cat._id}>
                                    <button
                                        type="button"
                                        className="category-link w-100"
                                        style={{
                                            backgroundColor:
                                                selectedCategory === cat._id
                                                    ? "var(--accent-color)"
                                                    : undefined,
                                            cursor: "pointer",
                                        }}
                                        onClick={() => setSelectedCategory(cat._id)}
                                    >
                                        {cat.name}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </aside>
                <section className="product-section">
                    <ProductContainer selectedCategory={selectedCategory} />
                </section>
            </div>
        </div>
    );
}
