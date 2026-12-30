import { Link } from "react-router-dom"
import { useState } from "react"
import { useAuth } from "../context/authContext"
import { useNavigate } from "react-router-dom"

const EventCard = ({ event }) => {

  const {user, loading} = useAuth();
  const navigate = useNavigate();

  const [showLogin, setShowLogin] = useState(false);

  const handleBookNow = () => {
    if(loading) return;

    if(user) {
      navigate(`/listings/${event._id}`);
    } else {
      setShowLogin(true);
    }
  };

  return (
    <div className='border rounded-lg overflow-hidden shadow-sm'>

      <img
        src={event.image}
        alt={event.title}
        className='w-full object-cover h-52'
      />

      <div className='p-4'>

        <h2 className='text-xl font-semibold'>
          {event.title}
        </h2>

        <p className='text-gray-600 mt-2'>
          {event.venue}, {event.city}
        </p>

        <p className='text-gray-600 mt-1'>
          {new Date(event.date).toLocaleDateString()}
        </p>

        <p className='font-semibold mt-2'>
          Starting from ₹{event.price}
        </p>

        
        <button
        onClick={handleBookNow}
        disabled={loading}
          className='bg-blue-600 text-white px-4 py-2
                     rounded-lg! mt-4 hover:bg-blue-700
                     transition duration-200'
        >
          Book Now ↗︎
        </button>
      

        {/* Login Popup */}

        {showLogin && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-xl shadow-lg w-80">
              <h2 className="text-xl font-semibold mb-3">
                Login Required
              </h2>
              <p className="text-gray-600 mb-5">
                Please login first to book your event.
              </p>

              <button 
              onClick={() => navigate("/login")}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg w-full"
              >
                Login
              </button>

              <button 
              onClick={() => setShowLogin(false)}
              className="mt-3 text-gray-600 w-full">
                Cancel
              </button>
            </div>
          </div>
        )}

      </div>

    </div>
  )
}

export default EventCard;