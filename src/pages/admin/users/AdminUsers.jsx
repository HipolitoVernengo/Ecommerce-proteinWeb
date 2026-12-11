import axios from "axios";
import { useForm } from "react-hook-form";
import { URL_BASE, getAuthHeaders } from "../../../services/ProductServices";
import { useEffect, useState } from "react";
import "./AdminUsers.css";
import Swal from "sweetalert2";
import UserRow from "../../../components/user-row/UserRow";

export default function AdminUsers() {
    const {
        register,
        handleSubmit,
        setValue,
        getValues,
        formState: { errors, isValid },
        reset,
    } = useForm({ mode: "onChange" });

    const [users, setUsers] = useState([]);
    const [isEditing, setIsEditing] = useState(null);

    async function fetchUsers() {
        try {
            const response = await axios.get(`${URL_BASE}/users`, {
                headers: getAuthHeaders(),
            });
            setUsers(response.data.users || response.data || []);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        fetchUsers();
    }, []);

    async function onSubmitForm(data) {
        try {
            const formData = new FormData();
            formData.append("name", data.name);
            formData.append("surname", data.surname || "");
            formData.append("email", data.email);
            formData.append("role", data.role || "client");
            if (data.password) {
                formData.append("password", data.password);
            }
            if (data.date) {
                formData.append("birthDate", data.date);
            }
            if (data.country) {
                formData.append("country", data.country);
            }
            if (data.imageFile && data.imageFile[0]) {
                formData.append("image", data.imageFile[0]);
            }

            const headers = getAuthHeaders();

            if (isEditing) {
                await axios.put(`${URL_BASE}/users/${isEditing}`, formData, {
                    headers,
                });
                Swal.fire({
                    icon: "success",
                    title: "Usuario editado",
                    text: "El usuario se ha editado exitosamente",
                });
            } else {
                await axios.post(`${URL_BASE}/users`, formData, { headers });
                Swal.fire({
                    icon: "success",
                    title: "Usuario creado",
                    text: "El usuario se ha creado exitosamente",
                });
            }

            setIsEditing(null);
            fetchUsers();
            reset();
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: isEditing ? "Error al editar" : "Error al crear",
                text:
                    error.response?.data?.message ||
                    (isEditing
                        ? "Hubo un error al editar el usuario"
                        : "Hubo un error al crear el usuario"),
            });
        }
    }

    async function handleDelete(id) {
        try {
            const resultado = await Swal.fire({
                icon: "warning",
                title: "¿Estás seguro?",
                text: "No podrás revertir esta acción",
                showCancelButton: true,
                confirmButtonText: "Sí, eliminar",
                cancelButtonText: "Cancelar",
            });

            if (!resultado.isConfirmed) {
                return;
            }

            await axios.delete(`${URL_BASE}/users/${id}`, {
                headers: getAuthHeaders(),
            });

            Swal.fire({
                icon: "success",
                title: "Usuario eliminado",
                text: "El usuario ha sido eliminado exitosamente",
            });

            fetchUsers();
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Ocurrió un error al eliminar el usuario",
            });
        }
    }

    async function handleEdit(id) {
        try {
            const user = users.find((usuario) => (usuario._id || usuario.id) === id);

            if (user) {
                setValue("name", user.name);
                setValue("surname", user.surname || "");
                setValue("email", user.email);
                setValue("role", user.role || "client");
                setValue("password", "");
                setValue("confirmPassword", "");
                const dateStr = user.birthDate
                    ? new Date(user.birthDate).toISOString().split("T")[0]
                    : "";
                setValue("date", dateStr);
                setValue("country", user.country || "Argentina");
                setIsEditing(user._id || user.id);
            }
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Ocurrió un error al editar el usuario",
            });
        }
    }

    return (
        <div>
            <h2 className="bienvenida my-4 text-center">Panel de administración</h2>

            <div className="form-table-container">
                <div className="formulario-register">
                    <h2 className="title-register">Registro de usuarios</h2>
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
                                        value: 2,
                                        message: "El nombre debe tener como mínimo 2 caracteres",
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
                                {...register("surname")}
                            />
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
                            <label htmlFor="role">Rol</label>
                            <select id="role" {...register("role")}>
                                <option value="client">Cliente</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                        <div className="inputs">
                            <label htmlFor="avatar">Avatar (Cloudinary, opcional)</label>
                            <input
                                type="file"
                                id="avatar"
                                accept="image/*"
                                {...register("imageFile")}
                            />
                        </div>
                        <div className="inputs">
                            <label htmlFor="password">
                                Contraseña {isEditing ? "(opcional al editar)" : ""}
                            </label>
                            <input
                                type="password"
                                id="password"
                                {...register("password", {
                                    required: isEditing ? false : "Debe ingresar una contraseña",
                                    minLength: {
                                        value: 4,
                                        message: "Debe contener al menos 4 caracteres",
                                    },
                                })}
                            />
                            {errors.password && (
                                <p className="error">{errors.password.message}</p>
                            )}
                        </div>
                        <div className="inputs">
                            <label htmlFor="confirmPassword">Repetir contraseña</label>
                            <input
                                type="password"
                                id="confirmPassword"
                                {...register("confirmPassword", {
                                    required: isEditing ? false : "Debe repetir la contraseña",
                                    validate: (value) => {
                                        const pass = getValues("password");
                                        if (!pass && isEditing) return true;
                                        return value === pass || "Las contraseñas no coinciden";
                                    },
                                })}
                            />
                            {errors.confirmPassword && (
                                <p className="error">{errors.confirmPassword.message}</p>
                            )}
                        </div>
                        <div className="inputs">
                            <label htmlFor="date">Fecha de nacimiento</label>
                            <input type="date" id="date" {...register("date")} />
                        </div>
                        <div className="inputs">
                            <label htmlFor="country">País</label>
                            <select id="country" {...register("country")}>
                                <option value="Argentina">Argentina</option>
                                <option value="Mexico">México</option>
                                <option value="Perú">Perú</option>
                                <option value="Uruguay">Uruguay</option>
                                <option value="Chile">Chile</option>
                                <option value="Brasil">Brasil</option>
                            </select>
                        </div>
                        <div className="inputs button-register">
                            <button disabled={!isValid} className="btn-submit background">
                                {isEditing ? "Editar" : "Registrar usuario"}
                            </button>
                            {isEditing && (
                                <button
                                    type="button"
                                    className="btn btn-secondary mt-2"
                                    onClick={() => {
                                        setIsEditing(null);
                                        reset();
                                    }}
                                >
                                    Cancelar edición
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                <div className="table-container">
                    <table className="table table-striped">
                        <thead>
                            <tr>
                                <th>Nombre</th>
                                <th>Apellido</th>
                                <th>Email</th>
                                <th>Rol</th>
                                <th>Fecha nacimiento</th>
                                <th>País</th>
                                <th className="text-center">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <UserRow
                                    user={user}
                                    key={user._id || user.id}
                                    handleDelete={handleDelete}
                                    handleEdit={handleEdit}
                                />
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
