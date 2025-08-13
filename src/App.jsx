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
  },
  {
    Id: "120",
    Title: "The Lord of the Rings",
    Year: "2001",
    Poster:
      "https://image.tmdb.org/t/p/original/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg",
    Duration: 115,
    Rating: 7.8,
  },
  {
    Id: "27205",
    Title: "Inception",
    Year: "2010",
    Poster:
      "https://image.tmdb.org/t/p/original/ljsZTbVsrQSqZgWeep2B1QiDKuh.jpg",
    Duration: 145,
    Rating: 8.8,
  },
  {
    Id: "105",
    Title: "Back to the Future",
    Year: "1985",
    Poster:
      "https://image.tmdb.org/t/p/original/fNOH9f1aA7XRTzl1sAOx9iF553Q.jpg",
    Duration: 125,
    Rating: 8.8,
  },
  {
    Id: "dune2",
    Title: "Dune: Part Two",
    Year: "2024",
    Poster:
      "https://upload.wikimedia.org/wikipedia/en/5/52/Dune_Part_Two_poster.jpeg",
    Duration: 155,
    Rating: 6.8,
  },
  {
    Id: "insideout2",
    Title: "Inside Out 2",
    Year: "2024",
    Poster:
      "https://upload.wikimedia.org/wikipedia/en/f/f7/Inside_Out_2_poster.jpg",
    Duration: 125,
    Rating: 8.8,
  },
  {
    Id: "furiosa2024",
    Title: "Furiosa: A Mad Max Saga",
    Year: "2024",
    Poster:
      "https://upload.wikimedia.org/wikipedia/en/3/34/Furiosa_A_Mad_Max_Saga.jpg",
    Duration: 125,
    Rating: 8.2,
  },
  {
    Id: "civilwar2024",
    Title: "Civil War",
    Year: "2024",
    Poster:
      "https://upload.wikimedia.org/wikipedia/en/0/0d/Civil_War_2024_film_poster.jpeg",
    Duration: 105,
    Rating: 5.8,
  },
  {
    Id: "fallguy2024",
    Title: "The Fall Guy",
    Year: "2024",
    Poster:
      "https://upload.wikimedia.org/wikipedia/en/1/1f/The_Fall_Guy_%282024%29_poster.jpg",
    Duration: 125,
    Rating: 7.2,
  },
  {
    Id: "oppenheimer2023",
    Title: "Oppenheimer",
    Year: "2023",
    Poster:
      "https://upload.wikimedia.org/wikipedia/en/4/4a/Oppenheimer_%28film%29.jpg",
    Duration: 145,
    Rating: 8.9,
  },
  {
    Id: "barbie2023",
    Title: "Barbie",
    Year: "2023",
    Poster:
      "https://upload.wikimedia.org/wikipedia/en/0/0b/Barbie_2023_poster.jpg",
    Duration: 125,
    Rating: 8.8,
  },
  {
    Id: "spiderverse2023",
    Title: "Spider-Man: Across the Spider-Verse",
    Year: "2023",
    Poster:
      "https://upload.wikimedia.org/wikipedia/en/b/b4/Spider-Man-_Across_the_Spider-Verse_poster.jpg",
    Duration: 140,
    Rating: 6.6,
  },
  {
    Id: "poorthings2023",
    Title: "Poor Things",
    Year: "2023",
    Poster:
      "https://upload.wikimedia.org/wikipedia/en/f/f3/Poor_Things_poster.jpg",
    Duration: 145,
    Rating: 8.9,
  },
];

const Selected_movie_list = [];

