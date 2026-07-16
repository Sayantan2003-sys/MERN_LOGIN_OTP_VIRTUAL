import {createContext, useContext, useEffect, useState} from "react";
import api from "../api/axios";
import { Flag } from "lucide-react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const checkLogin = async () => {

        try {
            const res = await api.get("/auth/me");
            setUser(res.data.user);
        } catch (error) {
            setUser(null);
        }

        setLoading(false);
    };

    useEffect(()=> {
        checkLogin();
    }, []);


    return(
        <AuthContext.Provider value={{user, setUser, checkLogin, loading}}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext)