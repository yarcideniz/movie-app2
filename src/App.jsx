import { useMemo, useState } from "react"; // useState: state tutmak için, useMemo: hesaplanan değeri (filtre) cachelemek için

const movie_list = [
  {
    Id: "769",
    Title: "GoodFellas",
    Year: "1990",
    Poster:
      "https://image.tmdb.org/t/p/original/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg",
    Duration: 135,
    Rating: 8.7,
    Description:
      "Sıkı Dostlar'da, Henry Hill adında bir gangster, Jimmy Conway ve Tommy De Vito adlı iki arkadaşıyla birlikte bir soyguna kalkışır...",
    TrailerUrl: "https://www.youtube.com/watch?v=2ilzidi_J8Q",
  },
  {
    Id: "120",
    Title: "The Lord of the Rings",
    Year: "2001",
    Poster:
      "https://image.tmdb.org/t/p/original/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg",
    Duration: 115,
    Rating: 7.8,
    Description:
      "Yüzüklerin Efendisi: Kralın Dönüşü, Tek Yüzük'ün yok edilmesi için verilen mücadeleyi konu ediyor...",
    TrailerUrl: "https://www.youtube.com/watch?v=x8UAUAuKNcU",
  },
  {
    Id: "27205",
    Title: "Inception",
    Year: "2010",
    Poster:
      "https://image.tmdb.org/t/p/original/ljsZTbVsrQSqZgWeep2B1QiDKuh.jpg",
    Duration: 145,
    Rating: 8.8,
    Description:
      "Leonardo DiCaprio bu yapımda, çok yetenekli bir hırsız olan Dom Cobb ile karşımızda...",
    TrailerUrl: "https://www.youtube.com/watch?v=YoHD9XEInc0",
  },
  {
    Id: "105",
    Title: "Back to the Future",
    Year: "1985",
    Poster:
      "https://image.tmdb.org/t/p/original/fNOH9f1aA7XRTzl1sAOx9iF553Q.jpg",
    Duration: 125,
    Rating: 8.8,
    Description:
      "Geleceğe Dönüş'te, deli dolu bilimadamı Dr. Brown zamanda yolculuğu mümkün kılan bir araba geliştirir...",
    TrailerUrl: "https://www.youtube.com/watch?v=qvsgGtivCgs",
  },
  {
    Id: "dune2",
    Title: "Dune: Part Two",
    Year: "2024",
    Poster:
      "https://upload.wikimedia.org/wikipedia/en/5/52/Dune_Part_Two_poster.jpeg",
    Duration: 155,
    Rating: 6.8,
    Description:
      "Dune: Çöl Gezegeni Bölüm İki, ailesini yok edenlere karşı intikam savaşı başlatan Paul Atreides'in hikayesini konu ediyor.",
    TrailerUrl: "https://www.youtube.com/watch?v=Way9Dexny3w",
  },
  {
    Id: "insideout2",
    Title: "Inside Out 2",
    Year: "2024",
    Poster:
      "https://upload.wikimedia.org/wikipedia/en/f/f7/Inside_Out_2_poster.jpg",
    Duration: 125,
    Rating: 8.8,
    Description:
      "Ters Yüz 2, artık bir ergen olan ve çok daha çılgın, kişiselleştirilmiş duygularla uğraşmak zorunda olan Genç Riley'nin maceralarını konu ediyor.",
    TrailerUrl: "https://www.youtube.com/watch?v=LEjhY15eCx0",
  },
  {
    Id: "furiosa2024",
    Title: "Furiosa: A Mad Max Saga",
    Year: "2024",
    Poster:
      "https://upload.wikimedia.org/wikipedia/en/3/34/Furiosa_A_Mad_Max_Saga.jpg",
    Duration: 125,
    Rating: 8.2,
    Description:
      "Furiosa: Bir Mad Max Destanı, yaşadıklarından sonra güçlü bir savaşçıya dönüşen Furiosa’nın hikayesini konu ediyor.",
    TrailerUrl: "https://www.youtube.com/watch?v=XJMuhwVlca4",
  },
  {
    Id: "civilwar2024",
    Title: "Civil War",
    Year: "2024",
    Poster:
      "https://upload.wikimedia.org/wikipedia/en/0/0d/Civil_War_2024_film_poster.jpeg",
    Duration: 105,
    Rating: 5.8,
    Description:
      "İç Savaş, ABD'nin çöküşün eşiğinde olduğu bir yakın gelecekte geçiyor.",
    TrailerUrl: "https://www.youtube.com/watch?v=aDyQxtg0V2w",
  },
  {
    Id: "fallguy2024",
    Title: "The Fall Guy",
    Year: "2024",
    Poster:
      "https://upload.wikimedia.org/wikipedia/en/1/1f/The_Fall_Guy_%282024%29_poster.jpg",
    Duration: 125,
    Rating: 7.2,
    Description:
      "Emekli bir dublör, yıldız oyuncunun kaybolmasıyla geri çağrılır.",
    TrailerUrl: "https://www.youtube.com/watch?v=j7jPnwVGdZ8",
  },
  {
    Id: "oppenheimer2023",
    Title: "Oppenheimer",
    Year: "2023",
    Poster:
      "https://upload.wikimedia.org/wikipedia/en/4/4a/Oppenheimer_%28film%29.jpg",
    Duration: 145,
    Rating: 8.9,
    Description: "J. Robert Oppenheimer’ın Manhattan Projesi’ndeki rolü.",
    TrailerUrl: "https://www.youtube.com/watch?v=uYPbbksJxIg",
  },
  {
    Id: "barbie2023",
    Title: "Barbie",
    Year: "2023",
    Poster:
      "https://upload.wikimedia.org/wikipedia/en/0/0b/Barbie_2023_poster.jpg",
    Duration: 125,
    Rating: 8.8,
    Description:
      "Barbie, kendine uygun dünyayı bulma umuduyla yolculuğa çıkar.",
    TrailerUrl: "https://www.youtube.com/watch?v=pBk4NYhWNMM",
  },
  {
    Id: "spiderverse2023",
    Title: "Spider-Man: Across the Spider-Verse",
    Year: "2023",
    Poster:
      "https://upload.wikimedia.org/wikipedia/en/b/b4/Spider-Man-_Across_the_Spider-Verse_poster.jpg",
    Duration: 140,
    Rating: 6.6,
    Description:
      "Miles Morales paralel evrenler arasında büyük bir tehditle yüzleşir.",
    TrailerUrl: "https://www.youtube.com/watch?v=cqGjhVJWtEg",
  },
  {
    Id: "poorthings2023",
    Title: "Poor Things",
    Year: "2023",
    Poster:
      "https://upload.wikimedia.org/wikipedia/en/f/f3/Poor_Things_poster.jpg",
    Duration: 145,
    Rating: 8.9,
    Description: "Bilimsel bir deneyle hayata dönen Bella’nın keşif yolculuğu.",
    TrailerUrl: "https://www.youtube.com/watch?v=_klfx5sGzFk",
  },
];

