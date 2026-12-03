import { useRef, useState } from "react";
import "./AccountSettingsView.css";
import { Crown, LogOut, MonitorPlay, Shield, UserCheck } from "lucide-react";
import { API_URL } from "../../utils/api";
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
  profileAvatar = "",
  profileMessage,
  savingProfile,
  onChangeName,
  onChangeBio,
  onChangeAvatar,
  onSaveProfile,
  onOpenLogin,
  onOpenVip,
  onLogout,
  favoriteCount = 0,
  historyCount = 0,
  darkMode = true,
  onToggleDarkMode,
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
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMsg, setPasswordMsg] = useState("");
  const [isPasswordSuccess, setIsPasswordSuccess] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const avatarInputRef = useRef(null);

  const handleSectionChange = (nextSection) => {
    setPrefSavedMsg("");
    setPasswordMsg("");
    setIsPasswordSuccess(false);
    setSection(nextSection);
  };

  const handleSavePrefs = (event) => {
    event.preventDefault();
    writeJsonStorage("movie_player_prefs", prefs);
    setPrefSavedMsg("Đã lưu cài đặt xem & giao diện trên thiết bị này.");
  };

  const handleAvatarClick = () => {
    if (!currentUser) {
      onOpenLogin?.();
      return;
    }
    avatarInputRef.current?.click();
  };

  const handleAvatarFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setPasswordMsg("");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onChangeAvatar?.(reader.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const handleChangePassword = async (event) => {
    event.preventDefault();
    setPasswordMsg("");
    setIsPasswordSuccess(false);

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordMsg(
        "Vui lòng nhập đầy đủ mật khẩu hiện tại, mật khẩu mới và xác nhận.",
      );
      return;
    }
    if (newPassword.length < 6) {
      setPasswordMsg("Mật khẩu mới phải có ít nhất 6 ký tự.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordMsg("Mật khẩu mới và xác nhận mật khẩu không khớp.");
      return;
    }

    const token = localStorage.getItem("movie_token");
    if (!token) {
      onOpenLogin?.();
      return;
    }

    setChangingPassword(true);
    try {
      const response = await fetch(`${API_URL}/users/change-password`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await response.json();
      if (!response.ok) {
        setPasswordMsg(data.message || "Không thể đổi mật khẩu.");
        return;
      }
      setPasswordMsg(data.message || "Đổi mật khẩu thành công.");
      setIsPasswordSuccess(true);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      console.error("Could not change password.", error);
      setPasswordMsg("Không thể kết nối máy chủ. Mật khẩu chưa được đổi.");
    } finally {
      setChangingPassword(false);
    }
  };

  const previewAvatar = profileAvatar || currentUser?.avatar || "";
  const avatarLetter = (
    profileName ||
    currentUser?.name ||
    currentUser?.email ||
    "M"
  )
    .trim()
    .charAt(0)
    .toUpperCase();

  return (
    <section className="vie-account-shell" aria-label="Tài khoản và cài đặt">
      <aside className="vie-account-sidebar">
        <div className="vie-account-card">
          <button
            type="button"
            className="vie-account-avatar vie-account-avatar--button"
            onClick={handleAvatarClick}
            title={
              currentUser
                ? "Bấm để đổi ảnh đại diện"
                : "Đăng nhập để đổi ảnh đại diện"
            }
            aria-label="Đổi ảnh đại diện"
          >
            {previewAvatar ? (
              <img src={previewAvatar} alt="" />
            ) : (
              <span>{avatarLetter}</span>
            )}
          </button>
          <input
            ref={avatarInputRef}
            type="file"
            accept="image/*"
            onChange={handleAvatarFile}
            hidden
          />
          <div className="vie-account-identity">
            <span className="vie-account-badge">
              {currentUser?.isVip ? "THÀNH VIÊN VIP" : "TÀI KHOẢN MOVIE APP"}
            </span>
            <h2>{profileName || currentUser?.name || "Khách tham quan"}</h2>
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
            onClick={() => handleSectionChange("profile")}
          >
            <UserCheck size={17} />
            <span>Thông tin tài khoản</span>
          </button>
          <button
            type="button"
            className={section === "vip" ? "is-active" : ""}
            onClick={() => handleSectionChange("vip")}
          >
            <Crown size={17} />
            <span>Gói VIP & Đặc quyền</span>
          </button>
          <button
            type="button"
            className={section === "preferences" ? "is-active" : ""}
            onClick={() => handleSectionChange("preferences")}
          >
            <MonitorPlay size={17} />
            <span>Cài đặt xem & Giao diện</span>
          </button>
          <button
            type="button"
            className={section === "security" ? "is-active" : ""}
            onClick={() => handleSectionChange("security")}
          >
            <Shield size={17} />
            <span>Bảo mật & Phiên đăng nhập</span>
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
                Bấm vào ảnh đại diện để chọn ảnh mới, cập nhật tên hiển thị và
                lời giới thiệu rồi bấm Lưu thay đổi.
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
              <h3>Gói VIP & Nâng cấp</h3>
              <p>
                Quản lý trạng thái thành viên và gửi yêu cầu nâng cấp các gói 1
                tháng, 6 tháng hoặc 1 năm.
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
              <h3>Tùy chọn xem phim & Hiển thị</h3>
              <p>
                Các thiết lập này được lưu cục bộ trên trình duyệt hiện tại.
              </p>
            </div>
            <form className="vie-account-prefs-form" onSubmit={handleSavePrefs}>
              <label className="vie-account-toggle">
                <input
                  type="checkbox"
                  checked={Boolean(darkMode)}
                  onChange={() => onToggleDarkMode?.()}
                />
                <span>
                  Chế độ giao diện tối (Tắt để chuyển sang chế độ sáng)
                </span>
              </label>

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
              <h3>Phiên đăng nhập & Đổi mật khẩu</h3>
              <p>
                Kiểm tra tình trạng đăng nhập, đổi mật khẩu tài khoản hoặc đăng
                xuất khỏi thiết bị này.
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
              <>
                <form
                  className="movie-profile-form"
                  onSubmit={handleChangePassword}
                >
                  <label>
                    Mật khẩu hiện tại
                    <input
                      type="password"
                      value={currentPassword}
                      onChange={(event) =>
                        setCurrentPassword(event.target.value)
                      }
                      required
                    />
                  </label>
                  <label>
                    Mật khẩu mới
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(event) => setNewPassword(event.target.value)}
                      required
                    />
                  </label>
                  <label>
                    Xác nhận mật khẩu mới
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(event) =>
                        setConfirmPassword(event.target.value)
                      }
                      required
                    />
                  </label>
                  {passwordMsg && (
                    <p
                      className="vie-account-feedback"
                      role="status"
                      style={{
                        color: isPasswordSuccess ? "#4ade80" : "#fb7185",
                      }}
                    >
                      {passwordMsg}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="movie-hero__button"
                    disabled={changingPassword}
                  >
                    {changingPassword ? "Đang cập nhật..." : "Đổi mật khẩu"}
                  </button>
                </form>

                <button
                  type="button"
                  className="vie-account-logout vie-account-logout--inline"
                  onClick={onLogout}
                >
                  <LogOut size={16} />
                  <span>Đăng xuất khỏi thiết bị này</span>
                </button>
              </>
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
