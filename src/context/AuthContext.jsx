import { createContext, useEffect, useState } from "react";
import ValidationError from "../components/shared/ValidationError/ValidationError";
import axios from "axios";

export const AuthContext = createContext(null);

export default function AuthContextProvider({children}) {

    const [token, setToken] = useState(null);
    const [userData, setUserData] = useState(null);

    useEffect(() => {
      const storedToken = localStorage.getItem("token");
      if (storedToken) {
        setToken(storedToken);
      }
    }, []);

    useEffect(() => {
      if (token) {
        getProfileData(token);
      }else{
        setUserData(null);
      }
    }, [token]);

    
    async function getProfileData(token) {
        try {
            const {data} = await axios.get(`${import.meta.env.VITE_BASE_URL}/users/profile-data`,
            {
                headers: { token },
            }
        );
            if (data.message === "success") {
                setUserData(data.userData);
            }else if (data.error) {
                throw new Error(data.error);
            }
        } catch (error) {
            console.log(error);
            <ValidationError error={error.response?.data.error} />

        }
    }

  return <>
  <AuthContext.Provider value={{ token, setToken, userData, getProfileData }}>
    {children}
  </AuthContext.Provider>
  </>
}
