import styles from "./MovieCard.module.css";
import MovieRating from "./MovieRating";

type MovieCardProps = {
  poster: string;
  title: string;
  releaseDate: string;
  rating: string;
};

export default function MovieCard({
  poster,
  title,
  releaseDate,
  rating,
}: MovieCardProps) {
  return (
    <div className={styles.card}>
      <img src={poster} alt={title} className={styles.poster} />

      <h2>{title}</h2>

      <p>📅 Release Date: {releaseDate}</p>

      <MovieRating rating={rating} />
    </div>
  );
}