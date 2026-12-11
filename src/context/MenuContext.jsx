import { createContext, useContext, useEffect, useState } from "react";
import { menuItems as sampleItems } from "../data/menuData.js";
import { apiRequest } from "../utils/api.js";

const MenuContext = createContext({ items: sampleItems, loading: true, error: "" });
let pendingMenuRequest;

function fetchMenu() {
  if (!pendingMenuRequest) {
    pendingMenuRequest = apiRequest("/menu").finally(() => {
      pendingMenuRequest = null;
    });
  }
  return pendingMenuRequest;
}

export function MenuProvider({ children }) {
  const [items, setItems] = useState(sampleItems);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetchMenu()
      .then(({ items: apiItems }) => {
        if (active && Array.isArray(apiItems)) setItems(apiItems);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, []);

  return <MenuContext.Provider value={{ items, loading, error }}>{children}</MenuContext.Provider>;
}

export function useMenu() {
  return useContext(MenuContext);
}
