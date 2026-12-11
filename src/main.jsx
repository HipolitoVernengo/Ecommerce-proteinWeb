import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import { OrderProvider } from "./context/OrderProvider.jsx";
import { AuthProvider } from "./context/AuthProvider.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <AuthProvider>
                <OrderProvider>
                    <App />
                </OrderProvider>
            </AuthProvider>
        </BrowserRouter>
    </StrictMode>
);
