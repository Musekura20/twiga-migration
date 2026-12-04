import { createContext, useReducer } from "react";

export const AppContext = createContext(null);

const initialState = {
  search: "",
  filter: "all",
};

function appReducer(state, action) {
  switch (action.type) {
    case "SET_SEARCH":
      return {
        ...state,
        search: action.value,
      };

    case "SET_FILTER":
      return {
        ...state,
        filter: action.value,
      };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(
    appReducer,
    initialState
  );

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}