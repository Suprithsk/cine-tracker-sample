import "./App.css";
import Header from "./components/Header";
import { useState, useEffect } from "react";
import HomePage from "./components/HomePage";
import WatchList from "./components/WatchList";
import { movieData } from "./utils/data";

function App() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState("movielist");
  const [watchlist, setWatchlist] = useState([]);
  const [showToast, setShowToast] = useState(false);
  useEffect(() => {
    setMovies(movieData);
  }, []);
  const changePage = (page) => {
    setPage(page);
  }
  const filterByGenre = (genre) => {
    if(genre===''){
      setMovies(movieData);
      return;
    }
    const filteredMovies = movieData.filter((movie) => movie.genres.includes(genre));
    setMovies(filteredMovies);
  }
  const addToWatchlist = (id) => {
    if(watchlist.length >= 4){
      setShowToast(true);
      return;
    }
    const movie = movies.find((movie) => movie.id === id);
    setWatchlist([...watchlist, movie]);
    console.log(movie)
  };
  const removeFromWatchlist = (id) => {
    const updatedWatchlist = watchlist.filter((movie) => movie.id !== id);
    setWatchlist(updatedWatchlist);
  };
  const resetMovies=()=>{
    setMovies(movieData);
  }
  return (
    <>
      <Header changePage={changePage}/>
      {page === "movielist" && (
        <HomePage
          movies={movies}
          watchlist={watchlist}
          addToWatchlist={addToWatchlist}
          filterByGenre={filterByGenre}
          removeFromWatchlist={removeFromWatchlist}
          resetMovies={resetMovies}
          showToast={showToast}
          setShowToast={setShowToast}
        />
      )}
      {page==='watchlist' && (
        <WatchList
          watchlist={watchlist}
          removeFromWatchlist={removeFromWatchlist}
        />
      )}
    </>
  );
}

export default App;
