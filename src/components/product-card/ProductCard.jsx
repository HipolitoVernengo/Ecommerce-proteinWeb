import { faBagShopping, faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./ProductCard.css";
import { Link } from "react-router";
import useOrder from "../../context/useOrder";

export default function ProductCard({ prod }) {
    const { addItemToCart } = useOrder();
    const productId = prod._id || prod.id;
    const categoryName = prod.category?.name || prod.category || "";

    return (
        <div className="card">
            <div className="card-header">
                <img src={prod.image} alt={prod.name} />
                <div className="ver-mas">
                    <Link to={`/product-detail/${productId}`}>
                        Ver más <FontAwesomeIcon icon={faMagnifyingGlass} />
                    </Link>
                </div>
            </div>
            <div className="card-body">
                <h2 className="card-title">{prod.name}</h2>
                <p className="category">{categoryName}</p>
                <div className="price-buy">
                    <p className="precio">${prod.price}</p>
                    <button className="buy" onClick={() => addItemToCart(prod)}>
                        Comprar <FontAwesomeIcon icon={faBagShopping} />
                    </button>
                </div>
            </div>
        </div>
    );
}
