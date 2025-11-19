import { FaSearch } from "react-icons/fa";
import { ListFilter } from "lucide-react";
import { useGlobalContext } from "../context/TaskContext";
import { useState, useRef, useEffect, useCallback } from "react";

export const TaskInput = () => {
  const { searchQuery, setSearchQuery, toggleModal, setSortBy, setSortOrder } =
    useGlobalContext();

  const [open, setOpen] = useState(false);
  const [showOrder, setShowOrder] = useState(false);

  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  const handleClickOutside = useCallback(
    (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
        setShowOrder(false);
      }
    },
    [dropdownRef]
  );

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [handleClickOutside]);

  return (
    <div className="task-input">
      <div className="task-center">
        <div className="input-wrapper">
          <input
            type="text"
            className="search-input"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="search" onClick={() => console.log("search")}>
            <FaSearch />
          </button>

          {/* Filter Icon */}
          <div className="relative" ref={dropdownRef}>
            <button onClick={() => setOpen((prev) => !prev)} className="filter">
              <ListFilter />
            </button>

            {open && (
              <div className="filter-sub-container">
                {/* default */}
                <div
                  className="filter-sub-item"
                  onClick={() => {
                    setSortBy("default");
                    setOpen(false);
                  }}
                >
                  Default
                </div>
                {/* name */}
                <div
                  className="filter-sub-item"
                  onClick={() => {
                    setSortBy("name");
                    setSortOrder("ascending");
                    setOpen(false);
                  }}
                >
                  Name
                </div>

                {/* completed */}
                <div
                  className="filter-sub-item"
                  onClick={() => {
                    setSortBy("completed");
                    setSortOrder("ascending");
                    setOpen(false);
                  }}
                >
                  Completed
                </div>
                {/* incompleted */}
                <div
                  className="filter-sub-item"
                  onClick={() => {
                    setSortBy("incompleted");
                    setSortOrder("ascending");
                    setOpen(false);
                  }}
                >
                  Incompleted
                </div>
              </div>
            )}
          </div>
        </div>

        <button className="btn" onClick={toggleModal}>
          <p>Add Task</p>
        </button>
      </div>
    </div>
  );
};
