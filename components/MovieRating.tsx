type MovieRatingProps = {
  rating: string;
};

export default function MovieRating({ rating }: MovieRatingProps) {
  return (
    <p>⭐ Rating: {rating}</p>
  );
}