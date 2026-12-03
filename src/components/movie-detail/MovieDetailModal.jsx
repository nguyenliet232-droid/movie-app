import { useEffect, useState } from "react";
import { Heart, Play, Send, Star, X } from "lucide-react";
import { TMDB_API_KEY } from "../../utils/api";
import { readJsonStorage, writeJsonStorage } from "../../utils/storage";
import "./MovieDetailModal.css";

function getYoutubeId(value) {
  try {
    const url = new URL(value);
    if (url.hostname === "youtu.be") return url.pathname.slice(1);
    if (
      url.hostname === "youtube.com" ||
      url.hostname === "www.youtube.com" ||
      url.hostname === "m.youtube.com"
    ) {
      if (url.pathname === "/watch") return url.searchParams.get("v");
      const match = url.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/);
      return match?.[1] || null;
    }
  } catch {
    return null;
  }
  return null;
}

function resolveDirectMediaUrl(movie) {
  return (
    movie?.videoUrl ||
    movie?.streamUrl ||
    movie?.embedUrl ||
    movie?.trailerUrl ||
    movie?.video ||
    ""
  );
}

function pickTrailerKey(results) {
  if (!Array.isArray(results)) return null;
  const isYoutube = (item) => item?.site === "YouTube" && item?.key;
  const trailer =
    results.find((item) => isYoutube(item) && item.type === "Trailer") ||
    results.find((item) => isYoutube(item) && item.type === "Teaser") ||
    results.find(isYoutube) ||
    results.find((item) => item?.key);
  return trailer?.key || null;
}

async function fetchTmdbVideos(tmdbId, language = "vi-VN") {
  const response = await fetch(
    `https://api.themoviedb.org/3/movie/${tmdbId}/videos?api_key=${TMDB_API_KEY}&language=${language}`,
    { headers: { Accept: "application/json" } },
  );
  if (!response.ok) {
    throw new Error(`Trailer request failed with status ${response.status}.`);
  }
  const data = await response.json();
  return data.results;
}

async function searchTmdbMovieId(movie) {
  const query = encodeURIComponent(String(movie?.title || "").trim());
  if (!query) return null;
  const year = movie?.releaseYear ? `&year=${movie.releaseYear}` : "";
  const response = await fetch(
    `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&language=vi-VN&query=${query}${year}`,
    { headers: { Accept: "application/json" } },
  );
  if (!response.ok) {
    throw new Error(`Trailer search failed with status ${response.status}.`);
  }
  const data = await response.json();
  return data?.results?.[0]?.id ?? null;
}

