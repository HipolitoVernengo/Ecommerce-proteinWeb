import { useContext } from "react";
import { OrderContext } from "./OrderProvider";

export default function useOrder() {
  return useContext(OrderContext);
}
