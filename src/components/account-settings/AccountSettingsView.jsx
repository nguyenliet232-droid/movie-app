import { useEffect, useState } from "react";
import "./AccountSettingsView.css";
import { Crown, LogOut, MonitorPlay, Shield, UserCheck } from "lucide-react";
import { readJsonStorage, writeJsonStorage } from "../../utils/storage";

const DEFAULT_PREFS = {
  autoplayNext: true,
  defaultQuality: "1080p",
  compactRows: false,
};

export default function AccountSettingsView({
  currentUser,
  profileName,
  profileBio,
  profileMessage,
  savingProfile,
  onChangeName,
  onChangeBio,
  onSaveProfile,
  onOpenLogin,
  onOpenVip,
  onLogout,
  favoriteCount = 0,
  historyCount = 0,
}) {
  const [section, setSection] = useState("profile");
  const [prefs, setPrefs] = useState(() =>
    readJsonStorage(
      "movie_player_prefs",
      DEFAULT_PREFS,
      (value) => value && typeof value === "object" && !Array.isArray(value),
    ),
  );
  const [prefSavedMsg, setPrefSavedMsg] = useState("");

  useEffect(() => {
    setPrefSavedMsg("");
  }, [section]);

  const handleSavePrefs = (event) => {
    event.preventDefault();
    writeJsonStorage("movie_player_prefs", prefs);
    setPrefSavedMsg("Đã lưu cài đặt xem & giao diện trên thiết bị này.");
  };

  const avatarLetter = (currentUser?.name || currentUser?.email || "M")
    .trim()
    .charAt(0)
    .toUpperCase();

  return (
    <section className="vie-account-shell" aria-label="Tài khoản và cài đặt">
      <aside className="vie-account-sidebar">
        <div className="vie-account-card">
          <div className="vie-account-avatar" aria-hidden="true">
            {currentUser?.avatar ? (
              <img src={currentUser.avatar} alt="" />
            ) : (
              <span>{avatarLetter}</span>
            )}
          </div>
          <div className="vie-account-identity">
            <span className="vie-account-badge">
              {currentUser?.isVip ? "THÀNH VIÊN VIP" : "TÀI KHOẢN MOVIE APP"}
            </span>
            <h2>{currentUser?.name || "Khách tham quan"}</h2>
            <p>{currentUser?.email || "Chưa đăng nhập tài khoản"}</p>
          </div>
        </div>

        <div className="vie-account-stats">
          <div>
            <strong>{favoriteCount}</strong>
            <span>Yêu thích</span>
          </div>
          <div>
            <strong>{historyCount}</strong>
            <span>Đã xem</span>
          </div>
        </div>

        <nav className="vie-account-nav" aria-label="Danh mục tài khoản">
          <button
            type="button"
            className={section === "profile" ? "is-active" : ""}
            onClick={() => setSection("profile")}
          >
            <UserCheck size={17} />
            <span>Thông tin tài khoản</span>
          </button>
          <button
            type="button"
            className={section === "vip" ? "is-active" : ""}
            onClick={() => setSection("vip")}
          >
            <Crown size={17} />
            <span>Gói VIP &amp; Đặc quyền</span>
          </button>
          <button
            type="button"
            className={section === "preferences" ? "is-active" : ""}
            onClick={() => setSection("preferences")}
          >
            <MonitorPlay size={17} />
            <span>Cài đặt xem &amp; Giao diện</span>
          </button>
          <button
            type="button"
            className={section === "security" ? "is-active" : ""}
            onClick={() => setSection("security")}
          >
            <Shield size={17} />
            <span>Bảo mật &amp; Phiên đăng nhập</span>
          </button>
        </nav>

        {currentUser && (
          <button
            type="button"
            className="vie-account-logout"
            onClick={onLogout}
          >
            <LogOut size={16} />
            <span>Đăng xuất</span>
          </button>
        )}
      </aside>

      <div className="vie-account-content">
        {section === "profile" && (
          <div className="vie-account-panel">
            <div className="vie-account-panel__head">
              <span className="movie-detail-modal__eyebrow">TÀI KHOẢN</span>
              <h3>Thông tin cá nhân</h3>
              <p>
                Cập nhật tên hiển thị và lời giới thiệu cho tài khoản Movie App
                của bạn.
              </p>
            </div>

            {currentUser ? (
              <form className="movie-profile-form" onSubmit={onSaveProfile}>
                <label>
                  Email đăng nhập
                  <input
                    type="email"
                    value={currentUser.email || ""}
                    disabled
                  />
                </label>
                <label>
                  Tên hiển thị
                  <input
                    required
                    value={profileName}
                    onChange={(event) => onChangeName(event.target.value)}
                  />
                </label>
                <label>
                  Giới thiệu
                  <textarea
                    rows="3"
                    placeholder="Chia sẻ gu phim yêu thích của bạn..."
                    value={profileBio}
                    onChange={(event) => onChangeBio(event.target.value)}
                  />
                </label>
                {profileMessage && (
                  <p className="vie-account-feedback" role="status">
                    {profileMessage}
                  </p>
                )}
                <button
                  type="submit"
                  className="movie-hero__button"
                  disabled={savingProfile}
                >
                  {savingProfile ? "Đang lưu..." : "Lưu thay đổi"}
                </button>
              </form>
            ) : (
              <div className="vie-account-guest">
                <p>
                  Đăng nhập để đồng bộ danh sách yêu thích, lịch sử xem và cập
                  nhật hồ sơ trên máy chủ.
                </p>
                <button
                  type="button"
                  className="movie-hero__button"
                  onClick={onOpenLogin}
                >
                  Đăng nhập ngay
                </button>
              </div>
            )}
          </div>
        )}

        {section === "vip" && (
          <div className="vie-account-panel">
            <div className="vie-account-panel__head">
              <span className="movie-detail-modal__eyebrow">ĐẶC QUYỀN</span>
              <h3>Gói VIP &amp; Nâng cấp</h3>
              <p>
                Quản lý trạng thái thành viên và gửi yêu cầu nâng cấp các gói 1
                tháng, 6 tháng hoặc Vĩnh viễn.
              </p>
            </div>
            <div className="vie-account-vip-box">
              <div>
                <strong>
                  Trạng thái hiện tại:{" "}
                  {currentUser?.isVip
                    ? "Đang hoạt động VIP"
                    : "Tài khoản thường"}
                </strong>
                <p>
                  Chọn gói phù hợp để gửi yêu cầu kích hoạt quyền lợi trên hệ
                  thống tài khoản.
                </p>
              </div>
              <button
                type="button"
                className="movie-vip-button"
                onClick={onOpenVip}
              >
                Mở bảng gói VIP
              </button>
            </div>
          </div>
        )}

        {section === "preferences" && (
          <div className="vie-account-panel">
            <div className="vie-account-panel__head">
              <span className="movie-detail-modal__eyebrow">CÀI ĐẶT</span>
              <h3>Tùy chọn xem phim &amp; Hiển thị</h3>
              <p>
                Các thiết lập này được lưu cục bộ trên trình duyệt hiện tại.
              </p>
            </div>
            <form className="vie-account-prefs-form" onSubmit={handleSavePrefs}>
              <label className="vie-account-field">
                <span>Chất lượng phát ưu tiên</span>
                <select
                  value={prefs.defaultQuality}
                  onChange={(event) =>
                    setPrefs((prev) => ({
                      ...prev,
                      defaultQuality: event.target.value,
                    }))
                  }
                >
                  <option value="4K">Ultra HD 4K</option>
                  <option value="1080p">Full HD 1080p</option>
                  <option value="720p">HD 720p</option>
                  <option value="auto">Tự động theo mạng</option>
                </select>
              </label>

              <label className="vie-account-toggle">
                <input
                  type="checkbox"
                  checked={Boolean(prefs.autoplayNext)}
                  onChange={(event) =>
                    setPrefs((prev) => ({
                      ...prev,
                      autoplayNext: event.target.checked,
                    }))
                  }
                />
                <span>Tự động phát nội dung đề xuất tiếp theo</span>
              </label>

              <label className="vie-account-toggle">
                <input
                  type="checkbox"
                  checked={Boolean(prefs.compactRows)}
                  onChange={(event) =>
                    setPrefs((prev) => ({
                      ...prev,
                      compactRows: event.target.checked,
                    }))
                  }
                />
                <span>Thu gọn khoảng cách giữa các hàng phim</span>
              </label>

              {prefSavedMsg && (
                <p className="vie-account-feedback" role="status">
                  {prefSavedMsg}
                </p>
              )}

              <button type="submit" className="movie-hero__button">
                Lưu cài đặt
              </button>
            </form>
          </div>
        )}

        {section === "security" && (
          <div className="vie-account-panel">
            <div className="vie-account-panel__head">
              <span className="movie-detail-modal__eyebrow">BẢO MẬT</span>
              <h3>Phiên đăng nhập &amp; Dữ liệu</h3>
              <p>
                Kiểm tra tình trạng đăng nhập và quản lý phiên làm việc trên
                trình duyệt này.
              </p>
            </div>
            <div className="vie-account-info-list">
              <div>
                <span>Trạng thái xác thực</span>
                <strong>
                  {currentUser ? "Đã đăng nhập" : "Chưa đăng nhập"}
                </strong>
              </div>
              <div>
                <span>Email liên kết</span>
                <strong>{currentUser?.email || "—"}</strong>
              </div>
            </div>
            {currentUser ? (
              <button
                type="button"
                className="vie-account-logout vie-account-logout--inline"
                onClick={onLogout}
              >
                <LogOut size={16} />
                <span>Đăng xuất khỏi thiết bị này</span>
              </button>
            ) : (
              <button
                type="button"
                className="movie-hero__button"
                onClick={onOpenLogin}
              >
                Đăng nhập tài khoản
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
