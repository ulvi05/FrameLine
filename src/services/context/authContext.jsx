import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import useLocalStorage from "../../hooks/useLocalStorage";
import PropTypes from "prop-types";
import { getID } from "../api/api";
import { endpoints } from "../../config/constants";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [localAuth, setLocalAuth] = useLocalStorage(
    "user",
    JSON.stringify(localStorage.getItem("user")) && JSON.stringify(null)
  );

  const [auth, setAuth] = useState(localAuth);
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (localAuth) {
      getID(endpoints.users, localAuth.userId).then((res) => {
        setUser({ ...res.data });
      });
    }
  }, [localAuth]);

  const login = useCallback(
    (payload) => {
      const response = { ...payload };
      response.userId = payload.id;
      response.role = payload.role;
      setAuth(response);
      setLocalAuth({ userId: payload.id, role: payload.role });
    },
    [setLocalAuth]
  );

  const logout = useCallback(() => {
    setAuth(null);
    setLocalAuth(null);
  }, [setLocalAuth]);

  const value = useMemo(
    () => ({ auth, login, logout, user, setUser }),
    [auth, login, logout, user]
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
};

AuthProvider.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
};

// eslint-disable-next-line react-refresh/only-export-components -- hook bilərəkdən provider ilə eyni faylda saxlanılır
export const useAuth = () => {
  return useContext(AuthContext);
};
