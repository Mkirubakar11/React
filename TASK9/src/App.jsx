import { useState } from "react";
import "./App.css";
import FormContext from "./context/FormContext";
import Component1 from "./components/Component1";

function App() {
  const [theme, setTheme] = useState("light");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    dob: "",
    gender: "",
    address: "",
    city: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <FormContext.Provider
      value={{
        formData,
        handleChange,
        theme,
        toggleTheme,
      }}
    >
      <div className={`app ${theme}`}>
        <h1>useContext Hook Demo</h1>

        <button onClick={toggleTheme} className="toggle-btn">
          Switch to {theme === "light" ? "Dark" : "Light"} Theme
        </button>

        <Component1 />
      </div>
    </FormContext.Provider>
  );
}

export default App;