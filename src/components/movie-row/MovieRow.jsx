import { useRef } from "react";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import "./MovieRow.css";

const countryLikeCategories = new Set([
  "phim quốc tế",
  "quốc tế",
  "việt nam",
  "hàn quốc",
  "trung quốc",
  "âu mỹ",
  "nhật bản",
  "thái lan",
]);

function formatCategoryLabel(movie) {
  if (Array.isArray(movie.genres) && movie.genres.length > 0) {
    return movie.genres.join(" • ");
  }
  if (movie.genre && String(movie.genre).trim()) {
    return String(movie.genre).trim();
  }

  const raw = String(movie.category || "").trim();
  if (!raw) return "Phim mới cập nhật";

  if (countryLikeCategories.has(raw.toLowerCase())) {
    const titleOrDesc =
      `${movie.title || ""} ${movie.description || ""}`.toLowerCase();
    if (
      titleOrDesc.includes("hoạt hình") ||
      titleOrDesc.includes("animation") ||
      titleOrDesc.includes("thiếu nhi")
    ) {
      return "Hoạt hình";
    }
    if (
      titleOrDesc.includes("tình cảm") ||
      titleOrDesc.includes("lãng mạn") ||
      titleOrDesc.includes("romance")
    ) {
      return "Tình cảm";
    }
    if (
      titleOrDesc.includes("kinh dị") ||
      titleOrDesc.includes("ma ") ||
      titleOrDesc.includes("horror")
    ) {
      return "Kinh dị";
    }
    if (
      titleOrDesc.includes("viễn tưởng") ||
      titleOrDesc.includes("sci-fi") ||
      titleOrDesc.includes("vũ trụ")
    ) {
      return "Khoa học viễn tưởng";
    }
    return "Hành động";
  }

  return raw;
}

export default function MovieRow({
  id,
  title,
  movies,
  favorites = [],
  onSelectMovie,
  onToggleFavorite,
}) {
  const railRef = useRef(null);

  if (!Array.isArray(movies) || movies.length === 0) return null;

  const scrollRail = (direction) => {
    railRef.current?.scrollBy({
      left: direction * railRef.current.clientWidth * 0.75,
      behavior: "smooth",
    });
  };

  return (
    <section id={id} className="movie-section" aria-label={title}>
      <div className="movie-section__heading">
        <h2>{title}</h2>
        <div className="movie-section__actions">
          <button
            type="button"
            aria-label={`Cuộn ${title} sang trái`}
            onClick={() => scrollRail(-1)}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            aria-label={`Cuộn ${title} sang phải`}
            onClick={() => scrollRail(1)}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      <div className="movie-rail" ref={railRef}>
        {movies.map((movie) => {
          const primarySrc = movie.backdropUrl || movie.posterUrl || "";
          return (
            <article className="movie-tile" key={movie._id}>
              <button
                type="button"
                className="movie-tile__open"
                onClick={() => onSelectMovie?.(movie)}
                aria-label={`Xem chi tiết ${movie.title}`}
              >
                <span className="movie-tile__image">
                  {primarySrc && (
                    <img
                      src={primarySrc}
                      alt={movie.title || ""}
                      loading="lazy"
                      onError={(event) => {
                        const img = event.currentTarget;
                        if (
                          movie.posterUrl &&
                          img.dataset.fallbackTried !== "1" &&
                          img.src !== movie.posterUrl
                        ) {
                          img.dataset.fallbackTried = "1";
                          img.src = movie.posterUrl;
                        } else {
                          img.style.display = "none";
                        }
                      }}
                    />
                  )}
                  <span className="movie-tile__rating">
                    ★ {Number(movie.rating || 0).toFixed(1)}
                  </span>
                </span>
              </button>
              <button
                type="button"
                className={
                  favorites.includes(movie._id)
                    ? "movie-tile__favorite is-active"
                    : "movie-tile__favorite"
                }
                onClick={() => onToggleFavorite?.(movie)}
                aria-label={
                  favorites.includes(movie._id)
                    ? `Bỏ ${movie.title} khỏi danh sách của tôi`
                    : `Thêm ${movie.title} vào danh sách của tôi`
                }
                aria-pressed={favorites.includes(movie._id)}
              >
                <Heart
                  size={17}
                  fill={favorites.includes(movie._id) ? "currentColor" : "none"}
                />
              </button>
              <div className="movie-tile__info">
                <h3>{movie.title}</h3>
                <p>{formatCategoryLabel(movie)}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
