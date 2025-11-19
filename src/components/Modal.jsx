import { useState, useEffect } from "react";
import { FaTimes } from "react-icons/fa";
import { useGlobalContext } from "../context/TaskContext";

export const Modal = () => {
  const {
    isModalOpen,
    toggleModal,
    addTask,
    editingTask,
    setEditingTask,
    editTask,
  } = useGlobalContext();

  const [text, setText] = useState("");
  const [time, setTime] = useState("");
  const [error, setError] = useState({ text: "", time: "" });

  useEffect(() => {
    if (editingTask) {
      setText(editingTask.text || "");
      setTime(editingTask.time || "");
    } else {
      // Clear fields when switching from edit → add
      setText("");
      setTime("");
    }
  }, [editingTask]);

  if (!isModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    let valid = true;
    const newError = { text: "", time: "" };

    if (!text.trim()) {
      newError.text = "Task name is required";
      valid = false;
    }
    if (!time) {
      newError.time = "Please select a time";
      valid = false;
    }

    setError(newError);
    if (!valid) return;

    if (editingTask && editingTask.id) {
      editTask(editingTask.id, { text, time });
      setEditingTask(null);
    } else {
      addTask(text, time, new Date().toISOString());
    }

    setText("");
    setTime("");
    toggleModal();
  };

  return (
    <div className={isModalOpen ? "modal-overlay show-modal" : "modal-overlay"}>
      <div className="modal-container">
        <button
          className="close-modal-btn"
          onClick={() => {
            toggleModal();
            setEditingTask(null);
            setText("");
            setTime("");
          }}
        >
          <FaTimes />
        </button>

        <h3>{editingTask ? "Edit Task" : "Add New Task"}</h3>

        <form onSubmit={handleSubmit}>
          <div className="form-control">
            <label>Task :</label>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter task..."
            />
            {error.text && <p className="error-text">{error.text}</p>}
          </div>

          <div className="form-control">
            <label>Time :</label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
            {error.time && <p className="error-text">{error.time}</p>}
          </div>

          <button type="submit" className="btn">
            {editingTask ? "Save" : "Add"}
          </button>
        </form>
      </div>
    </div>
  );
};
