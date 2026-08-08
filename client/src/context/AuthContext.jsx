import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const navigate = useNavigate();

    const [token, setToken] = useState(
        localStorage.getItem("token") || ""
    );


    // =========================
    // LOGIN
    // =========================

    const login = (jwt) => {

        localStorage.setItem("token", jwt);

        setToken(jwt);

    };


    // =========================
    // LOGOUT
    // =========================

    const logout = () => {

        // Remove authentication token
        localStorage.removeItem("token");

        // Clear authentication state
        setToken("");

        // Redirect to login page
        navigate("/login", { replace: true });

    };


    return (

        <AuthContext.Provider
            value={{
                token,
                login,
                logout
            }}
        >

            {children}

        </AuthContext.Provider>

    );

};


export const useAuth = () => useContext(AuthContext);