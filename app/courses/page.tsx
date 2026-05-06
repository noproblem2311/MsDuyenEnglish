import Link from "next/link";

export const metadata = {
  title: "Khóa Học | Anh Ngữ Ms. Duyên",
  description: "Các khóa học tiếng Anh chất lượng cao: Tiểu học, Lớp 9, Lớp 12, VSTEP, TOEIC",
};

const courses = [
  {
    slug: "tieu-hoc",
    icon: "🎒",
    name: "Tiếng Anh Tiểu Học",
    subtitle: "Lớp 1 – 5",
    tagline: "Học qua chơi · Vui mà nhớ lâu",
    color: "#4ECDC4",
    bgGrad: "linear-gradient(135deg, #4ECDC4, #44b3ac)",
    lightBg: "#4ECDC415",
    highlights: ["Family & Friends", "4 kỹ năng toàn diện", "Gamification"],
    detail: "Kết hợp ôn thi học kỳ sách Global Success với phương pháp học qua trò chơi.",
    sessions: "2-3 buổi/tuần",
    target: "Học sinh lớp 1 – 5",
  },
  {
    slug: "lop-9",
    icon: "📝",
    name: "Luyện Thi Vào Lớp 10",
    subtitle: "Học sinh lớp 9",
    tagline: "3 giai đoạn · Đỗ trường mơ ước",
    color: "#FF6B6B",
    bgGrad: "linear-gradient(135deg, #FF6B6B, #e05555)",
    lightBg: "#FF6B6B15",
    highlights: ["Ngữ pháp nền tảng", "Luyện đề thực chiến", "Global Success"],
    detail: "Lộ trình 3 giai đoạn: Ngữ pháp → Từ vựng + Dạng bài → Luyện đề tổng hợp.",
    sessions: "3 buổi/tuần",
    target: "Học sinh lớp 9",
  },
  {
    slug: "lop-12",
    icon: "🎓",
    name: "Luyện Thi THPT Quốc Gia",
    subtitle: "Học sinh lớp 12",
    tagline: "Bứt phá điểm số · Vào đại học",
    color: "#a855f7",
    bgGrad: "linear-gradient(135deg, #a855f7, #9333ea)",
    lightBg: "#a855f715",
    highlights: ["Ngữ pháp chuyên đề", "Idioms & Collocations", "Bộ đề THPT"],
    detail: "Lộ trình 3 giai đoạn bám sát cấu trúc đề thi THPT, có set rule làm bài tập về nhà.",
    sessions: "3 buổi/tuần",
    target: "Học sinh lớp 12",
  },
  {
    slug: "vstep",
    icon: "🌐",
    name: "Luyện Thi VSTEP",
    subtitle: "B1 · B2 · C1",
    tagline: "24 buổi · 4 kỹ năng · Thực chiến",
    color: "#f59e0b",
    bgGrad: "linear-gradient(135deg, #f59e0b, #d97706)",
    lightBg: "#f59e0b15",
    highlights: ["Speaking & Writing", "Reading & Listening", "Đề thi thật VSTEP"],
    detail: "24 buổi chia 2 giai đoạn: Xây dựng 4 kỹ năng (16 buổi) + Luyện đề thực chiến (8 buổi).",
    sessions: "2 buổi/tuần",
    target: "Sinh viên & người đi làm",
  },
  {
    slug: "toeic",
    icon: "💼",
    name: "Luyện Thi TOEIC",
    subtitle: "600+ | 700-800+",
    tagline: "32 buổi · ETS · Chinh phục band điểm",
    color: "#3b82f6",
    bgGrad: "linear-gradient(135deg, #3b82f6, #2563eb)",
    lightBg: "#3b82f615",
    highlights: ["ETS 2023-2024", "Hacker TOEIC", "Full Mock Test"],
    detail: "32 buổi, 3 giai đoạn: Nền tảng → Kỹ năng nghe đọc → Luyện đề tốc độ thực chiến.",
    sessions: "2-3 buổi/tuần",
    target: "Sinh viên & người đi làm",
  },
];

