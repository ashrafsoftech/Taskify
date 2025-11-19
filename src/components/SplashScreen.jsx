import { useEffect, useState } from "react";
import { useGlobalContext } from "../context/TaskContext";
import splashLight from "../assets/splash.png";
import splashDark from "../assets/splash-dark2.png";

export const SplashScreen = () => {
  const { darkMode } = useGlobalContext();
  const [hide, setHide] = useState(false);

  useEffect(() => {
    // Start fade-out slightly before App removes splash
    setTimeout(() => {
      setHide(true);
    }, 2300);
  }, []);

  return (
    <div
      style={{
        ...styles.container,
        backgroundColor: darkMode ? "#0a0f24" : "#0d6efd",
      }}
      className={hide ? "splash-hide" : ""}
    >
      <div style={styles.centerContent}>
        {/* Rotating glow behind icon */}
        <div className="glow-circle"></div>

        {/* Icon */}
        <img
          src={darkMode ? splashDark : splashLight}
          alt="Splash"
          style={styles.image}
          className="splash-animate"
        />
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    width: "100vw",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
  },
  centerContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    position: "relative",
    zIndex: 2,
  },
  image: {
    // width: "250px",
    width: "60vw", // bigger on all devices
    maxWidth: "350px", // limit so it doesn’t get TOO big
    borderRadius: "20px",
    position: "relative",
    zIndex: 3,
  },
};
