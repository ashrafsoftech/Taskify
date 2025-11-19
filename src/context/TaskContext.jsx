import {
  useContext,
  useReducer,
  createContext,
  useState,
  useMemo,
  useEffect,
} from "react";
import {
  CLEAR_TASK,
  DELETE_TASK,
  ADD_TASK,
  TOGGLE_STARRED,
  EDIT_TASK,
  TOGGLE_COMPLETE,
} from "../hooks/action";
import { reducer } from "../hooks/useTaskReducer";

const AppContext = createContext();
export const useGlobalContext = () => useContext(AppContext);

const initialState = {
  loading: false,
  tasks: new Map(JSON.parse(localStorage.getItem("tasks") || "[]")),
};

export const AppProvider = ({ children }) => {
  //----------- USEREDUCER -----------//
  const [state, dispatch] = useReducer(reducer, initialState);

  const clearTask = () => dispatch({ type: CLEAR_TASK });
  const deleteTask = (id) => dispatch({ type: DELETE_TASK, payload: { id } });
  const toggleStarred = (id) => dispatch({ type: TOGGLE_STARRED, payload: id });
  const addTask = (text, time, dateTime) =>
    dispatch({ type: ADD_TASK, payload: { text, time, dateTime } });
  const editTask = (id, updatedData) =>
    dispatch({ type: EDIT_TASK, payload: { id, updatedData } });
  const toggleComplete = (id) => {
    dispatch({ type: TOGGLE_COMPLETE, payload: id });
  };

  //----------- USESTATE -----------//
  const [darkMode, setDarkMode] = useState(
    JSON.parse(localStorage.getItem("darkMode")) || false
  );
  const toggleTheme = () => {
    setDarkMode((prev) => {
      const newValue = !prev;
      localStorage.setItem("darkMode", JSON.stringify(newValue));
      return newValue;
    });
  };

  const [showSplash, setShowSplash] = useState(true);
  const [editingTask, setEditingTask] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen((prev) => !prev);

  const [searchQuery, setSearchQuery] = useState("");

  const [sortBy, setSortBy] = useState("default");
  const [sortOrder, setSortOrder] = useState("descending");

  // ----------- USEMEMO -----------//

  const filteredTasks = useMemo(() => {
    let list = Array.from(state.tasks.values());

    // FILTER
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter((task) => task.text.toLowerCase().includes(q));
    }

    // DEFAULT (insertion order)
    if (sortBy === "default") {
      return list;
    }

    // NAME
    if (sortBy === "name") {
      list.sort((a, b) =>
        sortOrder === "ascending"
          ? a.text.localeCompare(b.text)
          : b.text.localeCompare(a.text)
      );
    }

    // COMPLETED FIRST
    if (sortBy === "completed") {
      list.sort((a, b) => {
        return sortOrder === "ascending"
          ? Number(b.completed) - Number(a.completed) // completed → incompleted
          : Number(a.completed) - Number(b.completed); // incompleted → completed
      });
    }

    // INCOMPLETED FIRST
    if (sortBy === "incompleted") {
      list.sort((a, b) => {
        return sortOrder === "ascending"
          ? Number(a.completed) - Number(b.completed) // incompleted → completed
          : Number(b.completed) - Number(a.completed); // completed → incompleted
      });
    }

    return list;
  }, [state.tasks, searchQuery, sortBy, sortOrder]);

  return (
    <AppContext.Provider
      value={{
        ...state,
        clearTask,
        deleteTask,
        darkMode,
        toggleTheme,
        toggleStarred,
        addTask,
        isModalOpen,
        toggleModal,
        editingTask,
        editTask,
        setEditingTask,
        searchQuery,
        setSearchQuery,
        toggleComplete,
        showSplash,
        setShowSplash,
        setSortBy,
        setSortOrder,
        filteredTasks,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
