import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Player from "./pages/Player/Player";

import Watchlist from "./pages/Watchlist/Watchlist";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ProtectedRoute from "./components/ProtectedRoute";
import MovieDetail from "./pages/MoviesDetail/MovieDetail";

const App = () => {
  return (
    <div>
      <ToastContainer theme="dark" />

      <Routes>
        <Route path="/login" element={<Login />} />


        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Home />} />
          <Route path="/player/:id" element={<Player />} />
          <Route path='/movie/:id' element={<MovieDetail />} />
          <Route path="/watchlist" element={<Watchlist />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
