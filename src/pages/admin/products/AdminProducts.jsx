import { useForm } from "react-hook-form";
import "./AdminProducts.css";
import axios from "axios";
import Swal from "sweetalert2";
import { useEffect, useState } from "react";
import ProductRow from "../../../components/product-row/ProductRow";
import {
    URL_BASE,
    getAuthHeaders,
    getCategories,
    createCategory,
} from "../../../services/ProductServices";

export default function AdminProducts() {
    const {
        register,
        handleSubmit,
        setValue,
        reset,
        formState: { errors, isValid },
    } = useForm({ mode: "onChange" });

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [newCategoryName, setNewCategoryName] = useState("");
    const [editingProductsId, setEditingProductsId] = useState(null);

    useEffect(() => {
        obtenerProducto();
        obtenerCategorias();
    }, []);

    async function obtenerCategorias() {
        try {
            const cats = await getCategories();
            setCategories(Array.isArray(cats) ? cats : []);
        } catch (error) {
            console.log(error);
        }
    }

    async function handleAddCategory() {
        if (!newCategoryName.trim()) return;
        try {
            await createCategory(newCategoryName.trim());
            setNewCategoryName("");
            await obtenerCategorias();
            Swal.fire({
                icon: "success",
                title: "Categoría creada",
                timer: 1200,
                showConfirmButton: false,
            });
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: error.response?.data?.message || "No se pudo crear la categoría",
            });
        }
    }

    async function onSubmitForm(data) {
        try {
            const formData = new FormData();
            formData.append("name", data.name);
            formData.append("description", data.description || "");
            formData.append("category", data.category);
            formData.append("price", data.price);
            formData.append("stock", data.stock);

            if (data.imageFile && data.imageFile[0]) {
                formData.append("image", data.imageFile[0]);
            } else if (data.imageUrl) {
                formData.append("image", data.imageUrl);
            }

            const headers = getAuthHeaders();

            if (editingProductsId) {
                await axios.put(`${URL_BASE}/products/${editingProductsId}`, formData, {
                    headers,
                });
                Swal.fire({
                    icon: "success",
                    title: "Producto editado",
                    text: "El producto se ha editado exitosamente",
                });
            } else {
                await axios.post(`${URL_BASE}/products`, formData, { headers });
                Swal.fire({
                    icon: "success",
                    title: "Producto creado",
                    text: "El producto se ha creado exitosamente",
                });
            }

            setEditingProductsId(null);
            reset();
            obtenerProducto();
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: editingProductsId ? "Error al editar" : "Error al crear",
                text:
                    error.response?.data?.message ||
                    (editingProductsId
                        ? "Hubo un error al editar el producto"
                        : "Hubo un error al crear el producto"),
            });
        }
    }

    async function obtenerProducto() {
        try {
            const response = await axios.get(`${URL_BASE}/products`);
            setProducts(response.data.products || response.data || []);
        } catch (error) {
            console.log(error);
        }
    }

    async function handleDelete(id) {
        try {
            const resultado = await Swal.fire({
                icon: "warning",
                title: "¿Estás seguro?",
                text: "No podrás revertir esto",
                showCancelButton: true,
                confirmButtonText: "Sí, eliminar",
                cancelButtonText: "Cancelar",
            });

            if (!resultado.isConfirmed) {
                return;
            }

            await axios.delete(`${URL_BASE}/products/${id}`, {
                headers: getAuthHeaders(),
            });

            Swal.fire({
                icon: "success",
                title: "Producto eliminado",
                text: `El producto ha sido eliminado exitosamente`,
            });

            obtenerProducto();
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Ocurrió un error al eliminar el producto",
            });
        }
    }

    async function handleEdit(id) {
        try {
            const productoEditar = products.find(
                (prod) => (prod._id || prod.id) === id
            );

            if (productoEditar) {
                setValue("imageUrl", productoEditar.image || "");
                setValue("name", productoEditar.name);
                setValue("description", productoEditar.description);
                setValue(
                    "category",
                    productoEditar.category?._id || productoEditar.category || ""
                );
                setValue("price", productoEditar.price);
                setValue("stock", productoEditar.stock);
                setEditingProductsId(productoEditar._id || productoEditar.id);
            }
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Ocurrió un error al editar el producto",
            });
        }
    }

    return (
        <div>
            <h2 className="bienvenida my-4 text-center">Panel de administración</h2>

            <div className="form-table-container">
                <form className="form-admin" onSubmit={handleSubmit(onSubmitForm)}>
                    <h3 className="text-center">Registro de productos</h3>
                    <div className="inputs-container">
                        <div className="form-input">
                            <label htmlFor="fotoProducto">Subir foto del producto (Cloudinary)</label>
                            <input
                                type="file"
                                id="fotoProducto"
                                accept="image/*"
                                {...register("imageFile")}
                                className="input-file"
                            />
                        </div>
                        <div className="form-input">
                            <label htmlFor="imageUrl">O URL de imagen (opcional)</label>
                            <input
                                type="url"
                                id="imageUrl"
                                placeholder="https://..."
                                {...register("imageUrl")}
                            />
                        </div>
                        <div className="form-input">
                            <label htmlFor="nombreProducto">Nombre</label>
                            <input
                                type="text"
                                id="nombreProducto"
                                placeholder="Nombre"
                                {...register("name", {
                                    required: "El nombre del producto es obligatorio",
                                    minLength: {
                                        value: 3,
                                        message: "El nombre debe contener al menos 3 caracteres",
                                    },
                                    maxLength: {
                                        value: 100,
                                        message: "El nombre no puede superar los 100 caracteres",
                                    },
                                })}
                            />
                            {errors.name && <p className="error">{errors.name.message}</p>}
                        </div>
                        <div className="form-input">
                            <label htmlFor="descripcionProducto">Descripción</label>
                            <input
                                type="text"
                                id="descripcionProducto"
                                {...register("description", {
                                    required: "La descripción es obligatoria",
                                    minLength: {
                                        value: 4,
                                        message: "Mínimo 4 caracteres",
                                    },
                                })}
                            />
                            {errors.description && (
                                <p className="error">{errors.description.message}</p>
                            )}
                        </div>
                        <div className="form-input">
                            <label htmlFor="category">Categoría</label>
                            <select
                                {...register("category", {
                                    required: "Debe seleccionar una categoría",
                                })}
                                id="category"
                            >
                                <option value="">Selecciona una categoría</option>
                                {categories.map((cat) => (
                                    <option key={cat._id} value={cat._id}>
                                        {cat.name}
                                    </option>
                                ))}
                            </select>
                            {errors.category && (
                                <p className="error">{errors.category.message}</p>
                            )}
                            <div style={{ display: "flex", gap: "6px", marginTop: "6px" }}>
                                <input
                                    type="text"
                                    placeholder="Nueva categoría..."
                                    value={newCategoryName}
                                    onChange={(e) => setNewCategoryName(e.target.value)}
                                    style={{ flex: 1 }}
                                />
                                <button
                                    type="button"
                                    className="background"
                                    onClick={handleAddCategory}
                                >
                                    +
                                </button>
                            </div>
                        </div>
                        <div className="form-input">
                            <label htmlFor="precioProducto">Precio</label>
                            <input
                                type="number"
                                id="precioProducto"
                                {...register("price", {
                                    valueAsNumber: true,
                                    required: "Debe ingresar un precio",
                                    min: { value: 0, message: "Debe ser mayor o igual a 0" },
                                })}
                                placeholder="$"
                            />
                            {errors.price && <p className="error">{errors.price.message}</p>}
                        </div>
                        <div className="form-input">
                            <label htmlFor="stockProducto">Stock</label>
                            <input
                                type="number"
                                id="stockProducto"
                                {...register("stock", {
                                    valueAsNumber: true,
                                    required: "Necesita ingresar un valor",
                                    min: { value: 0, message: "Debe ser mayor o igual a 0" },
                                })}
                            />
                            {errors.stock && <p className="error">{errors.stock.message}</p>}
                        </div>
                        <div className="form-input">
                            <button disabled={!isValid} className="btn-submit background mt-2">
                                {editingProductsId ? "Editar producto" : "Cargar producto"}
                            </button>
                            {editingProductsId && (
                                <button
                                    type="button"
                                    className="btn btn-secondary mt-2"
                                    onClick={() => {
                                        setEditingProductsId(null);
                                        reset();
                                    }}
                                >
                                    Cancelar edición
                                </button>
                            )}
                        </div>
                    </div>
                </form>

                <div className="table-container">
                    <table className="table table-striped">
                        <thead>
                            <tr>
                                <th>Imagen</th>
                                <th>Nombre</th>
                                <th>Descripción</th>
                                <th>Ingreso</th>
                                <th>Precio</th>
                                <th>Categoría</th>
                                <th>Stock</th>
                                <th className="text-center">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product) => (
                                <ProductRow
                                    key={product._id || product.id}
                                    prod={product}
                                    handleEdit={handleEdit}
                                    handleDelete={handleDelete}
                                />
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
