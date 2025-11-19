import { Navbar } from "./components/Navbar";
import { TaskContainer } from "./components/TaskContainer";
import { Footer } from "./components/Footer";
import { useGlobalContext } from "./context/TaskContext";
import { useEffect } from "react";
import { SplashScreen } from "./components/SplashScreen";

function App() {
  const { darkMode, showSplash, setShowSplash } = useGlobalContext();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000); // 3 seconds

    return () => clearTimeout(timer);
  }, [setShowSplash]);

  if (showSplash) return <SplashScreen />;

  return (
    <div className={darkMode ? "dark-mode app-root" : "app-root"}>
      <Navbar />
      <TaskContainer />
      <Footer />
    </div>
  );
}

export default App;
