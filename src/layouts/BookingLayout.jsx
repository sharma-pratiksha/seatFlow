import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import MinimalFooter from "../components/MinimalFooter";

const BookingLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <MinimalFooter />
    </div>
  );
};

export default BookingLayout;