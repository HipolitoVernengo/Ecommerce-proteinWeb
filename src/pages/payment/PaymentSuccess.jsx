import { useEffect } from "react";
import { Link, useSearchParams } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import useOrder from "../../context/useOrder";
import "./PaymentResult.css";

export default function PaymentSuccess() {
    const [searchParams] = useSearchParams();
    const { clearCart } = useOrder();
    const paymentId = searchParams.get("payment_id");

    useEffect(() => {
        clearCart();
    }, []);

    return (
        <div className="payment-result-container">
            <div className="payment-result-card">
                <FontAwesomeIcon icon={faCircleCheck} className="payment-icon success" />
                <h2>¡Pago aprobado!</h2>
                <p>Tu compra fue procesada correctamente a través de MercadoPago.</p>
                {paymentId && <p>ID de pago: <strong>{paymentId}</strong></p>}
                <div className="payment-actions">
                    <Link to="/" className="payment-btn background">
                        Volver al inicio
                    </Link>
                    <Link to="/products" className="payment-btn outline">
                        Seguir comprando
                    </Link>
                </div>
            </div>
        </div>
    );
}
