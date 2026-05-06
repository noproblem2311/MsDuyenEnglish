import Link from "next/link";
import { notFound } from "next/navigation";

const coursesData: Record<string, {
  slug: string;
  icon: string;
  name: string;
  subtitle: string;
  bgGrad: string;
  accentColor: string;
  textColor: string;
  lightBg: string;
  borderColor: string;
  overview: string;
  target: string;
  sessions: string;
  startDate: string;
  curriculum: string[];
  roadmap: { phase: string; title: string; items: string[] }[];
  materials: { icon: string; name: string; type: string }[];
}> = {
  "tieu-hoc": {
    slug: "tieu-hoc",
    icon: "🎒",
    name: "Tiếng Anh Tiểu Học",
    subtitle: "Dành cho học sinh Lớp 1 – 5",
    bgGrad: "linear-gradient(135deg, #BDE0FE, #A2D2FF)",
    accentColor: "#A2D2FF",
    textColor: "#1a3d5c",
    lightBg: "#eef7ff",
    borderColor: "#BDE0FE",
    overview: "Khóa học kết hợp lộ trình rèn luyện chuyên sâu với chương trình ôn thi học kỳ sách Global Success. Phương pháp Gamification giúp học sinh hứng thú và nhớ lâu hơn.",
    target: "Học sinh lớp 1 – 5",
    sessions: "2-3 buổi/tuần",
    startDate: "01/06/2026",
    curriculum: [
      "Lớp 1: Family & Friends Starter",
      "Lớp 2: Family & Friends 1",
      "Lớp 3 & 4: Family & Friends 2",
      "Lớp 5: Family & Friends 3",
    ],
    roadmap: [
      {
        phase: "Giai đoạn 1",
        title: "Nghe & Nói",
        items: [
          "Từ vựng theo chủ đề qua hình ảnh",
          "Mẫu câu giao tiếp cơ bản",
          "Luyện phát âm chuẩn",
          "Hoạt động nhảy thảm, ném vòng",
        ],
      },
      {
        phase: "Giai đoạn 2",
        title: "Đọc & Viết",
        items: [
          "Phonics — đánh vần theo âm",
          "Đọc hiểu đoạn văn ngắn",
          "Luyện viết từ, câu đơn giản",
          "Quay video bài nói để chữa lỗi",
        ],
      },
      {
        phase: "Giai đoạn 3",
        title: "Ôn Thi Học Kỳ",
        items: [
          "Bám sát chương trình Global Success",
          "Luyện đề kiểm tra giữa & cuối kỳ",
          "Chữa bài chi tiết từng lỗi",
          "Tổng ôn 4 kỹ năng",
        ],
      },
    ],
    materials: [
      { icon: "📖", name: "Family & Friends (Oxford)", type: "Giáo trình chính" },
      { icon: "📋", name: "Global Success (Bộ GD)", type: "Ôn thi học kỳ" },
      { icon: "🎮", name: "Flashcards & Games", type: "Gamification" },
      { icon: "📱", name: "Video bài nói", type: "Thực hành Speaking" },
    ],
  },
  "lop-9": {
    slug: "lop-9",
    icon: "📝",
    name: "Luyện Thi Vào Lớp 10",
    subtitle: "Dành cho học sinh Lớp 9",
    bgGrad: "linear-gradient(135deg, #FFC8DD, #FFAFCC)",
    accentColor: "#FFAFCC",
    textColor: "#4a1520",
    lightBg: "#fff0f5",
    borderColor: "#FFC8DD",
    overview: "Lộ trình 3 giai đoạn được thiết kế chuyên biệt cho kỳ thi tuyển sinh lớp 10, bám sát cấu trúc đề thi mới nhất với đầy đủ dạng bài trắc nghiệm và tự luận.",
    target: "Học sinh lớp 9",
    sessions: "3 buổi/tuần",
    startDate: "01/06/2026",
    curriculum: [
      "Sách giáo khoa Global Success (2 quyển)",
      "Ngữ pháp trọng tâm luyện thi vào 10",
      "Bộ đề thi tổng hợp bám sát thực tế",
    ],
    roadmap: [
      {
        phase: "Giai đoạn 1",
        title: "Xây Dựng Nền Tảng Ngữ Pháp",
        items: [
          "Các thì trong tiếng Anh",
          "Câu điều kiện, câu bị động",
          "Mệnh đề quan hệ, câu gián tiếp",
          "Tổng hợp ngữ pháp thi vào 10",
        ],
      },
      {
        phase: "Giai đoạn 2",
        title: "Từ Vựng & Dạng Bài",
        items: [
          "Từ vựng Global Success theo Unit",
          "Ngữ âm, chọn đáp án đúng, lỗi sai",
          "Tình huống giao tiếp, đọc qua ảnh",
          "Từ đồng nghĩa/trái nghĩa",
          "Chia động từ, chia từ loại, matching",
        ],
      },
      {
        phase: "Giai đoạn 3",
        title: "Luyện Đề Thực Chiến",
        items: [
          "Bộ đề thi tổng hợp có đáp án",
          "Thi thử theo cấu trúc đề thật",
          "Chữa đề chi tiết từng câu",
          "Rút kinh nghiệm & tối ưu chiến lược",
        ],
      },
    ],
    materials: [
      { icon: "📖", name: "Global Success Lớp 9 (2 tập)", type: "Giáo trình chính" },
      { icon: "📋", name: "Ngữ pháp chuyên đề thi vào 10", type: "Tài liệu ngữ pháp" },
      { icon: "📝", name: "Bộ đề thi tổng hợp", type: "Luyện đề" },
      { icon: "✍️", name: "Bài tập in sẵn theo từng buổi", type: "Homework" },
    ],
  },
  "lop-12": {
    slug: "lop-12",
    icon: "🎓",
    name: "Luyện Thi THPT Quốc Gia",
    subtitle: "Dành cho học sinh Lớp 12",
    bgGrad: "linear-gradient(135deg, #CDB4DB, #b89cc8)",
    accentColor: "#CDB4DB",
    textColor: "#2d1b69",
    lightBg: "#f5eeff",
    borderColor: "#CDB4DB",
    overview: "Chương trình luyện thi THPT QG toàn diện, bám sát cấu trúc đề thi, có set rule làm bài tập về nhà bắt buộc. Mỗi unit học 1 chuyên đề ngữ pháp, từ vựng nâng cao gồm Idioms và Collocations.",
    target: "Học sinh lớp 12",
    sessions: "3 buổi/tuần",
    startDate: "01/06/2026",
    curriculum: [
      "Global Success Lớp 12 (2 tập + bài tập từng Unit)",
      "Ngữ pháp chuyên đề luyện thi đại học",
      "Từ vựng nâng cao: Idioms, Collocations, Phrasal verbs",
      "Bộ đề thi tốt nghiệp THPT",
    ],
    roadmap: [
      {
        phase: "Giai đoạn 1",
        title: "Xây Dựng Nền Tảng Ngữ Pháp",
        items: [
          "Ngữ pháp chuyên đề — mỗi unit 1 chủ điểm",
          "Từ loại, các thì cơ bản & nâng cao",
          "Câu bị động, câu điều kiện, câu gián tiếp",
          "Mệnh đề quan hệ, liên từ, giới từ",
        ],
      },
      {
        phase: "Giai đoạn 2",
        title: "Từ Vựng & Dạng Bài Thi",
        items: [
          "Từ vựng nâng cao: Idioms, Collocations",
          "Phrasal Verbs theo chủ đề",
          "Luyện chuyên đề quy chiếu trọng tâm",
          "Đọc điền 5 câu & đọc điền 6 câu",
          "Set rule: Bài tập về nhà bắt buộc",
        ],
      },
      {
        phase: "Giai đoạn 3",
        title: "Luyện Đề Chuyên Sâu",
        items: [
          "Bộ đề thi tốt nghiệp THPT",
          "Thi thử full paper 60 phút",
          "Chữa đề chi tiết từng lỗi",
          "Tối ưu chiến lược làm bài",
        ],
      },
    ],
    materials: [
      { icon: "📖", name: "Global Success Lớp 12 (2 tập)", type: "Giáo trình chính" },
      { icon: "📚", name: "Bài tập từng Unit", type: "Tài liệu bổ trợ" },
      { icon: "💡", name: "Ngữ pháp chuyên đề ĐH", type: "Ngữ pháp nâng cao" },
      { icon: "📝", name: "Bộ đề thi THPT QG", type: "Luyện đề" },
    ],
  },
  "vstep": {
    slug: "vstep",
    icon: "🌐",
    name: "Luyện Thi VSTEP",
    subtitle: "Cấp độ B1 · B2 · C1",
    bgGrad: "linear-gradient(135deg, #FFAFCC, #FFC8DD)",
    accentColor: "#FFAFCC",
    textColor: "#4a1520",
    lightBg: "#fff0f5",
    borderColor: "#FFC8DD",
    overview: "24 buổi tập trung tối đa vào 4 kỹ năng và thực chiến phòng thi. Được thiết kế cho sinh viên và người đi làm cần chứng chỉ VSTEP B1/B2/C1.",
    target: "Sinh viên & người đi làm",
    sessions: "2 buổi/tuần · 24 buổi tổng",
    startDate: "01/06/2026",
    curriculum: [
      "Đề thi VSTEP thật (chính thức Bộ GD)",
      "Tài liệu Speaking & Writing chuyên biệt",
      "Chiến thuật Skim/Scan đọc hiểu",
      "Kỹ năng nghe Announcement, Conversation, Lecture",
    ],
    roadmap: [
      {
        phase: "Giai đoạn 1 · 16 buổi",
        title: "Xây Dựng 4 Kỹ Năng",
        items: [
          "Speaking (5 buổi): Tương tác xã hội, thảo luận giải pháp, phát triển chủ đề",
          "Writing (5 buổi): Thư thân mật/trang trọng, Essay các dạng (Cause-effect, Problem-solution, Opinion, Discussion)",
          "Reading (3 buổi): Skim/Scan, đọc tổng hợp, đọc suy luận, tìm ý chính",
          "Listening (3 buổi): Nghe thông báo (P1), hội thoại (P2), bài giảng (P3)",
        ],
      },
      {
        phase: "Giai đoạn 2 · 8 buổi",
        title: "Thực Chiến Luyện Đề",
        items: [
          "Luyện trực tiếp trên đề thi thật VSTEP",
          "Chấm Speaking chi tiết từng tiêu chí",
          "Chữa Writing từng đoạn, từng câu",
          "Phân tích bẫy trong bài nghe & đọc",
          "Rút kinh nghiệm và tối ưu chiến lược",
        ],
      },
    ],
    materials: [
      { icon: "📋", name: "Đề thi VSTEP chính thức", type: "Luyện đề" },
      { icon: "✍️", name: "Tài liệu Writing các dạng Essay", type: "Writing" },
      { icon: "🎤", name: "Tài liệu Speaking theo task", type: "Speaking" },
      { icon: "👂", name: "File nghe MP3 theo cấp độ", type: "Listening" },
    ],
  },
  "toeic": {
    slug: "toeic",
    icon: "💼",
    name: "Luyện Thi TOEIC",
    subtitle: "Mục tiêu 600+ và 700-800+",
    bgGrad: "linear-gradient(135deg, #A2D2FF, #BDE0FE)",
    accentColor: "#A2D2FF",
    textColor: "#1a3d5c",
    lightBg: "#eef7ff",
    borderColor: "#BDE0FE",
    overview: "32 buổi học, lộ trình 3 giai đoạn chuyên sâu. Hai mục tiêu riêng biệt: 600+ (ETS 2023-2024) và 700-800+ (ETS nâng cao + YBM 2025). Thi thử full mock test dưới điều kiện thực tế 120 phút.",
    target: "Sinh viên & người đi làm",
    sessions: "2-3 buổi/tuần · 32 buổi tổng",
    startDate: "01/06/2026",
    curriculum: [
      "ETS TOEIC 2023, 2024 (Listening & Reading)",
      "YBM 2025 Mock Test (độ khó cao — cho lớp 700+)",
      "Hacker TOEIC Listening",
      "600 từ vựng Essential + 200 từ nâng cao (lớp 700+)",
    ],
    roadmap: [
      {
        phase: "Giai đoạn 1 · Buổi 1-9",
        title: "Nền Tảng Ngữ Pháp + Nghe Cơ Bản",
        items: [
          "Ngữ pháp: Từ loại, vị trí Danh/Động/Tính/Trạng từ",
          "Mệnh đề quan hệ, câu so sánh, liên từ, giới từ",
          "5 thì cốt lõi, câu bị động",
          "Listening Part 1: Tranh tả người/vật/cảnh",
          "Listening Part 2: Who/What/Which/Where/Why/When/How",
          "Thực hành Part 5 (ETS 2026)",
        ],
      },
      {
        phase: "Giai đoạn 2 · Buổi 10-25",
        title: "Phát Triển Kỹ Năng Nghe & Đọc",
        items: [
          "Nghe Part 3 (5 buổi): Shopping, Service, Business, Office, Order, Delivery",
          "Nghe Part 4 (4 buổi): Advertisement, Voicemail, Tour guide, Instructions",
          "Đọc Part 5+6 (3 buổi): Thi giả lập tốc độ, sentence insertion",
          "Đọc Part 7 (4 buổi): Single, Double, Triple Passage — Email, Memo, Article, Ad",
        ],
      },
      {
        phase: "Giai đoạn 3 · Buổi 26-32",
        title: "Luyện Đề & Tối Ưu Tốc Độ",
        items: [
          "Full Mock Test 120 phút liên tục",
          "Chữa đề: Phân tích bẫy nghe (sound-alike, partial info)",
          "Tối ưu tốc độ đọc Part 7 (mục tiêu: 54 câu/55 phút)",
          "Lớp 700+: Rèn đề YBM 2025 tạo áp lực thực chiến",
        ],
      },
    ],
    materials: [
      { icon: "📖", name: "ETS TOEIC 2023 & 2024", type: "Giáo trình chính" },
      { icon: "📚", name: "YBM 2025 Mock Test", type: "Lớp 700+ · Độ khó cao" },
      { icon: "👂", name: "Hacker TOEIC Listening", type: "Luyện nghe" },
      { icon: "📝", name: "600 từ Essential + 200 từ nâng cao", type: "Từ vựng" },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(coursesData).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = coursesData[slug];
  if (!course) return {};
  return {
    title: `${course.name} | Anh Ngữ Ms. Duyên`,
    description: course.overview,
  };
}

export default async function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = coursesData[slug];
  if (!course) notFound();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden py-20" style={{ background: course.bgGrad }}>
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20 spin-slow"
          style={{ background: 'radial-gradient(circle, white, transparent)' }} />
        <div className="max-w-5xl mx-auto px-4 relative z-10">
          <Link href="/courses" className="inline-flex items-center gap-2 text-sm font-medium mb-8 transition-opacity hover:opacity-70"
            style={{ color: course.textColor }}>
            ← Quay về Khóa Học
          </Link>
          <div className="flex flex-col md:flex-row items-start gap-8">
            <div className="text-8xl flex-shrink-0 float-anim">{course.icon}</div>
            <div>
              <div className="font-medium mb-2 opacity-60" style={{ color: course.textColor }}>{course.subtitle}</div>
              <h1 className="text-4xl md:text-5xl font-black mb-4" style={{ color: course.textColor }}>{course.name}</h1>
              <p className="text-lg leading-relaxed max-w-2xl opacity-80" style={{ color: course.textColor }}>{course.overview}</p>
              <div className="flex flex-wrap gap-3 mt-6">
                {[
                  `👤 ${course.target}`,
                  `⏱ ${course.sessions}`,
                  `🗓 Khai giảng ${course.startDate}`,
                ].map((tag) => (
                  <span key={tag} className="px-4 py-2 rounded-full bg-white/40 text-sm font-semibold"
                    style={{ color: course.textColor }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-12">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="#fdf8ff"/>
          </svg>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-16 space-y-16">
        {/* Roadmap */}
        <section>
          <h2 className="text-3xl font-black mb-2 gradient-text">Lộ Trình Học Tập</h2>
          <p className="text-[#2d1b69]/50 mb-10">Từng bước được thiết kế khoa học để tối ưu kết quả.</p>

          <div className="relative">
            <div className="absolute left-8 top-8 bottom-8 w-0.5 hidden md:block"
              style={{ background: `linear-gradient(to bottom, ${course.accentColor}, ${course.accentColor}44)` }} />

            <div className="space-y-6">
              {course.roadmap.map((phase, i) => (
                <div key={i} className="flex gap-6">
                  <div className="hidden md:flex flex-col items-center flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center font-black text-xl shadow-lg z-10"
                      style={{ background: course.bgGrad, color: course.textColor }}>
                      {i + 1}
                    </div>
                  </div>
                  <div className="flex-1 bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition-all border"
                    style={{ borderColor: `${course.borderColor}50` }}>
                    <div className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 text-white"
                      style={{ background: course.accentColor, color: course.textColor }}>
                      {phase.phase}
                    </div>
                    <h3 className="text-xl font-black text-[#2d1b69] mb-4">{phase.title}</h3>
                    <ul className="space-y-2">
                      {phase.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-3 text-sm text-[#2d1b69]/70">
                          <span className="mt-0.5 w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold"
                            style={{ background: course.lightBg, color: course.textColor }}>✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Curriculum */}
        <section>
          <h2 className="text-3xl font-black mb-8 gradient-text">Giáo Trình Sử Dụng</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {course.curriculum.map((item, i) => (
              <div key={i} className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-sm border hover:shadow-md transition-all"
                style={{ borderColor: `${course.borderColor}40` }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold flex-shrink-0"
                  style={{ background: course.bgGrad, color: course.textColor }}>
                  {i + 1}
                </div>
                <span className="text-[#2d1b69] font-medium text-sm">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Sample Materials */}
        <section>
          <h2 className="text-3xl font-black mb-8 gradient-text">Tài Liệu Mẫu</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {course.materials.map((mat, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border text-center hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer group"
                style={{ borderColor: `${course.borderColor}40` }}>
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{mat.icon}</div>
                <p className="font-bold text-[#2d1b69] text-sm mb-2">{mat.name}</p>
                <p className="text-xs px-2 py-1 rounded-full inline-block font-medium"
                  style={{ background: course.lightBg, color: course.textColor }}>
                  {mat.type}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6 p-6 rounded-2xl text-center border-2 border-dashed"
            style={{ background: course.lightBg, borderColor: `${course.accentColor}60` }}>
            <p className="text-[#2d1b69]/70 text-sm">
              📩 Nhận tài liệu mẫu miễn phí khi đăng ký tư vấn —{" "}
              <a href="tel:0376576708" className="font-bold" style={{ color: course.textColor }}>
                Liên hệ ngay: 037 657 6708
              </a>
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-3xl p-10 text-center text-white shadow-xl"
          style={{ background: 'linear-gradient(135deg, #3d1b70, #6b3fa0)' }}>
          <h2 className="text-3xl font-black mb-3">Sẵn sàng bắt đầu?</h2>
          <p className="text-white/60 mb-8 max-w-lg mx-auto">
            Khai giảng {course.startDate} · Số lượng chỗ có hạn.
            Liên hệ Ms. Duyên ngay để đăng ký và được kiểm tra trình độ miễn phí!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:0376576708"
              className="px-8 py-3 rounded-full font-bold shadow-lg hover:opacity-90 hover:scale-105 transition-all"
              style={{ background: course.bgGrad, color: course.textColor }}>
              📞 Đăng Ký Ngay
            </a>
            <a href="mailto:duyenho983@gmail.com"
              className="px-8 py-3 rounded-full font-bold border-2 border-white/30 text-white hover:bg-white/10 transition-all">
              ✉️ Gửi Email
            </a>
          </div>
          <div className="mt-8">
            <Link href="/courses" className="text-white/40 hover:text-white/70 text-sm transition-colors">
              ← Xem tất cả khóa học
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
