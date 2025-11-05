import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { faPenToSquare } from "@fortawesome/free-solid-svg-icons";

const TaskList = (props) => {
  const {
    items,
    strikeText,
    handleEditedName,
    handleTick,
    handleCancel,
    handleEdit,
    handleDelete,
  } = props;

  return (
    <li className="tasks">
      <div className="checkbox-value">
        <input
          type="checkbox"
          onChange={() => strikeText(items.id)}
          checked={items.isChecked}
        />
        {items.isEditable ? (
          <input
            type="text"
            onChange={(e) => handleEditedName(e, items.id)}
            value={items.editedName}
            onKeyDown={(e) =>
              e.key === "Enter"
                ? handleTick(items.id, items.editedName, e)
                : null
            }
            className="task-edit-input"
            autoFocus
          />
        ) : (
          <span className={items.isChecked ? "strike" : "not-strike"}>
            {items.taskName}
          </span>
        )}
      </div>
      {items.isEditable ? (
        <>
          <button onClick={() => handleTick(items.id, items.editedName)}>
            <FontAwesomeIcon icon={faCheck} />
          </button>
          <button
            className="cancel-button"
            onClick={() => handleCancel(items.id)}
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </>
      ) : (
        <div>
          <span
            className="edit-button"
            onClick={() => handleEdit(items.id, items.taskName)}
          >
            <FontAwesomeIcon icon={faPenToSquare} />
          </span>{" "}
          <span className="delete-btn" onClick={() => handleDelete(items.id)}>
            <FontAwesomeIcon icon={faXmark} />
          </span>
        </div>
      )}
    </li>
  );
};

export default TaskList;
