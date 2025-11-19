import {
  CLEAR_TASK,
  DELETE_TASK,
  ADD_TASK,
  TOGGLE_STARRED,
  EDIT_TASK,
  LOADING,
  FETCH_TASKS,
    TOGGLE_COMPLETE,
} from "./action";
export const reducer = (state, action) => {
  const newTasks = new Map(state.tasks);

  switch (action.type) {
    case CLEAR_TASK:
      newTasks.clear();
      break;

    case DELETE_TASK:
      newTasks.delete(action.payload.id);
      break;

    case TOGGLE_STARRED:
      const toggled = newTasks.get(action.payload);
      if (toggled)
        newTasks.set(action.payload, { ...toggled, starred: !toggled.starred });
      break;

    case ADD_TASK:
      const newTask = {
        id: Date.now(),
        text: action.payload.text,
        time: action.payload.time,
        starred: false,
        completed: false, // add this
      };
      newTasks.set(newTask.id, newTask);
      break;

    case EDIT_TASK:
      const taskToEdit = newTasks.get(action.payload.id);
      if (taskToEdit)
        newTasks.set(action.payload.id, {
          ...taskToEdit,
          ...action.payload.updatedData,
        });
      break;

    case FETCH_TASKS:
      newTasks.clear();
      action.payload.forEach(([id, task]) => newTasks.set(id, task));
      break;

    case TOGGLE_COMPLETE:
      const toggledTask = newTasks.get(action.payload);
      if (toggledTask) {
        newTasks.set(action.payload, {
          ...toggledTask,
          completed: !toggledTask.completed,
        });
      }
      break;

    case LOADING:
      return { ...state, loading: true };

    default:
      throw new Error(`no matching action type : ${action.type}`);
  }

  // Save tasks to local storage after any change
  localStorage.setItem("tasks", JSON.stringify(Array.from(newTasks.entries())));

  return {
    ...state,
    tasks: newTasks,
    loading: action.type === FETCH_TASKS ? false : state.loading,
  };
};
