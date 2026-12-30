import { createContext, useContext, useState, useEffect } from "react";
// 1. Create Context
const AuthContext = createContext();

// 2. create Provider
export const AuthProvider = ({ children}) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5000/signup/me", 
                    {
                        method: "GET",
                        credentials: "include"
                    }
                );

                if(response.ok) {
                    const data = await response.json();
                    setUser(data.user);
                } else {
                    setUser(null);
                }
            } catch (error) {
                console.error("Authentication error:", error);
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, []);

    

    return (
        <AuthContext.Provider value={{user, setUser, loading}}>
            {children}
        </AuthContext.Provider>
    );
};

// 3. Custom Hook 
export const useAuth = () => {
    return useContext(AuthContext);
};
