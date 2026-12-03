import { ArrowLeft, ShieldCheck, Building2, HelpCircle } from "lucide-react";
import "./FooterInfoPage.css";

const FOOTER_PAGES = {
  about: {
    group: "GIỚI THIỆU",
    title: "Giới thiệu về Movie App",
    subtitle:
      "Nền tảng giải trí trực tuyến tập trung vào trải nghiệm duyệt và xem phim mượt mà.",
    highlights: [
      "Khám phá đa dạng: phân loại phim theo thể loại, quốc gia, năm phát hành, thịnh hành và phim mới.",
      "Quản lý cá nhân hóa: theo dõi danh sách yêu thích, lịch sử đang xem và thông báo hoạt động.",
      "Giao diện linh hoạt: hỗ trợ cả chế độ tối và chế độ sáng trên nhiều kích thước màn hình.",
    ],
    body: [
      "Movie App được xây dựng theo hướng hiện đại, ưu tiên tốc độ phản hồi, bố cục trực quan và sự nhất quán giữa các trang danh mục, trang tài khoản và các hộp thoại.",
    ],
  },
  contract: {
    group: "QUY ĐỊNH",
    title: "Hợp đồng điện tử",
    subtitle:
      "Thỏa thuận giao dịch điện tử khi đăng ký tài khoản và sử dụng gói dịch vụ VIP.",
    highlights: [
      "Xác nhận giao dịch: thông tin gói VIP 1 tháng, 6 tháng và 1 năm hiển thị rõ trước khi gửi yêu cầu.",
      "Hiệu lực điện tử: thao tác xác nhận trên tài khoản có giá trị ghi nhận yêu cầu sử dụng dịch vụ.",
      "Tra cứu trạng thái: kiểm tra trạng thái VIP trực tiếp tại mục Gói VIP & Đặc quyền.",
    ],
    body: [
      "Mọi thông tin về thời hạn gói và quyền lợi đi kèm được công khai minh bạch trên giao diện nâng cấp tài khoản của Movie App.",
    ],
  },
  terms: {
    group: "QUY ĐỊNH",
    title: "Điều khoản và điều kiện",
    subtitle:
      "Quy định áp dụng khi truy cập và sử dụng dịch vụ trên Movie App.",
    highlights: [
      "Phạm vi sử dụng: tài khoản và quyền lợi VIP dành cho nhu cầu giải trí cá nhân.",
      "Trách nhiệm tài khoản: người dùng tự bảo quản thông tin đăng nhập và mật khẩu của mình.",
      "Cập nhật hệ thống: giao diện, danh mục phim và tính năng có thể được điều chỉnh để nâng cao trải nghiệm.",
    ],
    body: [
      "Việc tiếp tục sử dụng Movie App đồng nghĩa với việc bạn đồng ý tuân thủ các quy định vận hành cơ bản của nền tảng và không thực hiện hành vi gây gián đoạn dịch vụ.",
    ],
  },
  privacy: {
    group: "QUY ĐỊNH",
    title: "Chính sách bảo vệ thông tin cá nhân",
    subtitle:
      "Cách Movie App xử lý thông tin hồ sơ, tùy chọn giao diện và dữ liệu xem phim.",
    highlights: [
      "Thông tin tài khoản: tên hiển thị, ảnh đại diện, lời giới thiệu và email gắn với tài khoản của bạn.",
      "Tùy chọn thiết bị: chế độ Sáng/Tối và cài đặt trình phát được lưu trên localStorage của trình duyệt.",
      "Kiểm soát dữ liệu: bạn có thể xóa phim khỏi lịch sử/yêu thích hoặc đăng xuất bất kỳ lúc nào.",
    ],
    body: [
      "Chúng tôi chỉ sử dụng thông tin tài khoản để phục vụ xác thực, hiển thị hồ sơ cá nhân và đồng bộ danh sách phim theo yêu cầu của bạn.",
    ],
  },
  consumer: {
    group: "QUY ĐỊNH",
    title: "Chính sách bảo vệ người tiêu dùng dễ bị tổn thương",
    subtitle:
      "Cam kết hỗ trợ rõ ràng, dễ tiếp cận cho mọi nhóm người dùng trên nền tảng.",
    highlights: [
      "Giao diện dễ đọc: hỗ trợ chuyển đổi linh hoạt giữa chế độ Sáng và chế độ Tối.",
      "Thông tin minh bạch: hiển thị rõ độ tuổi, thể loại và mô tả nội dung trước khi phát.",
      "Hỗ trợ ưu tiên: tiếp nhận phản hồi nhanh qua mục Trung tâm hỗ trợ và Liên hệ.",
    ],
    body: [
      "Movie App luôn ưu tiên thiết kế thao tác đơn giản, rõ ràng để mọi thành viên trong gia đình đều có thể sử dụng an toàn.",
    ],
  },
  "social-terms": {
    group: "QUY ĐỊNH",
    title: "Thỏa thuận sử dụng dịch vụ mạng xã hội",
    subtitle:
      "Quy tắc tương tác, bình luận và chia sẻ nội dung trên cộng đồng Movie App.",
    highlights: [
      "Tôn trọng cộng đồng: không đăng tải nội dung vi phạm pháp luật, phản cảm hoặc gây ảnh hưởng người khác.",
      "Bảo vệ bản quyền: không phát tán trái phép nội dung thuộc quyền sở hữu của nền tảng.",
      "Xử lý vi phạm: hệ thống có quyền ẩn nội dung hoặc tạm khóa quyền tương tác nếu vi phạm quy định.",
    ],
    body: [
      "Việc tham gia đánh giá, bình luận phim đồng nghĩa với việc bạn đồng ý duy trì môi trường trao đổi văn minh trên Movie App.",
    ],
  },
  news: {
    group: "THÔNG TIN",
    title: "Thông báo & Tin tức",
    subtitle:
      "Tổng hợp các thông báo, thay đổi và tính năng mới trên Movie App.",
    highlights: [
      "Hồ sơ & Bảo mật: hỗ trợ đổi ảnh đại diện trực tiếp, cập nhật thông tin cá nhân và đổi mật khẩu.",
      "Giao diện Sáng / Tối: đồng bộ màu sắc cho trang tài khoản, thanh điều hướng và chân trang.",
      "Điều hướng nhanh: kết nối các mục Giới thiệu, Quy định và Thông tin ngay từ chân trang.",
    ],
    body: [
      "Danh mục phim và các tiện ích tài khoản sẽ tiếp tục được bổ sung và tinh chỉnh để mang lại trải nghiệm ổn định hơn qua từng bản cập nhật.",
    ],
  },
  help: {
    group: "THÔNG TIN",
    title: "Trung tâm hỗ trợ",
    subtitle:
      "Hướng dẫn sử dụng tài khoản, đồng bộ dữ liệu và nâng cấp VIP trên Movie App.",
    highlights: [
      "Quản lý hồ sơ: bấm vào ảnh đại diện tròn ở trang Hồ sơ cá nhân để đổi ảnh, cập nhật tên hiển thị và lời giới thiệu.",
      "Bảo mật tài khoản: đổi mật khẩu trong mục Bảo mật & Phiên đăng nhập hoặc đăng xuất khỏi thiết bị hiện tại.",
      "Đồng bộ phim: danh sách yêu thích và lịch sử xem được lưu cục bộ và đồng bộ theo phiên đăng nhập.",
    ],
    body: [
      "Nếu bạn gặp sự cố khi đăng nhập hoặc cập nhật hồ sơ, hãy kiểm tra lại kết nối mạng và phiên đăng nhập hiện tại. Khi đổi mật khẩu, vui lòng nhập chính xác mật khẩu hiện tại và mật khẩu mới tối thiểu 6 ký tự.",
      "Các gói VIP 1 tháng, 6 tháng và 1 năm có thể được chọn trực tiếp từ bảng gói VIP để gửi yêu cầu kích hoạt trên tài khoản của bạn.",
    ],
  },
  contact: {
    group: "THÔNG TIN",
    title: "Liên hệ",
    subtitle:
      "Kênh kết nối chính thức với bộ phận vận hành và chăm sóc khách hàng Movie App.",
    highlights: [
      "Địa chỉ: Tầng 5, 222 Pasteur, Phường Xuân Hòa, Thành phố Hồ Chí Minh.",
      "Email hỗ trợ: support@movieapp.vn",
      "Hotline miễn phí: 1800.599.920",
    ],
    body: [
      "Vui lòng cung cấp email tài khoản đăng nhập và mô tả ngắn vấn đề gặp phải để đội ngũ hỗ trợ kiểm tra nhanh nhất.",
    ],
  },
  feedback: {
    group: "THÔNG TIN",
    title: "Góp ý",
    subtitle:
      "Đóng góp ý kiến về giao diện, tốc độ phát phim và tính năng mới trên Movie App.",
    highlights: [
      "Đề xuất phim mới: gửi tên phim hoặc thể loại bạn muốn bổ sung vào kho nội dung.",
      "Báo lỗi hiển thị: phản hồi nếu gặp lỗi giao diện trên điện thoại hoặc máy tính.",
      "Cải tiến trải nghiệm: mọi góp ý đều được tổng hợp cho các bản cập nhật tiếp theo.",
    ],
    body: [
      "Cảm ơn bạn đã đồng hành và đóng góp ý kiến giúp Movie App ngày càng hoàn thiện hơn.",
    ],
  },
  faq: {
    group: "THÔNG TIN",
    title: "Câu hỏi thường gặp",
    subtitle: "Giải đáp nhanh các thắc mắc phổ biến khi sử dụng Movie App.",
    highlights: [
      "Làm sao chuyển sang chế độ Sáng hoặc Tối? Vào Hồ sơ cá nhân -> Cài đặt xem & Giao diện -> bật/tắt Chế độ giao diện tối.",
      "Vì sao bấm vào mục ở Footer lại đổi trang? Các mục Giới thiệu, Quy định và Thông tin mở trang chi tiết tương ứng.",
      "Cài đặt xem phim có giữ lại không? Chất lượng ưu tiên, tự động phát và giãn cách hàng được lưu trên trình duyệt hiện tại.",
    ],
    body: [
      "Khi đăng xuất tài khoản, dữ liệu phiên cá nhân như danh sách yêu thích, lịch sử xem và thông báo của tài khoản đó sẽ được dọn sạch khỏi trình duyệt để bảo vệ quyền riêng tư trên thiết bị dùng chung.",
    ],
  },
  careers: {
    group: "GIỚI THIỆU",
    title: "Tuyển dụng",
    subtitle: "Cơ hội đồng hành cùng đội ngũ phát triển và vận hành Movie App.",
    highlights: [
      "Frontend & UI/UX: xây dựng giao diện responsive, tối ưu tương tác và hệ thống theme sáng/tối.",
      "Backend & API: phát triển dịch vụ xác thực, đồng bộ hồ sơ, lịch sử xem và quản lý gói VIP.",
      "Vận hành & Kiểm thử: đảm bảo chất lượng hiển thị, hiệu năng tải phim và độ ổn định hệ thống.",
    ],
    body: [
      "Chúng tôi tìm kiếm những thành viên chủ động, chú trọng trải nghiệm người dùng và có tinh thần cải tiến sản phẩm liên tục.",
    ],
  },
  ads: {
    group: "GIỚI THIỆU",
    title: "Liên hệ quảng cáo",
    subtitle: "Giải pháp truyền thông và hợp tác thương hiệu cùng Movie App.",
    highlights: [
      "Hiển thị thương hiệu: các vị trí giới thiệu phù hợp với tệp người dùng yêu thích điện ảnh và giải trí.",
      "Chiến dịch theo mùa: đồng hành cùng các đợt ra mắt phim mới, sự kiện hoặc chương trình ưu đãi.",
      "Báo cáo minh bạch: theo dõi mức độ tiếp cận và tương tác theo từng chiến dịch.",
    ],
    body: [
      "Đối tác có nhu cầu hợp tác quảng cáo hoặc tài trợ nội dung có thể chuẩn bị thông tin chiến dịch, thời gian chạy và mục tiêu hiển thị để trao đổi chi tiết.",
    ],
  },
};

export default function FooterInfoPage({ pageKey, onBackHome }) {
  const page = FOOTER_PAGES[pageKey] || FOOTER_PAGES.about;
  const GroupIcon =
    page.group === "GIỚI THIỆU"
      ? Building2
      : page.group === "QUY ĐỊNH"
        ? ShieldCheck
        : HelpCircle;

  return (
    <section className="movie-info-page" aria-label={page.title}>
      <div className="movie-info-page__card">
        <div className="movie-info-page__top">
          <button
            type="button"
            className="movie-info-page__back"
            onClick={onBackHome}
          >
            <ArrowLeft size={16} />
            <span>Quay lại trang chủ</span>
          </button>
          <span className="movie-info-page__badge">
            <GroupIcon size={14} />
            <span>{page.group}</span>
          </span>
        </div>

        <header className="movie-info-page__header">
          <h1>{page.title}</h1>
          <p>{page.subtitle}</p>
        </header>

        <div className="movie-info-page__highlights">
          <h2>Điểm chính</h2>
          <ul>
            {page.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="movie-info-page__body">
          {page.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