const Selected_movie_list = [];

// YouTube linkini <iframe> için embed formatına çevirir
function toEmbed(url = "") {
  if (url.includes("watch?v=")) return url.replace("watch?v=", "embed/");
  if (url.includes("youtu.be/"))
    return url.replace("youtu.be/", "www.youtube.com/embed/");
  return url;
}

export default function App() {
  const [movies] = useState(movie_list); // tüm filmler (ham liste)
  const [selectedMovies, setSelectedMovies] = useState(Selected_movie_list); // sağ panel listesi
  const [query, setQuery] = useState(""); // arama metni
  const [activeMovie, setActiveMovie] = useState(null); // detay modu

  const toKey = (s) => s.toLocaleLowerCase("tr");

  const filteredMovies = useMemo(() => {
    const q = toKey(query.trim());
    if (!q) return movies;
    return movies.filter(
      (m) => toKey(m.Title).includes(q) || m.Year.includes(q)
    );
  }, [movies, query]);

  const handleAdd = (movie) => {
    setSelectedMovies((prev) =>
      prev.some((m) => m.Id === movie.Id) ? prev : [...prev, { ...movie }]
    );
  };
  const handleRemove = (id) => {
    setSelectedMovies((prev) => prev.filter((m) => m.Id !== id));
  };

  const openDetail = (movie) => setActiveMovie(movie);
  const closeDetail = () => setActiveMovie(null);

  return (
    <>
      <Nav
        total={filteredMovies.length}
        query={query}
        onQueryChange={setQuery}
      />

      {activeMovie ? (
        <MovieDetail
          movie={activeMovie}
          onBack={closeDetail}
          onAdd={handleAdd}
        />
      ) : (
        <Main
          movies={filteredMovies}
          selectedMovies={selectedMovies}
          onAdd={handleAdd}
          onRemove={handleRemove}
          onOpenDetail={openDetail}
        />
      )}
    </>
  );
}

