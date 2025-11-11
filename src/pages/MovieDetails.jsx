import { useParams } from 'react-router-dom';
import movieData from '../data/movies.json';
import './Pages.css';

function MovieDetail() {
  const { id } = useParams();
  const movie = movieData.find(m => m.id === parseInt(id));

  if (!movie) return <p className="page-container">Movie not found!</p>;

  return (
    <div className="page-container movie-detail">
      <img src={movie.poster} alt={movie.title} />
      <div>
        <h2>{movie.title}</h2>
        <p>{movie.description}</p>
        <p><strong>Release Year:</strong> {movie.year}</p>
      </div>
    </div>
  );
}

export default MovieDetail;
