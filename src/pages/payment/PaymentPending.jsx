import { Link } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/free-solid-svg-icons";
import "./PaymentResult.css";

export default function PaymentPending() {
    return (
        <div className="payment-result-container">
            <div className="payment-result-card">
                <FontAwesomeIcon icon={faClock} className="payment-icon pending" />
                <h2>Pago pendiente</h2>
                <p>Tu pago está pendiente de acreditación. Te notificaremos cuando se confirme.</p>
                <div className="payment-actions">
                    <Link to="/" className="payment-btn background">
                        Volver al inicio
                    </Link>
                    <Link to="/products" className="payment-btn outline">
                        Ver productos
                    </Link>
                </div>
            </div>
        </div>
    );
}
