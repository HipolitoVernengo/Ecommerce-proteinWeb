import { useParams } from "react-router";
import "./ProductDetail.css";
import { useEffect, useState } from "react";
import { getProductsById } from "../../services/ProductServices";
import Swal from "sweetalert2";
import useOrder from "../../context/useOrder";

export default function ProductDetail() {
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);

    const { addItemToCart } = useOrder();
    const { id } = useParams();

    useEffect(() => {
        getProductById();
    }, [id]);

    async function getProductById() {
        try {
            const fetchedProduct = await getProductsById(id);
            setProduct(fetchedProduct);
        } catch (error) {
            Swal.fire({
                title: "Error",
                text: "Error al obtener el producto",
                icon: "error",
            });
        }
    }

    return (
        <div className="product-detail">
            <div className="product-img">
                <img src={product?.image} alt={product?.name} />
            </div>
            <div className="product-info">
                <h3 className="name-product">{product?.name}</h3>
                <p className="price">$ {product?.price}</p>
                {product?.category?.name && (
                    <p style={{ color: "var(--accent-color)", fontWeight: 600 }}>
                        Categoría: {product.category.name}
                    </p>
                )}
                <p className="product-feature">{product?.description}</p>
                <div className="cantidad-agregar">
                    <div className="cantidad">
                        <input
                            type="number"
                            min={1}
                            max={product?.stock || 99}
                            value={quantity}
                            onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                        />
                    </div>
                    <div className="agregar">
                        <button
                            className="btn background"
                            onClick={() => addItemToCart(product, quantity)}
                        >
                            Agregar al carrito
                        </button>
                    </div>
                </div>
                <div className="promos">
                    <h5>Promociones</h5>
                    <ul className="promo-list">
                        <li className="promo-item">-5% pagando en efectivo en tiendas</li>
                        <li className="promo-item">-5% pagando con transferencia</li>
                        <li className="promo-item">
                            Crédito o débito en 3 cuotas sin intereses
                        </li>
                        <li className="promo-item">Dinero disponible en Mercado Pago</li>
                        <li className="promo-item">Código QR en nuestras tiendas</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
