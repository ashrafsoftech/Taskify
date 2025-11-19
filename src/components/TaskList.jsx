import { useGlobalContext } from "../context/TaskContext";
import { Trash2, StarOff } from "lucide-react";
import { FaStar } from "react-icons/fa";
import { memo } from "react";

export const TaskList = memo(
  ({ id, text, time, starred, toggleModal, completed }) => {
    const { deleteTask, toggleStarred, setEditingTask, toggleComplete } =
      useGlobalContext();

    return (
      <section className="taskList">
        <input
          type="checkbox"
          checked={completed || false}
          onChange={() => toggleComplete(id)}
        />
        <div className="info">
          <h4>{text}</h4>
          <p>{time}</p>
        </div>
        <div className="task-buttons">
          <button
            className="tbtn"
            onClick={() => {
              setEditingTask({ id, text, time });
              toggleModal();
            }}
          >
            edit
          </button>
          <button className="tbtn" onClick={() => deleteTask(id)}>
            <Trash2 />
          </button>
          <button
            className={starred ? "tbtn starred" : "tbtn"}
            onClick={() => toggleStarred(id)}
          >
            {starred ? <FaStar /> : <StarOff />}
          </button>
        </div>
      </section>
    );
  }
);
