import MovieCard from "../components/MovieCard";

export default function Home() {
  return (
    <main
      style={{
        display: "flex",
        gap: "20px",
        justifyContent: "center",
        flexWrap: "wrap",
        padding: "40px",
      }}
    >
      <MovieCard
        poster="https://m.media-amazon.com/images/I/81218n6JFgL.jpg"
        title="Oppenheimer"
        releaseDate="21 July 2023"
        rating="8.7/10"
      />

      <MovieCard
        poster="https://image.tmdb.org/t/p/original/wWJbBo5yjw22AIjE8isBFoiBI3S.jpg"
        title="The Godfather"
        releaseDate="24 March 1972"
        rating="9.2/10"
      />

      <MovieCard
        poster="https://cdn.kinocheck.com/i/m2s0jjjwgk.jpg"
        title="Parasite"
        releaseDate="30 May 2019"
        rating="8.6/10"
      />
    </main>
  );
}