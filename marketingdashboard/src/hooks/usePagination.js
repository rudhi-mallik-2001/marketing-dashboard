import { useContext } from "react";
import { PaginationContext } from "../context/PaginationContext";

export function usePagination() {
  return useContext(PaginationContext);
}
