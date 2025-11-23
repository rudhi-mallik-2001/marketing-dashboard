import { createContext } from "react";
import { usePaginatedData } from "../hooks/usePaginatedData";

export const PaginationContext = createContext(null);
const params = {
  page: 1,
  limit: 10,
  search: "",
  sortField: "",
  sortOrder: "asc",
  filterChannel: "",
  filterRegion: "",
};
export function PaginationProvider({ children }) {
  const pagination = usePaginatedData(params);

  return (
    <PaginationContext.Provider value={pagination}>
      {children}
    </PaginationContext.Provider>
  );
}
