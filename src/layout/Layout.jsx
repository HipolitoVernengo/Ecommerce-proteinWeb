import { Outlet } from "react-router";
import Footer from "./footer/Footer";
import Header from "./header/Header";
import Order from "../pages/order/Order";

export default function Layout() {
  return (
    <>
    <Header />
    <main className="main-container">
      <Order behavior="sidebar"/>
        <Outlet />
    </main>
    <Footer />

    </>
  )
}
