import { useState } from "react";

const AUTH_KEY = "iaa_auth";

function getStored(): boolean {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    if (!raw) return false;
    return JSON.parse(raw).loggedIn === true;
  } catch {
    return false;
  }
}

export function useAuth() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(getStored);

  function login(studentId: string, password: string): boolean {
    if (studentId === "BCS-02-0109-2025" && password === "Josh@123") {
      localStorage.setItem(AUTH_KEY, JSON.stringify({ loggedIn: true }));
      setIsLoggedIn(true);
      return true;
    }
    return false;
  }

  function logout() {
    localStorage.removeItem(AUTH_KEY);
    setIsLoggedIn(false);
  }

  return { isLoggedIn, login, logout };
}
