import { faPencil, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function UserRow({ user, handleDelete, handleEdit }) {
    const userId = user._id || user.id;
    const birthDate = user.birthDate || user.date;
    const formattedDate = birthDate
        ? new Date(birthDate).toLocaleDateString()
        : "-";

    return (
        <tr className="align-middle">
            <td>{user.name}</td>
            <td>{user.surname || "-"}</td>
            <td>{user.email}</td>
            <td>{user.role || "client"}</td>
            <td>{formattedDate}</td>
            <td>{user.country || user.province || "-"}</td>
            <td>
                <div className="buttons-table">
                    <button
                        className="editButton"
                        onClick={() => handleEdit(userId)}
                    >
                        <FontAwesomeIcon icon={faPencil} />
                    </button>
                    <button
                        className="deleteButton"
                        onClick={() => handleDelete(userId)}
                    >
                        <FontAwesomeIcon icon={faTrash} />
                    </button>
                </div>
            </td>
        </tr>
    );
}
