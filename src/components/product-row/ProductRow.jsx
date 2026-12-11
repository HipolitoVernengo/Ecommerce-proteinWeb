import { faPencil, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function ProductRow({ prod, handleEdit, handleDelete }) {
    const productId = prod._id || prod.id;
    const categoryName = prod.category?.name || prod.category || "-";
    const formattedDate = prod.createdAt
        ? new Date(prod.createdAt).toLocaleDateString()
        : "-";

    return (
        <tr className="align-middle">
            <td>
                <img
                    className="img-table-admin"
                    src={prod.image}
                    alt={prod.name}
                />
            </td>
            <td>{prod.name}</td>
            <td>{prod.description}</td>
            <td>{formattedDate}</td>
            <td>{`$ ${prod.price}`}</td>
            <td>{categoryName}</td>
            <td>{prod.stock}</td>
            <td>
                <div className="buttons-table">
                    <button
                        className="editButton"
                        onClick={() => handleEdit(productId)}
                    >
                        <FontAwesomeIcon icon={faPencil} />
                    </button>
                    <button
                        className="deleteButton"
                        onClick={() => handleDelete(productId)}
                    >
                        <FontAwesomeIcon icon={faTrash} />
                    </button>
                </div>
            </td>
        </tr>
    );
}
