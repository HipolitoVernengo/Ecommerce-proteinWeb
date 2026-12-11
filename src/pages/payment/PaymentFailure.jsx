import { Link } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleXmark } from "@fortawesome/free-solid-svg-icons";
import "./PaymentResult.css";

export default function PaymentFailure() {
    return (
        <div className="payment-result-container">
            <div className="payment-result-card">
                <FontAwesomeIcon icon={faCircleXmark} className="payment-icon failure" />
                <h2>Pago rechazado</h2>
                <p>No se pudo completar tu pago. Podés intentarlo nuevamente desde tu carrito.</p>
                <div className="payment-actions">
                    <Link to="/products" className="payment-btn background">
                        Ver productos
                    </Link>
                    <Link to="/" className="payment-btn outline">
                        Volver al inicio
                    </Link>
                </div>
            </div>
        </div>
    );
}
