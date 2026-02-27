import { Route, Routes, Navigate, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Logout from "./pages/Logout";
import UserLayout from "./components/UserLayout";
import AppLayout from "./components/AppLayout";
import Reset from "./pages/Reset";
import Movie from "./pages/Movie";
import MovieReviews from "./pages/MovieReviews";
import Typography from "./pages/Typography";
import Search from "./pages/Search";
import Profile from "./pages/Profile";
import Watchlist from "./pages/Watchlist";

import { useEffect, useState } from "react";

function App() {
  const [userDetails, setUserDetails] = useState(null);
  const isUserLoggedIn = async () => {
    try {
      const response = await axios.post('http://localhost:5001/auth/is-user-logged-in',
        {}, { withCredentials: true });

      setUserDetails(response.data.user);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    isUserLoggedIn();
  }, []);

  return (
    <Routes>
      <Route path="/" element={userDetails ?
        (<UserLayout user={userDetails}><Dashboard user={userDetails} /></UserLayout>) :
        (<AppLayout><Dashboard /></AppLayout>)} />
      <Route path="/signup" element={(userDetails ?
        (<Navigate to="/" />) :
        (<AppLayout><Signup /></AppLayout>))} />
      <Route path="/login" element={(userDetails ?
        (<Navigate to="/" />) :
        (<AppLayout><Login setUser={setUserDetails} /></AppLayout>))} />
      <Route path="/logout" element={userDetails ?
        (<Logout setUser={setUserDetails} />) :
        (<Navigate to="/login" />)} />
      <Route path="/reset" element={(userDetails ?
        (<Navigate to="/" />) :
        (<AppLayout><Reset /></AppLayout>))} />
      <Route path="/search" element={userDetails ? <UserLayout user={userDetails}><Search /></UserLayout> : (<AppLayout><Search /></AppLayout>)} />
      <Route path="/profile" element={userDetails ? (<UserLayout user={userDetails}><Profile user={userDetails} /></UserLayout>) : (<Navigate to="/login" />)} />
      <Route path="/watchlist" element={userDetails ? (<UserLayout user={userDetails}><Watchlist user={userDetails} /></UserLayout>) : (<Navigate to="/login" />)} />

      <Route path="/movie/:movieId" element={userDetails ? (<UserLayout user={userDetails}><Movie /></UserLayout>) : <AppLayout><Movie /></AppLayout>} />
      <Route path="/movie/:movieId/reviews/:page" element={userDetails ? (<UserLayout user={userDetails}><MovieReviews /></UserLayout>) : <AppLayout><MovieReviews /></AppLayout>} />

      <Route path="/typography" element={<AppLayout><Typography /></AppLayout>} />
    </Routes>
  );
}

export default App;