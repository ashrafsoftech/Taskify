import { FaMoon } from "react-icons/fa";
import { FaSun } from "react-icons/fa";
import { useGlobalContext } from "../context/TaskContext";
export const Navbar = () => {
  const { darkMode, toggleTheme } = useGlobalContext();
  return (
    <nav>
      <div className="nav-center">
        <h1>taskify</h1>
        

        <div className="nav-container" onClick={toggleTheme}>
          <button className="toggle-btn">
            {darkMode ? (
              <FaSun style={{ color: "yellow" }} />
            ) : (
              <FaMoon style={{ color: "yellow" }} />
            )}
            
          </button>
        </div>
      </div>
    </nav>
  );
};