export default function CoursesPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative overflow-hidden py-20" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)' }}>
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5" style={{ background: 'radial-gradient(circle, #4ECDC4, transparent)' }} />
        <div className="max-w-6xl mx-auto px-4 text-center relative z-10">
          <div className="inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-6 text-white" style={{ background: 'linear-gradient(135deg, #FF6B6B, #4ECDC4)' }}>
            🗓️ Khai giảng 01/06/2026 · Đăng ký ngay!
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4">Khóa Học</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            5 chương trình học được thiết kế chuyên biệt — hover vào thẻ để xem thông tin, nhấn để xem lộ trình chi tiết.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-12">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="#F7F9FC"/>
          </svg>
        </div>
      </section>

      {/* Course Cards Grid */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <Link key={course.slug} href={`/courses/${course.slug}`} className="block h-80 flip-card group">
              <div className="flip-card-inner h-full">
                {/* Front */}
                <div className="flip-card-front flex flex-col items-center justify-center p-8 text-white shadow-xl"
                  style={{ background: course.bgGrad }}>
                  <div className="text-7xl mb-4 group-hover:scale-110 transition-transform duration-300">{course.icon}</div>
                  <h2 className="text-2xl font-black text-center mb-2">{course.name}</h2>
                  <p className="text-white/80 text-sm font-medium">{course.subtitle}</p>
                  <div className="mt-4 px-4 py-1.5 rounded-full bg-white/20 text-xs font-semibold">
                    {course.tagline}
                  </div>
                  <p className="absolute bottom-4 right-4 text-white/40 text-xs">Hover để xem chi tiết →</p>
                </div>

                {/* Back */}
                <div className="flip-card-back flex flex-col justify-between p-7 text-white shadow-xl"
                  style={{ background: course.bgGrad }}>
                  <div>
                    <h3 className="text-xl font-black mb-3">{course.name}</h3>
                    <p className="text-white/90 text-sm leading-relaxed mb-4">{course.detail}</p>
                    <div className="space-y-1.5">
                      {course.highlights.map((h) => (
                        <div key={h} className="flex items-center gap-2 text-sm">
                          <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-xs">✓</span>
                          <span className="text-white/90">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="flex justify-between text-xs text-white/70 mb-3">
                      <span>⏱ {course.sessions}</span>
                      <span>👤 {course.target}</span>
                    </div>
                    <div className="w-full py-2.5 rounded-full bg-white text-center text-sm font-bold"
                      style={{ color: course.color }}>
                      Xem Lộ Trình Chi Tiết →
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}

          {/* CTA Card */}
          <div className="sm:col-span-2 lg:col-span-3">
            <div className="rounded-3xl p-8 md:p-12 text-white text-center shadow-xl"
              style={{ background: 'linear-gradient(135deg, #1a1a2e, #0f3460)' }}>
              <p className="text-2xl font-black mb-3">Chưa biết nên chọn khóa nào?</p>
              <p className="text-gray-300 mb-6 max-w-xl mx-auto">
                Liên hệ Ms. Duyên để được tư vấn miễn phí và kiểm tra trình độ đầu vào!
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="tel:0376576708"
                  className="px-8 py-3 rounded-full font-bold text-white shadow-lg hover:opacity-90 hover:scale-105 transition-all"
                  style={{ background: 'linear-gradient(135deg, #FF6B6B, #4ECDC4)' }}>
                  📞 037 657 6708
                </a>
                <a href="mailto:duyenho983@gmail.com"
                  className="px-8 py-3 rounded-full font-bold border-2 border-white/30 text-white hover:bg-white/10 transition-all">
                  ✉️ duyenho983@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Strip */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-12 gradient-text">Thông Tin Chung</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: "📍", title: "Hình thức học", desc: "Online qua Zoom hoặc offline tại trung tâm — linh hoạt theo lịch học viên." },
              { icon: "📅", title: "Khai giảng", desc: "01 tháng 06 năm 2026. Đăng ký trước để giữ chỗ và nhận ưu đãi đặc biệt." },
              { icon: "📋", title: "Kiểm tra đầu vào", desc: "Ms. Duyên sẽ kiểm tra trình độ miễn phí và tư vấn khóa học phù hợp nhất." },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-6 rounded-2xl bg-gray-50 hover:shadow-md transition-all">
                <div className="text-3xl flex-shrink-0">{item.icon}</div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-1">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
