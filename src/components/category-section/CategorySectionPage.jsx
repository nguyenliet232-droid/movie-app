import { useRef } from "react";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import "./CategorySectionPage.css";

const SECTION_META = {
  "live-tv": {
    eyebrow: "TRUYỀN HÌNH TRỰC TIẾP",
    title: "KÊNH TRUYỀN HÌNH NỔI BẬT",
  },
  new: {
    eyebrow: "CẬP NHẬT MỚI",
    title: "PHIM MỚI RA MẮT",
  },
  movies: {
    eyebrow: "ĐIỆN ẢNH",
    title: "KHO PHIM LẺ ĐẶC SẮC",
  },
  series: {
    eyebrow: "DÀI TẬP",
    title: "PHIM BỘ HẤP DẪN",
  },
  "tv-show": {
    eyebrow: "GIẢI TRÍ",
    title: "TV SHOW & CHƯƠNG TRÌNH",
  },
  kids: {
    eyebrow: "GIA ĐÌNH & THIẾU NHI",
    title: "THẾ GIỚI HOẠT HÌNH & THIẾU NHI",
  },
};

export default function CategorySectionPage({
  view,
  movies = [],
  favorites = [],
  onSelectMovie,
  onToggleFavorite,
}) {
  const railRef = useRef(null);
  const meta = SECTION_META[view] || {
    eyebrow: "CHUYÊN MỤC",
    title: "DANH SÁCH PHIM",
  };

  const scrollRail = (direction) => {
    railRef.current?.scrollBy({
      left: direction * railRef.current.clientWidth * 0.75,
      behavior: "smooth",
    });
  };

  return (
    <section
      className="movie-section category-section-page"
      aria-label={meta.title}
    >
      <div className="movie-section__heading">
        <div>
          <span className="movie-section__eyebrow">{meta.eyebrow}</span>
          <h2>{meta.title}</h2>
        </div>

        {movies.length > 0 && (
          <div className="movie-section__actions">
            <button
              type="button"
              aria-label={`Cuộn ${meta.title} sang trái`}
              onClick={() => scrollRail(-1)}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              aria-label={`Cuộn ${meta.title} sang phải`}
              onClick={() => scrollRail(1)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>

      {movies.length === 0 ? (
        <p className="movie-empty">Chưa có nội dung phù hợp trong mục này.</p>
      ) : (
        <div className="movie-rail" ref={railRef}>
          {movies.map((movie) => {
            const isFav = favorites.includes(movie._id);
            const imgSrc = movie.posterUrl || movie.backdropUrl || "";

            return (
              <article className="movie-tile" key={movie._id}>
                <button
                  type="button"
                  className="movie-tile__open"
                  onClick={() => onSelectMovie?.(movie)}
                  aria-label={`Xem chi tiết ${movie.title}`}
                >
                  <span className="movie-tile__image">
                    {imgSrc && (
                      <img
                        src={imgSrc}
                        alt={movie.title || ""}
                        loading="lazy"
                        onError={(event) => {
                          const img = event.currentTarget;
                          if (
                            movie.backdropUrl &&
                            img.dataset.fallbackTried !== "1" &&
                            img.src !== movie.backdropUrl
                          ) {
                            img.dataset.fallbackTried = "1";
                            img.src = movie.backdropUrl;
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
                    isFav
                      ? "movie-tile__favorite is-active"
                      : "movie-tile__favorite"
                  }
                  onClick={() => onToggleFavorite?.(movie)}
                  aria-label={
                    isFav
                      ? `Bỏ ${movie.title} khỏi danh sách của tôi`
                      : `Thêm ${movie.title} vào danh sách của tôi`
                  }
                  aria-pressed={isFav}
                >
                  <Heart size={17} fill={isFav ? "currentColor" : "none"} />
                </button>

                <div className="movie-tile__info">
                  <h3>{movie.title}</h3>
                  <p>{movie.category || "Phim mới cập nhật"}</p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
