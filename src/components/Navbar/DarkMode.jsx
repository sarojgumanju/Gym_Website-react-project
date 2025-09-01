import { useEffect, useState } from "react";
import { FaMoon } from "react-icons/fa";
import { FaSun } from "react-icons/fa";

const DarkMode = () => {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light" 
  );

  useEffect (() =>{
    const element = document.documentElement;
    if (theme === "dark"){
        localStorage.setItem("theme", "dark");
        element.classList.add("dark");
    }
    else{
        localStorage.setItem("theme", "light");
        element.classList.remove("dark");
    }
  });
  return (
    <div>
      {theme === "dark" ? (
        <FaMoon onClick={() => setTheme("light")} />
      ) : (
        <FaSun onClick={() => setTheme("dark")} />
      )}
    </div>
  );
};

export default DarkMode;
