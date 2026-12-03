import {
  Film,
  ShieldCheck,
  Lock,
  QrCode,
  Smartphone,
  Play,
} from "lucide-react";
import "./Footer.css";

export default function Footer({
  onSelectView,
  onSelectCategory,
  onSelectInfoPage,
}) {
  const handleInfoClick = (event, pageKey) => {
    event.preventDefault();
    onSelectInfoPage?.(pageKey);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleHomeClick = (event) => {
    event.preventDefault();
    onSelectCategory?.("Tất cả");
    onSelectView?.("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="movie-footer">
      {/* Tầng trên: Logo + Huy hiệu chứng nhận & 3 cột điều hướng */}
      <div className="movie-footer__top">
        <div className="movie-footer__brand-col">
          <a
            href="#home"
            className="movie-footer__brand"
            onClick={handleHomeClick}
          >
            <Film size={30} color="#f43f5e" />
            <span>
              MOVIE<span>APP</span>
            </span>
          </a>

          <div className="movie-footer__badges" aria-label="Chứng nhận dịch vụ">
            <div className="movie-footer__badge movie-footer__badge--gov">
              <ShieldCheck size={18} />
              <div>
                <strong>ĐÃ THÔNG BÁO</strong>
                <span>BỘ CÔNG THƯƠNG</span>
              </div>
            </div>

            <div className="movie-footer__badge movie-footer__badge--dmca">
              <span className="movie-footer__badge-tag">DMCA</span>
              <span>PROTECTED</span>
            </div>

            <div className="movie-footer__badge movie-footer__badge--pci">
              <Lock size={15} />
              <div>
                <strong>PCI DSS</strong>
                <span>COMPLIANT</span>
              </div>
            </div>
          </div>
        </div>

        <div className="movie-footer__columns">
          <div className="movie-footer__col">
            <h3>GIỚI THIỆU</h3>
            <ul>
              <li>
                <a
                  href="#about"
                  onClick={(event) => handleInfoClick(event, "about")}
                >
                  Giới Thiệu Về Movie App
                </a>
              </li>
            </ul>
          </div>

          <div className="movie-footer__col">
            <h3>QUY ĐỊNH</h3>
            <ul>
              <li>
                <a
                  href="#contract"
                  onClick={(event) => handleInfoClick(event, "contract")}
                >
                  Hợp Đồng Điện Tử
                </a>
              </li>
              <li>
                <a
                  href="#terms"
                  onClick={(event) => handleInfoClick(event, "terms")}
                >
                  Điều Khoản Và Điều Kiện
                </a>
              </li>
              <li>
                <a
                  href="#privacy"
                  onClick={(event) => handleInfoClick(event, "privacy")}
                >
                  Chính Sách Bảo Vệ Thông Tin Cá Nhân
                </a>
              </li>
              <li>
                <a
                  href="#consumer"
                  onClick={(event) => handleInfoClick(event, "consumer")}
                >
                  Chính Sách Bảo Vệ Người Tiêu Dùng Dễ Bị Tổn Thương
                </a>
              </li>
              <li>
                <a
                  href="#social-terms"
                  onClick={(event) => handleInfoClick(event, "social-terms")}
                >
                  Thỏa Thuận Sử Dụng Dịch Vụ Mạng Xã Hội
                </a>
              </li>
            </ul>
          </div>

          <div className="movie-footer__col">
            <h3>THÔNG TIN</h3>
            <ul>
              <li>
                <a
                  href="#news"
                  onClick={(event) => handleInfoClick(event, "news")}
                >
                  Thông Báo
                </a>
              </li>
              <li>
                <a
                  href="#help"
                  onClick={(event) => handleInfoClick(event, "help")}
                >
                  Trung Tâm Hỗ Trợ
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(event) => handleInfoClick(event, "contact")}
                >
                  Liên Hệ
                </a>
              </li>
              <li>
                <a
                  href="#feedback"
                  onClick={(event) => handleInfoClick(event, "feedback")}
                >
                  Góp Ý
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Tầng dưới: Thông tin pháp lý bên trái & QR tải ứng dụng bên phải */}
      <div className="movie-footer__bottom">
        <div className="movie-footer__legal">
          <p>
            Công ty Cổ phần Movie App - Địa chỉ: Tầng 5, 222 Pasteur, Phường
            Xuân Hòa, Thành phố Hồ Chí Minh
          </p>
          <p>Email: support@movieapp.vn | Hotline: 1800.599.920 (miễn phí)</p>
          <p>
            Giấy phép Cung cấp Dịch vụ Phát thanh, Truyền hình trả tiền số
            247/GP-BTTTT cấp ngày 21/07/2023
          </p>
          <p>
            Giấy phép Cung cấp Dịch vụ Mạng xã hội số 17/GP-BVHTTDL cấp ngày
            06/02/2026
          </p>
          <p>
            Giấy Chứng Nhận Đăng Ký Doanh Nghiệp số: 0314415573 do Sở Kế Hoạch
            Đầu Tư Thành Phố Hồ Chí Minh cấp ngày 19/05/2017
          </p>
          <p>
            Giấy Chứng Nhận Đăng Ký Kết Nối Để Cung Cấp Dịch Vụ Nội Dung Thông
            Tin Trên Mạng Viễn Thông Di Động số 284/GCN-CVT do Cục Viễn Thông
            cấp ngày 13/06/2025
          </p>
        </div>

        <div className="movie-footer__download">
          <div className="movie-footer__qr" aria-label="Mã QR tải ứng dụng">
            <QrCode size={72} strokeWidth={1.6} />
          </div>

          <div className="movie-footer__stores">
            <p>Quét mã QR để tải ứng dụng</p>
            <div className="movie-footer__store-buttons">
              <a
                href="#app-store"
                className="movie-footer__store-btn"
                onClick={(event) => handleInfoClick(event, "help")}
              >
                <Smartphone size={18} />
                <div>
                  <span>Tải về trên</span>
                  <strong>App Store</strong>
                </div>
              </a>

              <a
                href="#google-play"
                className="movie-footer__store-btn"
                onClick={(event) => handleInfoClick(event, "help")}
              >
                <Play size={17} fill="currentColor" />
                <div>
                  <span>TẢI NỘI DUNG TRÊN</span>
                  <strong>Google Play</strong>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
