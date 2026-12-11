import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import Swal from "sweetalert2";
import { URL_BASE } from "../../services/ProductServices";
import useAuth from "../../context/useAuth";
import "./Login.css";

export default function Login() {
    const {
        register,
        handleSubmit,
        formState: { errors, isValid },
    } = useForm({ mode: "onChange" });

    const navigate = useNavigate();
    const { login } = useAuth();

    async function onSubmitForm(data) {
        try {
            const response = await axios.post(`${URL_BASE}/users/login`, {
                email: data.email,
                password: data.password,
            });

            const { token, user } = response.data;
            login(user, token);

            await Swal.fire({
                icon: "success",
                title: "¡Bienvenido!",
                text: `Hola ${user.name}`,
                timer: 1500,
                showConfirmButton: false,
            });

            navigate("/");
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Error al iniciar sesión",
                text:
                    error.response?.data?.message ||
                    "Email o contraseña incorrectos",
            });
        }
    }

    return (
        <div className="formul-container">
            <div className="formul-login">
                <h2>INICIAR SESIÓN</h2>
                <form className="formul" onSubmit={handleSubmit(onSubmitForm)}>
                    <div className="inputs">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            type="email"
                            {...register("email", {
                                required: "Por favor ingrese su email",
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "Ingresá un email válido",
                                },
                            })}
                        />
                        {errors.email && <p className="error">{errors.email.message}</p>}
                    </div>
                    <div className="inputs">
                        <label htmlFor="password">Contraseña</label>
                        <input
                            id="password"
                            type="password"
                            {...register("password", {
                                required: "Por favor ingrese la contraseña",
                                minLength: {
                                    value: 4,
                                    message: "Debe incluir al menos 4 caracteres",
                                },
                            })}
                        />
                        {errors.password && <p className="error">{errors.password.message}</p>}
                    </div>
                    <div className="inputs">
                        <button disabled={!isValid} className="btn-submit background">
                            Iniciar sesión
                        </button>
                    </div>
                    <p style={{ textAlign: "center", marginTop: "0.75rem", color: "#fff" }}>
                        ¿No tenés cuenta?{" "}
                        <Link to="/register" style={{ color: "var(--accent-color)" }}>
                            Registrate
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
}
