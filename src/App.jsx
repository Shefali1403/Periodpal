import { useTracker } from "./context/TrackerContext";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Homepage from "./pages/Homepage";
import AddPeriod from "./pages/AddPeriod";
import AddNote from "./pages/AddNote";
import History from "./pages/History";
import CalendarPage from "./pages/CalendarPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotesPage from "./pages/NotesPage";

const App = () => {
  const { user, isLoading } = useTracker();

  if (isLoading) return <div className="text-center p-10">Loading...</div>;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-white via-[#c8e9d3] to-pink-200">
      <BrowserRouter>
        <Navbar />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Homepage />} />
            {user && <Route path="/add-period" element={<AddPeriod />} />}
            {user && <Route path="/add-note" element={<AddNote />} />}
            {user && <Route path="/notes" element={<NotesPage />} />}
            {user && <Route path="/health-history" element={<History />} />}
            {user && <Route path="/calendar" element={<CalendarPage />} />}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </div>
        <Footer />
      </BrowserRouter>
    </div>
  );
};

export default App;