export default function App() {
  const [movies, setMovies] = useState(movie_list); // tüm filmler (ham liste)
  const [selectedMovies, setSelectedMovies] = useState(Selected_movie_list); // sağ panel listesi
  const [query, setQuery] = useState(""); // ARAMA metni burada tutulur (kontrollü input)

  // Türkçe küçük harfe çevirme: "I/İ/Ş/Ğ" gibi harfler için doğru eşleşme sağlar
  const toKey = (s) => s.toLocaleLowerCase("tr");

  // filtrelenmiş liste: query değişirse yeniden hesaplanır (useMemo performans için)
  const filteredMovies = useMemo(() => {
    const q = toKey(query.trim()); // boşlukları kırp + TR locale ile küçült
    if (!q) return movies; // arama boşsa: tüm filmleri göster
    return movies.filter(
      (m) => toKey(m.Title).includes(q) || m.Year.includes(q) // başlıkta veya yılda geçenleri al
    );
  }, [movies, query]); // bağımlılıklar: movies ya da query değişince tekrar çalışır

  // Soldaki “Listeye Ekle” butonu çağırır: aynı Id varsa ekleme (duplikeyi engelle)
  const handleAdd = (movie) => {
    setSelectedMovies((prev) =>
      prev.some((m) => m.Id === movie.Id) ? prev : [...prev, { ...movie }]
    );
  };

  // Sağdaki “Sil” butonu çağırır: Id’ye göre çıkar
  const handleRemove = (id) => {
    setSelectedMovies((prev) => prev.filter((m) => m.Id !== id));
  };

  return (
    <>
      {/* Nav’a: filtrelenmiş sayıyı, arama metnini ve güncelleme fonksiyonunu veriyoruz */}
      <Nav
        total={filteredMovies.length} // “X kayıt bulundu” yazısı
        query={query} // input’un değeri
        onQueryChange={setQuery} // input değişince App’teki query’i günceller
      />

      {/* Main’e: FİLTRELENMİŞ listeyi ve ekle/çıkar fonksiyonlarını veriyoruz */}
      <Main
        movies={filteredMovies}
        selectedMovies={selectedMovies}
        onAdd={handleAdd}
        onRemove={handleRemove}
      />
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
            {/* input-group: sağda bir “temizle” butonu gösterebilmek için */}
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="Film ara..."
                value={query} // kontrollü input → değer App’ten gelir
                onChange={(e) => onQueryChange(e.target.value)} // yazdıkça App’teki query güncellenir
              />
              {query && ( // arama boş değilse “temizle” butonu göster
                <button
                  className="btn btn-outline-light"
                  onClick={() => onQueryChange("")} // tıklayınca aramayı sıfırla
                  title="Temizle"
                >
                  <i className="bi bi-x-lg"></i>
                </button>
              )}
            </div>
          </div>

          <div className="col-4 text-end">
            <strong>{total}</strong> kayıt bulundu.{" "}
            {/* filtrelenmiş liste sayısı */}
          </div>
        </div>
      </div>
    </nav>
  );
}

function Main({ movies, selectedMovies, onAdd, onRemove }) {
  return (
    <main className="container">
      <div className="row mt-2">
        <div className="col-md-9">
          <MovieList
            movies={movies}
            selectedMovies={selectedMovies}
            onAdd={onAdd}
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

function MovieList({ movies, selectedMovies, onAdd }) {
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
                  <div className="card-body d-flex flex-column">
                    <h6 className="card-title">{movie.Title}</h6>
                    <div className="mb-2">
                      <i className="bi bi-calendar2-date me-1"></i>
                      <span>{movie.Year}</span>
                    </div>
                    <button
                      className="btn btn-sm btn-primary mt-auto"
                      onClick={() => onAdd(movie)}
                      disabled={alreadySelected}
                    >
                      {alreadySelected ? (
                        <>
                          <i className="bi bi-check2 me-1"></i>Eklendi
                        </>
                      ) : (
                        <>
                          <i className="bi bi-plus-circle me-1"></i>Listeye Ekle
                        </>
                      )}
                    </button>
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
      {/* BUTON: ayrı */}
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

      {/* BİLGİ: kart içinde */}
      <div className="card mb-2">
        <div className="card-body py-2">
          <h6 className="mb-0">{infoText}</h6>
        </div>
      </div>

      {/* LİSTE */}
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
