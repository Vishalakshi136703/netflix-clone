import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import TrailerPage from "./Pages/TrailerPage";
import TVShows from "./Pages/TVShows";
import Movies from "./Pages/Movies";
import SignIn from "./Pages/SignIn";
import SignUp from "./Pages/SignUp";
import LoadingScreen from "./Pages/LoadingScreen";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<LoadingScreen />} />

        <Route path="/signin" element={<SignIn />} />

        <Route path="/signup" element={<SignUp />} />

        <Route path="/home" element={<Home />} />

        <Route path="/trailer" element={<TrailerPage />} />

        <Route path="/tvshows" element={<TVShows />} />

        <Route path="/movies" element={<Movies />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;