export default function MovieDetailModal({
  movie,
  currentUser,
  isFavorite,
  onClose,
  onToggleFavorite,
  onRequestLogin,
}) {
  const [reviews, setReviews] = useState(() =>
    readJsonStorage(`movie_comments_${movie._id}`, [], (value) =>
      Array.isArray(value),
    ),
  );
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const [playbackUrl, setPlaybackUrl] = useState("");
  const [playbackError, setPlaybackError] = useState("");
  const [loadingPlayback, setLoadingPlayback] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const directUrl = resolveDirectMediaUrl(movie);

  const playMovie = async () => {
    setPlaybackError("");
    if (directUrl) {
      setPlaybackUrl(directUrl);
      return;
    }
    if (!TMDB_API_KEY) {
      setPlaybackError(
        "Phim hiện chưa có nguồn phát video trong hệ thống Admin.",
      );
      return;
    }

    setLoadingPlayback(true);
    try {
      const tmdbId = /^\d+$/.test(String(movie._id))
        ? movie._id
        : await searchTmdbMovieId(movie);
      if (!tmdbId) {
        setPlaybackError("Phim này chưa có video hoặc trailer để phát.");
        return;
      }

      let key = pickTrailerKey(await fetchTmdbVideos(tmdbId));
      if (!key) {
        key = pickTrailerKey(await fetchTmdbVideos(tmdbId, "en-US"));
      }
      if (!key) {
        setPlaybackError("Phim này chưa có video hoặc trailer để phát.");
        return;
      }
      setPlaybackUrl(`https://www.youtube.com/watch?v=${key}`);
    } catch (error) {
      console.error("Could not load a movie trailer.", error);
      setPlaybackError("Không thể tải video/trailer. Vui lòng thử lại.");
    } finally {
      setLoadingPlayback(false);
    }
  };

  const addReview = (event) => {
    event.preventDefault();
    if (!currentUser) {
      onRequestLogin();
      return;
    }
    const text = comment.trim();
    if (!text) return;

    const nextReviews = [
      {
        id: `${Date.now()}`,
        userName: currentUser.name || currentUser.email || "Thành viên",
        rating,
        text,
        date: new Date().toLocaleDateString("vi-VN"),
      },
      ...reviews,
    ];
    setReviews(nextReviews);
    writeJsonStorage(`movie_comments_${movie._id}`, nextReviews);
    setComment("");
    setRating(5);
  };

  const youtubeId = playbackUrl ? getYoutubeId(playbackUrl) : null;
  const isEmbedLink =
    playbackUrl &&
    !youtubeId &&
    !/\.(mp4|webm|ogg|m3u8)(\?.*)?$/i.test(playbackUrl) &&
    /\/embed\/|player/i.test(playbackUrl);

  return (
    <div
      className="movie-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="movie-detail-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="movie-detail-title"
      >
        <button
          type="button"
          className="movie-detail-modal__close"
          onClick={onClose}
          aria-label="Đóng chi tiết phim"
        >
          <X size={20} />
        </button>

        <div className="movie-detail-modal__player">
          {playbackUrl ? (
            youtubeId ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?autoplay=1&rel=0`}
                title={`Trình phát ${movie.title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : isEmbedLink ? (
              <iframe
                src={playbackUrl}
                title={`Trình phát ${movie.title}`}
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            ) : (
              <video src={playbackUrl} controls autoPlay playsInline />
            )
          ) : (
            <>
              <img
                src={movie.backdropUrl || movie.posterUrl}
                alt={movie.title}
                onError={(event) => event.currentTarget.removeAttribute("src")}
              />
              <div className="movie-detail-modal__player-overlay">
                <button
                  type="button"
                  className="movie-detail-modal__play"
                  onClick={playMovie}
                  disabled={loadingPlayback}
                >
                  <Play size={19} fill="currentColor" />
                  {loadingPlayback
                    ? "Đang tải..."
                    : directUrl
                      ? "Xem phim ngay"
                      : "Xem trailer"}
                </button>
                {playbackError && (
                  <p className="movie-detail-modal__play-error" role="status">
                    {playbackError}
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        <div className="movie-detail-modal__content">
          <div className="movie-detail-modal__heading">
            <div>
              <span className="movie-detail-modal__eyebrow">MOVIE APP</span>
              <h2 id="movie-detail-title">{movie.title}</h2>
            </div>
            <button
              type="button"
              className={
                isFavorite
                  ? "movie-detail-modal__favorite is-active"
                  : "movie-detail-modal__favorite"
              }
              onClick={() => onToggleFavorite(movie)}
              aria-pressed={isFavorite}
            >
              <Heart size={17} fill={isFavorite ? "currentColor" : "none"} />
              {isFavorite ? "Đã lưu" : "Danh sách của tôi"}
            </button>
          </div>

          <div className="movie-detail-modal__meta">
            <span className="movie-detail-modal__rating">
              <Star size={15} fill="currentColor" />
              {Number(movie.rating || 0).toFixed(1)}
            </span>
            {movie.releaseYear && (
              <span className="movie-detail-modal__badge">
                {movie.releaseYear}
              </span>
            )}
            {movie.country && (
              <span className="movie-detail-modal__badge">{movie.country}</span>
            )}
            {movie.category && (
              <span className="movie-detail-modal__badge">
                {movie.category}
              </span>
            )}
          </div>

          <p className="movie-detail-modal__description">
            {movie.description || "Chưa có mô tả cho bộ phim này."}
          </p>

          <section className="movie-reviews" aria-label="Đánh giá và bình luận">
            <h3>Đánh giá và bình luận</h3>
            <form className="movie-review-form" onSubmit={addReview}>
              <label>
                Đánh giá
                <select
                  value={rating}
                  onChange={(event) => setRating(Number(event.target.value))}
                >
                  {[5, 4, 3, 2, 1].map((score) => (
                    <option key={score} value={score}>
                      {score} sao
                    </option>
                  ))}
                </select>
              </label>
              <textarea
                rows="3"
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                placeholder={
                  currentUser
                    ? "Chia sẻ cảm nghĩ của bạn..."
                    : "Đăng nhập để viết bình luận."
                }
                aria-label="Viết bình luận"
              />
              <button type="submit" className="movie-review-form__submit">
                <Send size={15} />
                Gửi bình luận
              </button>
            </form>

            {reviews.length ? (
              <ul className="movie-review-list">
                {reviews.map((review) => (
                  <li key={review.id}>
                    <div className="movie-review-list__heading">
                      <strong>{review.userName}</strong>
                      <span>
                        ★ {review.rating} · {review.date}
                      </span>
                    </div>
                    <p>{review.text}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="movie-review-list__empty">
                Chưa có bình luận nào. Hãy chia sẻ cảm nhận đầu tiên.
              </p>
            )}
          </section>
        </div>
      </section>
    </div>
  );
}
