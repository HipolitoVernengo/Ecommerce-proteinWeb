import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faXmark } from "@fortawesome/free-solid-svg-icons";
import useOrder from "../../context/useOrder";
import "./Order.css";

export default function Order({ behavior }) {
    const {
        order,
        total,
        count,
        removeItemFromCart,
        clearCart,
        createOrder,
        checkout,
        isCartOpen,
        closeCart,
    } = useOrder();

    return (
        <aside
            className={`order-container ${behavior} ${isCartOpen ? "active" : ""}`}
            aria-label="Carrito de compras"
        >
            <div className="order-header">
                <div>
                    <h2>Tu Carrito ({count})</h2>
                </div>
                <button
                    type="button"
                    className="close-cart-btn"
                    onClick={closeCart}
                    aria-label="Cerrar carrito"
                >
                    <FontAwesomeIcon icon={faXmark} />
                </button>
            </div>

            {order.length === 0 ? (
                <p className="empty-cart-msg">Tu carrito está vacío.</p>
            ) : (
                <>
                    <div className="order-items-list">
                        {order.map((item) => {
                            const itemId = item._id || item.id;
                            const subtotal = Number(item.price) * Number(item.quantity);
                            return (
                                <div className="cart-item-row" key={itemId}>
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="table-image"
                                    />
                                    <div className="cart-item-info">
                                        <h4>{item.name}</h4>
                                        <p>
                                            ${item.price} x {item.quantity}
                                        </p>
                                        <p className="cart-item-subtotal">
                                            Subtotal: ${subtotal}
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        className="remove-item-btn"
                                        onClick={() => removeItemFromCart(itemId)}
                                        aria-label={`Eliminar ${item.name}`}
                                    >
                                        <FontAwesomeIcon icon={faTrash} />
                                    </button>
                                </div>
                            );
                        })}
                    </div>

                    <div className="order-footer">
                        <div className="order-total-row">
                            <span>Total general:</span>
                            <strong>${total}</strong>
                        </div>
                        <div className="order-actions">
                            <button
                                type="button"
                                className="btn-cart-primary"
                                onClick={createOrder}
                            >
                                Finalizar compra
                            </button>
                            <button
                                type="button"
                                className="btn-cart-mp"
                                onClick={checkout}
                            >
                                Pagar con MercadoPago
                            </button>
                            <button
                                type="button"
                                className="btn-cart-clear"
                                onClick={clearCart}
                            >
                                Vaciar carrito
                            </button>
                        </div>
                    </div>
                </>
            )}
        </aside>
    );
}
