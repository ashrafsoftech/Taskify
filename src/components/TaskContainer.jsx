import { TaskInput } from "./TaskInput";
import { TaskList } from "./TaskList";
import { EmptyState } from "./EmptyState";
import { useGlobalContext } from "../context/TaskContext";
import { Modal } from "./Modal";

export const TaskContainer = () => {
  const { loading, tasks, clearTask, toggleModal, filteredTasks } =
    useGlobalContext();

  if (loading) {
    return (
      <section className="task">
        <div className="loading"></div>
      </section>
    );
  }

  // Use filteredTasks if searching, otherwise use full task list
  const todoArray = (
    filteredTasks.length ? filteredTasks : Array.from(tasks.values())
  ).map((task) => ({
    ...task,
    completed: task.completed || false, // ensure completed always exists
  }));

  return (
    <section className="task">
      <div>
        <TaskInput />
      </div>

      <Modal />

      <div>
        {todoArray.length === 0 ? (
          <EmptyState />
        ) : (
          todoArray.map((item) => (
            <TaskList
              key={item.id}
              {...item}
              completed={item.completed || false} // pass completed explicitly
              toggleModal={toggleModal}
            />
          ))
        )}
      </div>

      <div
        className={todoArray.length === 0 ? "no-display" : "clear-btn"}
        
      >
        <button className="btn" onClick={clearTask}>clear tasks</button>
      </div>
    </section>
  );
};
