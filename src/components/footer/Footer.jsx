import { Film, Share2, Camera, Play, MessageCircle } from "lucide-react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="movie-footer">
      <div className="movie-footer__content">
        <div className="movie-footer__brand-section">
          <div className="movie-footer__brand">
            <Film size={32} color="#f43f5e" />
            <span>
              MOVIE<span>APP</span>
            </span>
          </div>
          <p className="movie-footer__description">
            Nền tảng xem phim trực tuyến hàng đầu, mang đến cho bạn những trải
            nghiệm giải trí không giới hạn với kho phim bản quyền chất lượng
            cao.
          </p>
          <div className="movie-footer__social">
            <a href="#" aria-label="Facebook">
              <Share2 size={20} />
            </a>
            <a href="#" aria-label="Instagram">
              <Camera size={20} />
            </a>
            <a href="#" aria-label="Youtube">
              <Play size={20} />
            </a>
            <a href="#" aria-label="Twitter">
              <MessageCircle size={20} />
            </a>
          </div>
        </div>

        <div className="movie-footer__links">
          <div>
            <h3>Khám phá</h3>
            <ul>
              <li>
                <a href="#">Phim mới</a>
              </li>
              <li>
                <a href="#">Phim lẻ</a>
              </li>
              <li>
                <a href="#">Phim bộ</a>
              </li>
              <li>
                <a href="#">TV Show</a>
              </li>
            </ul>
          </div>
          <div>
            <h3>Hỗ trợ</h3>
            <ul>
              <li>
                <a href="#">Trung tâm trợ giúp</a>
              </li>
              <li>
                <a href="#">Câu hỏi thường gặp</a>
              </li>
              <li>
                <a href="#">Điều khoản sử dụng</a>
              </li>
              <li>
                <a href="#">Chính sách bảo mật</a>
              </li>
            </ul>
          </div>
          <div>
            <h3>Công ty</h3>
            <ul>
              <li>
                <a href="#">Giới thiệu</a>
              </li>
              <li>
                <a href="#">Tuyển dụng</a>
              </li>
              <li>
                <a href="#">Liên hệ quảng cáo</a>
              </li>
              <li>
                <a href="#">Tin tức</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="movie-footer__bottom">
        <p>
          © {new Date().getFullYear()} Movie App. Tất cả quyền được bảo lưu.
          Phát triển dựa trên cảm hứng từ VieON.
        </p>
      </div>
    </footer>
  );
}
