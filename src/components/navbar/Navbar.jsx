import { useState } from "react";
import {
  Bell,
  ChevronDown,
  Clock3,
  Download,
  Film,
  Heart,
  LogOut,
  Search,
  Smartphone,
  Ticket,
  UserRound,
  X,
} from "lucide-react";
import "./Navbar.css";

const mainLinks = [
  { label: "Trang chủ", href: "#top", view: "home" },
  { label: "Truyền hình", href: "#live-tv", view: "live-tv" },
  { label: "Phim mới", href: "#new", view: "new" },
  { label: "Phim lẻ", href: "#movies", view: "movies" },
  { label: "Phim bộ", href: "#series", view: "series" },
  { label: "TV Show", href: "#tv-show", view: "tv-show" },
  { label: "Thiếu nhi", href: "#kids", view: "kids" },
];

export default function Navbar({
  categories,
  searchTerm,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  countries,
  years,
  selectedCountry,
  onSelectCountry,
  selectedYear,
  onSelectYear,
  sortBy,
  onSelectSort,
  activeView,
  onSelectView,
  currentUser,
  onRequestLogin,
  onLogout,
  onRequestVip,
  recentMovies = [],
  favoriteCount = 0,
  notifications = [],
  onSelectNotification,
}) {
  const [openPanel, setOpenPanel] = useState("");
  const [code, setCode] = useState("");
  const [codeMessage, setCodeMessage] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const notificationItems =
    Array.isArray(notifications) && notifications.length > 0
      ? notifications.slice(0, 5)
      : recentMovies.slice(0, 3).map((movie) => ({
          id: `recent-${movie._id}`,
          movieId: movie._id,
          movie,
          title: movie.title,
          text: `Đã thêm ${movie.title} vào mục Đang xem.`,
          read: false,
        }));

  const hasUnreadNotification =
    Array.isArray(notifications) && notifications.length > 0
      ? notifications.some((item) => !item.read)
      : recentMovies.length > 0;

  const handleNotificationClick = (item) => {
    setOpenPanel("");
    if (onSelectNotification) {
      onSelectNotification(item);
      return;
    }
    if (item.movie) {
      onSelectView("history");
    }
  };

  const selectNavLink = (link) => {
    const nextView = link.view || "home";
    setOpenPanel("");
    onSearchChange("");
    onSelectCountry("Tất cả");
    onSelectYear("Tất cả");
    if (nextView === "home") {
      onSelectCategory("Tất cả");
    }
    onSelectView(nextView);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submitCode = (event) => {
    event.preventDefault();
    setCodeMessage(
      code.trim()
        ? "Máy chủ Movie App chưa hỗ trợ kiểm tra mã. Mã chưa được áp dụng."
        : "Vui lòng nhập mã trước khi tiếp tục.",
    );
  };

  return (
    <header id="top" className="movie-navbar">
      <div className="movie-navbar__main">
        <a
          className="movie-brand"
          href="#top"
          aria-label="Movie App - Trang chủ"
          onClick={(event) => {
            event.preventDefault();
            selectNavLink(mainLinks[0]);
          }}
        >
          <Film size={28} strokeWidth={2.2} />
          <span>
            MOVIE<span>APP</span>
          </span>
        </a>

        <nav className="movie-navbar__links" aria-label="Điều hướng chính">
          {mainLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={activeView === link.view ? "is-active" : ""}
              onClick={(event) => {
                event.preventDefault();
                selectNavLink(link);
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="movie-navbar__tools">
          <button
            type="button"
            className="movie-vip-button"
            onClick={onRequestVip}
            aria-label="Đặc quyền VIP"
          >
            <span>ĐẶC QUYỀN VIP</span>
          </button>

          <button
            type="button"
            className="movie-voucher-button"
            onClick={() =>
              setOpenPanel(openPanel === "voucher" ? "" : "voucher")
            }
          >
            Nhập mã
          </button>

          <div className={`movie-search ${searchOpen ? "is-expanded" : ""}`}>
            <button
              type="button"
              className="movie-search__toggle"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label={searchOpen ? "Đóng tìm kiếm" : "Mở tìm kiếm"}
            >
              <Search size={19} />
            </button>
            <input
              type="text"
              placeholder="Phim, thể loại, diễn viên..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
            />
            {searchOpen && searchTerm && (
              <button
                type="button"
                className="movie-search__clear"
                onClick={() => onSearchChange("")}
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="movie-navbar__panel-anchor">
            {openPanel === "voucher" && (
              <div className="movie-navbar__popover movie-navbar__popover--voucher">
                <div className="movie-navbar__popover-heading">
                  <strong>Nhập mã ưu đãi</strong>
                  <button
                    type="button"
                    onClick={() => setOpenPanel("")}
                    aria-label="Đóng"
                  >
                    <X size={16} />
                  </button>
                </div>
                <form onSubmit={submitCode}>
                  <label htmlFor="voucher-code">Mã ưu đãi</label>
                  <input
                    id="voucher-code"
                    value={code}
                    onChange={(event) => {
                      setCode(event.target.value);
                      setCodeMessage("");
                    }}
                    placeholder="Nhập mã của bạn"
                  />
                  <button type="submit">Kiểm tra mã</button>
                </form>
                {codeMessage && <p role="status">{codeMessage}</p>}
              </div>
            )}
          </div>

          <div className="movie-navbar__panel-anchor movie-navbar__desktop-only">
            <button
              type="button"
              className="movie-navbar__icon-button"
              onClick={() => setOpenPanel(openPanel === "app" ? "" : "app")}
              aria-label="Tải ứng dụng"
              aria-expanded={openPanel === "app"}
            >
              <Download size={19} />
            </button>
            {openPanel === "app" && (
              <div className="movie-navbar__popover movie-navbar__popover--app">
                <Smartphone size={22} />
                <strong>Movie App trên điện thoại</strong>
                <p>
                  Mở trang này bằng trình duyệt di động rồi chọn “Thêm vào màn
                  hình chính”.
                </p>
              </div>
            )}
          </div>

          <div className="movie-navbar__panel-anchor">
            <button
              type="button"
              className="movie-navbar__icon-button"
              onClick={() =>
                setOpenPanel(
                  openPanel === "notifications" ? "" : "notifications",
                )
              }
              aria-label="Thông báo"
              aria-expanded={openPanel === "notifications"}
            >
              <Bell size={19} />
              {hasUnreadNotification && (
                <span className="movie-navbar__notification-dot" />
              )}
            </button>
            {openPanel === "notifications" && (
              <div className="movie-navbar__popover movie-navbar__popover--notifications">
                <div className="movie-navbar__popover-heading">
                  <strong>Thông báo</strong>
                  <button
                    type="button"
                    onClick={() => setOpenPanel("")}
                    aria-label="Đóng"
                  >
                    <X size={16} />
                  </button>
                </div>
                {notificationItems.length > 0 ? (
                  notificationItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`movie-navbar__notification-item ${item.read ? "is-read" : ""}`}
                      onClick={() => handleNotificationClick(item)}
                    >
                      {item.text || (
                        <>
                          Đã thêm <strong>{item.title}</strong> vào mục Đang
                          xem.
                        </>
                      )}
                    </button>
                  ))
                ) : (
                  <p>Chưa có thông báo mới.</p>
                )}
              </div>
            )}
          </div>

          <div className="movie-navbar__panel-anchor">
            {currentUser ? (
              <>
                <button
                  type="button"
                  className="movie-navbar__account-button"
                  onClick={() =>
                    setOpenPanel(openPanel === "profile" ? "" : "profile")
                  }
                  aria-label={`Tài khoản ${currentUser.name || currentUser.email}`}
                  aria-expanded={openPanel === "profile"}
                >
                  {currentUser.avatar ? (
                    <img
                      src={currentUser.avatar}
                      alt=""
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />
                  ) : (
                    <UserRound size={19} />
                  )}
                  <ChevronDown size={13} />
                </button>
                {openPanel === "profile" && (
                  <div className="movie-navbar__popover movie-navbar__popover--profile">
                    <strong>{currentUser.name || "Tài khoản Movie App"}</strong>
                    <span>{currentUser.email}</span>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectView("profile");
                        setOpenPanel("");
                      }}
                    >
                      Hồ sơ cá nhân
                    </button>
                    <button type="button" onClick={onLogout}>
                      <LogOut size={15} /> Đăng xuất
                    </button>
                  </div>
                )}
              </>
            ) : (
              <button
                type="button"
                className="movie-navbar__account-button"
                onClick={onRequestLogin}
                aria-label="Đăng nhập"
              >
                <UserRound size={19} />
              </button>
            )}
          </div>
        </div>

        <div className="movie-navbar__mobile-actions">
          <button
            type="button"
            onClick={() => onRequestVip()}
            aria-label="Đặc quyền VIP"
          >
            <Ticket size={17} />
          </button>
          <button
            type="button"
            onClick={() => onSelectView("favorites")}
            aria-label={`Danh sách của tôi, ${favoriteCount} phim`}
          >
            <Heart size={18} />
          </button>
          <button type="button" onClick={onRequestLogin} aria-label="Tài khoản">
            <UserRound size={18} />
          </button>
        </div>
      </div>

      {activeView !== "profile" && (
        <>
          <nav className="movie-navbar__subnav" aria-label="Thể loại phim">
            <div className="movie-navbar__subnav-inner">
              <span className="movie-navbar__subnav-label">Khám phá</span>
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  className={selectedCategory === category ? "is-active" : ""}
                  onClick={() => {
                    onSelectView("home");
                    onSelectCategory(category);
                    document
                      .getElementById("movie-rows")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {category}
                </button>
              ))}
              <button
                type="button"
                className={activeView === "favorites" ? "is-active" : ""}
                onClick={() => onSelectView("favorites")}
              >
                <Heart size={14} /> Danh sách của tôi
              </button>
              <button
                type="button"
                className={activeView === "history" ? "is-active" : ""}
                onClick={() => onSelectView("history")}
              >
                <Clock3 size={14} /> Đang xem
              </button>
            </div>
          </nav>
          <div className="movie-navbar__filters" aria-label="Bộ lọc phim">
            <label>
              Quốc gia
              <select
                value={selectedCountry}
                onChange={(event) => onSelectCountry(event.target.value)}
              >
                <option value="Tất cả">Tất cả</option>
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Năm
              <select
                value={selectedYear}
                onChange={(event) => onSelectYear(event.target.value)}
              >
                <option value="Tất cả">Tất cả</option>
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Sắp xếp
              <select
                value={sortBy}
                onChange={(event) => onSelectSort(event.target.value)}
              >
                <option value="popular">Mới nhất</option>
                <option value="rating">Đánh giá cao</option>
                <option value="title">Tên A–Z</option>
              </select>
            </label>
          </div>
        </>
      )}
    </header>
  );
}
