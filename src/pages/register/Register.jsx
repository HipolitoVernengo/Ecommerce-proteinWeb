import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import "./Register.css";
import axios from "axios";
import { URL_BASE } from "../../services/ProductServices";
import Swal from "sweetalert2";

export default function Register() {
    const {
        register,
        handleSubmit,
        getValues,
        formState: { errors, isValid },
        reset,
    } = useForm({ mode: "onBlur" });

    const navigate = useNavigate();

    async function onSubmitForm(data) {
        try {
            const payload = {
                name: data.name,
                surname: data.surname,
                email: data.email,
                password: data.password,
                birthDate: data.date,
                country: data.country,
            };

            await axios.post(`${URL_BASE}/users`, payload);

            await Swal.fire({
                icon: "success",
                title: "Usuario creado",
                text: "El usuario se ha creado correctamente. Ya podés iniciar sesión.",
            });

            reset();
            navigate("/login");
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Ocurrió un error",
                text:
                    error.response?.data?.message ||
                    "Ocurrió un error al registrarse, verifica e intenta nuevamente",
            });
        }
    }

    return (
        <div className="form-container">
            <div className="formulario-register my-4">
                <h2 className="title-register">CREAR NUEVA CUENTA</h2>
                <form className="formulario" onSubmit={handleSubmit(onSubmitForm)}>
                    <div className="inputs">
                        <label htmlFor="username">Nombre completo</label>
                        <input
                            type="text"
                            id="username"
                            placeholder="John doe"
                            {...register("name", {
                                required: "Debe ingresar un nombre",
                                minLength: {
                                    value: 3,
                                    message: "El nombre debe tener como mínimo 3 caracteres",
                                },
                            })}
                        />
                        {errors.name && <p className="error">{errors.name.message}</p>}
                    </div>
                    <div className="inputs">
                        <label htmlFor="surname">Apellido</label>
                        <input
                            type="text"
                            id="surname"
                            placeholder="Doe"
                            {...register("surname", {
                                required: "Debe ingresar su apellido",
                                minLength: {
                                    value: 3,
                                    message: "El apellido debe tener como mínimo 3 caracteres",
                                },
                            })}
                        />
                        {errors.surname && <p className="error">{errors.surname.message}</p>}
                    </div>
                    <div className="inputs">
                        <label htmlFor="email">Correo electrónico</label>
                        <input
                            type="email"
                            id="email"
                            placeholder="correo@correo.com"
                            {...register("email", {
                                required: "Debe ingresar un email válido",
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
                            type="password"
                            id="password"
                            {...register("password", {
                                required: "Debe ingresar una contraseña",
                                minLength: {
                                    value: 4,
                                    message: "Debe contener al menos 4 caracteres",
                                },
                            })}
                        />
                        {errors.password && <p className="error">{errors.password.message}</p>}
                    </div>
                    <div className="inputs">
                        <label htmlFor="confirmPassword">Repetir contraseña</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            {...register("confirmPassword", {
                                required: "Debe repetir la contraseña",
                                validate: (value) =>
                                    value === getValues("password") ||
                                    "Las contraseñas no coinciden",
                            })}
                        />
                        {errors.confirmPassword && (
                            <p className="error">{errors.confirmPassword.message}</p>
                        )}
                    </div>
                    <div className="inputs">
                        <label htmlFor="date">Fecha de nacimiento</label>
                        <input
                            type="date"
                            id="date"
                            {...register("date", {
                                required: "Debe ingresar su fecha de nacimiento",
                            })}
                        />
                        {errors.date && <p className="error">{errors.date.message}</p>}
                    </div>
                    <div className="inputs">
                        <label htmlFor="country">País</label>
                        <select
                            id="country"
                            {...register("country", { required: "Debe seleccionar un país" })}
                        >
                            <option value="Argentina">Argentina</option>
                            <option value="Mexico">México</option>
                            <option value="Perú">Perú</option>
                            <option value="Uruguay">Uruguay</option>
                            <option value="Chile">Chile</option>
                            <option value="Brasil">Brasil</option>
                        </select>
                        {errors.country && <p className="error">{errors.country.message}</p>}
                    </div>
                    <div className="inputs button-register">
                        <button disabled={!isValid} className="btn-submit background">
                            Registrarse
                        </button>
                    </div>
                    <p style={{ textAlign: "center", marginTop: "0.75rem", color: "#fff" }}>
                        ¿Ya tenés cuenta?{" "}
                        <Link to="/login" style={{ color: "var(--accent-color)" }}>
                            Iniciá sesión
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
}
