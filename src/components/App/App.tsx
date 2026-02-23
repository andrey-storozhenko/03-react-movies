
import { useEffect, useState } from 'react';
import SearchBar from '../SearchBar/SearchBar';
import css from './App.module.css'
import toast, { Toaster } from 'react-hot-toast';
import fetchMovies from '../../services/movieService';
import type { Movie } from '../../types/movie';
import MovieGrid from '../MovieGrid/MovieGrid';
import Loader from '../Loader/Loader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import MovieModal from '../MovieModal/MovieModal';


export default function App() {

  
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const openModal = (movie: Movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedMovie(null);
    setIsModalOpen(false);
  };


  const handleForm = (title: string) => {
    console.log("Movie:", title);
    setQuery(title);
  }
  useEffect(() => {
    if (!query) return;
    const getMovies = async () => {
      setIsLoading(true);
      setError(false);
      try {
        const data = await fetchMovies(query);
        setMovies(data);
        if (data.length === 0) {
          toast('No movies found for your request.');
        }
      } catch{
         setError(true);
      }finally {
        setIsLoading(false);
      }
      
    };
    getMovies();
  }, [query]);

  return (
    <div className={css.app}>
      <SearchBar onSubmit={handleForm}></SearchBar>
      {isLoading ? <Loader /> : error ? <ErrorMessage /> : <MovieGrid movies={movies} onSelect={openModal} />}
      {isModalOpen && <MovieModal movie={selectedMovie} onClose={closeModal} />}
      <Toaster />
    </div>
    
    
  );
}