function Nav({ total, query, onQueryChange }) {
  return (
    <nav className="bg-dark text-white p-2">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-4">
            <i className="bi bi-camera-reels me-2"></i>Movie App
          </div>

          <div className="col-4">
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="Film ara..."
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
              />
              {query && (
                <button
                  className="btn btn-outline-light"
                  onClick={() => onQueryChange("")}
                  title="Temizle"
                >
                  <i className="bi bi-x-lg"></i>
                </button>
              )}
            </div>
          </div>

          <div className="col-4 text-end">
            <strong>{total}</strong> kayıt bulundu.
          </div>
        </div>
      </div>
    </nav>
  );
}

function Main({ movies, selectedMovies, onAdd, onRemove, onOpenDetail }) {
  return (
    <main className="container">
      <div className="row mt-2">
        <div className="col-md-9">
          <MovieList
            movies={movies}
            selectedMovies={selectedMovies}
            onAdd={onAdd}
            onOpenDetail={onOpenDetail}
          />
        </div>
        <div className="col-md-3">
          <SelectedMovieList
            selectedMovies={selectedMovies}
            onRemove={onRemove}
          />
        </div>
      </div>
    </main>
  );
}

function MovieList({ movies, selectedMovies, onAdd, onOpenDetail }) {
  const [isMovieOpen, setIsMovieOpen] = useState(true);

  return (
    <div className="movie-list">
      <button
        className="btn btn-sm btn-outline-primary mb-2"
        onClick={() => setIsMovieOpen(!isMovieOpen)}
      >
        {isMovieOpen ? (
          <i className="bi bi-chevron-up"></i>
        ) : (
          <i className="bi bi-chevron-down"></i>
        )}
      </button>

      {isMovieOpen && (
        <div className="row row-cols-1 row-cols-md-3 row-cols-xl-4 g-4">
          {movies.map((movie) => {
            const alreadySelected = selectedMovies.some(
              (m) => m.Id === movie.Id
            );
            return (
              <div className="col mb-2" key={movie.Id}>
                <div className="card h-100">
                  <button
                    className="p-0 border-0 bg-transparent"
                    onClick={() => onOpenDetail(movie)}
                    title="Detaya git"
                  >
                    <img
                      src={movie.Poster}
                      alt={movie.Title}
                      className="card-img-top"
                      style={{
                        aspectRatio: "2 / 3",
                        width: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </button>

                  <div className="card-body d-flex flex-column">
                    <h6
                      className="card-title text-start"
                      role="button"
                      onClick={() => onOpenDetail(movie)}
                    >
                      {movie.Title}
                    </h6>

                    <div className="mb-2">
                      <i className="bi bi-calendar2-date me-1"></i>
                      <span>{movie.Year}</span>
                    </div>

                    <div className="d-flex gap-2 mt-auto">
                      <button
                        className="btn btn-sm btn-secondary flex-grow-1"
                        onClick={() => onOpenDetail(movie)}
                      >
                        Detay
                      </button>
                      <button
                        className="btn btn-sm btn-primary flex-grow-1"
                        onClick={() => onAdd(movie)}
                        disabled={alreadySelected}
                      >
                        {alreadySelected ? (
                          <>
                            <i className="bi bi-check2 me-1"></i>Eklendi
                          </>
                        ) : (
                          <>
                            <i className="bi bi-plus-circle me-1"></i>Listeye
                            Ekle
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function SelectedMovieList({ selectedMovies, onRemove }) {
  const [isSelectedOpen, setIsSelectedOpen] = useState(true);

  const count = selectedMovies.length;
  const infoText =
    count === 0 ? "Henüz film eklenmedi" : `Listeye ${count} film eklendi`;

  return (
    <div className="movie-list">
      <div className="mb-2">
        <button
          className="btn btn-sm btn-outline-primary"
          onClick={() => setIsSelectedOpen(!isSelectedOpen)}
        >
          {isSelectedOpen ? (
            <i className="bi bi-chevron-up"></i>
          ) : (
            <i className="bi bi-chevron-down"></i>
          )}
        </button>
      </div>

      <div className="card mb-2">
        <div className="card-body py-2">
          <h6 className="mb-0">{infoText}</h6>
        </div>
      </div>

      {isSelectedOpen &&
        selectedMovies.map((movie) => (
          <div className="card mb-2" key={movie.Id}>
            <div className="row g-0 align-items-center">
              <div className="col-4">
                <img
                  src={movie.Poster}
                  alt={movie.Title}
                  className="img-fluid rounded-start"
                />
              </div>
              <div className="col-8">
                <div className="card-body py-2">
                  <div className="d-flex justify-content-between align-items-start">
                    <h6 className="card-title m-0">{movie.Title}</h6>
                    <button
                      className="btn btn-sm btn-outline-danger ms-2"
                      onClick={() => onRemove(movie.Id)}
                      title="Listeden kaldır"
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>

                  <div className="d-flex justify-content-between mt-2">
                    <p className="mb-0">
                      <i className="bi bi-star-fill text-warning me-1"></i>
                      <span>{movie.Rating ?? "-"}</span>
                    </p>
                    <p className="mb-0">
                      <i className="bi bi-hourglass text-warning me-1"></i>
                      <span>
                        {movie.Duration ? `${movie.Duration} dk` : "-"}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
    </div>
  );
}

function MovieDetail({ movie, onBack, onAdd }) {
  return (
    <main className="container my-3">
      <button className="btn btn-outline-secondary mb-3" onClick={onBack}>
        <i className="bi bi-arrow-left me-1"></i> Geri dön
      </button>

      <div className="row g-4">
        <div className="col-md-4">
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="img-fluid rounded"
            style={{ width: "100%", aspectRatio: "2 / 3", objectFit: "cover" }}
          />
        </div>

        <div className="col-md-8">
          <h2 className="mb-1">{movie.Title}</h2>
          <p className="text-muted mb-2">
            <i className="bi bi-calendar2 me-1"></i> {movie.Year} &nbsp;•&nbsp;
            <i className="bi bi-hourglass-split me-1"></i>{" "}
            {movie.Duration ?? "-"} dk &nbsp;•&nbsp;
            <i className="bi bi-star-fill text-warning me-1"></i>{" "}
            {movie.Rating ?? "-"}
          </p>

          <p className="lead">{movie.Description || "Açıklama eklenmedi."}</p>

          <div className="d-flex gap-2 mt-3">
            <button className="btn btn-primary" onClick={() => onAdd(movie)}>
              <i className="bi bi-plus-circle me-1"></i> Listeye Ekle
            </button>
            <a
              className="btn btn-outline-dark"
              href={movie.TrailerUrl}
              target="_blank"
              rel="noreferrer"
            >
              YouTube’da Aç
            </a>
          </div>

          {movie.TrailerUrl && (
            <div className="ratio ratio-16x9 mt-4">
              <iframe
                src={toEmbed(movie.TrailerUrl)}
                title={`${movie.Title} Trailer`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
