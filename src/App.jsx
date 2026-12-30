import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Events from "./pages/Events";
import Bookings from "./pages/Bookings";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import EventDetails from "./components/EventDetail";
import BookingPage from "./pages/BookingPage";
import BookingLayout from "./layouts/BookingLayout";
import { AuthProvider } from "./context/authContext";
import ProtectedRoute from "./components/ProtectedRoutes";

function App() {
  return (
    <div className="bg-white min-h-screen">
      <BrowserRouter>

      <AuthProvider>
        
        <Routes>

          {/* Pages with Navbar and Footer */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<Events />} />
            <Route path="/bookings" element={
              <ProtectedRoute>
                <Bookings /> 
              </ProtectedRoute>
              }/>
              <Route path="/listings/:id" element={<EventDetails />}/>
          </Route>

          {/* Pages with Navbar and minimalFooter */}
          <Route element={<BookingLayout />}>
          <Route path="/listings/:id/book" element={
            <ProtectedRoute>
              <BookingPage/>
            </ProtectedRoute>
            }/>
          </Route>


          {/* Authentication page without Navbar */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
        
        </Routes>

        </AuthProvider>

      </BrowserRouter>
    </div>
  );
}

export default App;
