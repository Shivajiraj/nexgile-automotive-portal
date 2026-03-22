import { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("auth_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (email, password) => {
    // Hardcoded credentials for admin and user
    if (email === "admin@nexgile.com" && password === "admin123") {
      const adminUser = { id: 1, name: "Admin User", role: "admin", email };
      setUser(adminUser);
      localStorage.setItem("auth_user", JSON.stringify(adminUser));
      return { success: true };
    } else if (email === "user@nexgile.com" && password === "user123") {
      const standardUser = { id: 2, name: "Standard User", role: "user", email };
      setUser(standardUser);
      localStorage.setItem("auth_user", JSON.stringify(standardUser));
      return { success: true };
    }
    return { success: false, message: "Invalid email or password" };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("auth_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
