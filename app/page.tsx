import Link from "next/link";

const achievements = [
  { icon: "🏆", value: "TOEIC 930", label: "Chứng chỉ quốc tế" },
  { icon: "🎯", value: "VSTEP C1", label: "Nói: 10 · Viết: 9 · Nghe: 9" },
  { icon: "⭐", value: "GPA 3.57/4.0", label: "Xếp loại Giỏi" },
  { icon: "📚", value: "3+ năm", label: "Kinh nghiệm giảng dạy" },
];

const experiences = [
  {
    time: "06/2023 – 12/2023",
    company: "FEC English Centre",
    role: "Cố vấn học tập & Phiên dịch",
    color: "#4ECDC4",
    desc: "Hỗ trợ học sinh, phiên dịch cho giáo viên bản ngữ, liên hệ phụ huynh và lập báo cáo học tập.",
  },
  {
    time: "04/2024 – Nay",
    company: "Patado Online English Center",
    role: "Giáo viên Tiếng Anh",
    color: "#FF6B6B",
    desc: "Giảng dạy giao tiếp, Cambridge YLE Flyers, Solutions Intermediate; chấm bài và tham gia đào tạo chuyên môn.",
  },
  {
    time: "05/2025 – Nay",
    company: "ENET English Center",
    role: "Giáo viên Tiếng Anh",
    color: "#a855f7",
    desc: "Dạy 1 kèm 1 theo giáo trình, kiểm tra bài tập, đánh giá tiến bộ học viên định kỳ mỗi tháng.",
  },
];

const courses = [
  { slug: "tieu-hoc", icon: "🎒", name: "Tiếng Anh Tiểu Học" },
  { slug: "lop-9", icon: "📝", name: "Luyện Thi Vào Lớp 10" },
  { slug: "lop-12", icon: "🎓", name: "Luyện Thi THPT Quốc Gia" },
  { slug: "vstep", icon: "🌐", name: "Luyện Thi VSTEP" },
  { slug: "toeic", icon: "💼", name: "Luyện Thi TOEIC" },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)' }}>
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full opacity-10 spin-slow" style={{ background: 'radial-gradient(circle, #FF6B6B, transparent)' }} />
        <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full opacity-10 spin-slow" style={{ background: 'radial-gradient(circle, #4ECDC4, transparent)', animationDirection: 'reverse' }} />

        <div className="max-w-6xl mx-auto px-4 py-20 md:py-28 flex flex-col md:flex-row items-center gap-12 relative z-10">
          <div className="flex-shrink-0 float-anim">
            <div className="relative">
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-full pulse-glow flex items-center justify-center text-8xl md:text-9xl"
                style={{ background: 'linear-gradient(135deg, #FF6B6B22, #4ECDC422)', border: '3px solid rgba(255,255,255,0.1)' }}>
                👩‍🏫
              </div>
              <div className="absolute -bottom-3 -right-3 px-3 py-1.5 rounded-full text-white text-xs font-bold shadow-lg"
                style={{ background: 'linear-gradient(135deg, #FFE66D, #FF6B6B)' }}>
                ✨ Ms. Duyên
              </div>
            </div>
          </div>

          <div className="text-center md:text-left">
            <div className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 badge-shimmer text-white">
              🎓 Khai giảng 01/06/2026
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-2">
              Hồ Thị Mai Duyên
            </h1>
            <p className="text-xl md:text-2xl font-semibold mb-6" style={{ color: '#4ECDC4' }}>
              Giáo viên Tiếng Anh
            </p>
            <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-xl mb-8">
              Tốt nghiệp <strong className="text-white">Đại học Ngoại Ngữ</strong> — Chuyên ngành Biên Phiên dịch.
              Thiết kế lộ trình học cá nhân hóa, giúp học viên đạt mục tiêu nhanh nhất.
            </p>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <Link
                href="/courses"
                className="px-8 py-3 rounded-full font-bold text-white shadow-lg hover:opacity-90 hover:scale-105 transition-all"
                style={{ background: 'linear-gradient(135deg, #FF6B6B, #4ECDC4)' }}
              >
                Xem Khóa Học →
              </Link>
              <a
                href="tel:0376576708"
                className="px-8 py-3 rounded-full font-bold border-2 border-white/30 text-white hover:bg-white/10 transition-all"
              >
                📞 037 657 6708
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-12">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="#F7F9FC"/>
          </svg>
        </div>
      </section>

      {/* Achievement Badges */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {achievements.map((a, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-50">
              <div className="text-4xl mb-3">{a.icon}</div>
              <div className="font-black text-lg text-gray-800">{a.value}</div>
              <div className="text-sm text-gray-500 mt-1">{a.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-8 shadow-md border border-gray-50">
            <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
              <span className="text-3xl">🎓</span>
              <span className="gradient-text">Học Vấn</span>
            </h2>
            <div className="space-y-4">
              <div className="p-4 rounded-2xl" style={{ background: 'linear-gradient(135deg, #4ECDC415, #4ECDC405)' }}>
                <p className="font-bold text-gray-800">Đại học Ngoại Ngữ</p>
                <p className="text-sm text-gray-600 mt-1">Chuyên ngành Biên Phiên dịch Tiếng Anh</p>
                <p className="text-sm font-semibold mt-1" style={{ color: '#4ECDC4' }}>GPA: 3.57/4.0 — Xếp loại Giỏi</p>
                <p className="text-xs text-gray-400 mt-1">Điểm thi đại học: 9.6</p>
              </div>
              <div className="p-4 rounded-2xl" style={{ background: 'linear-gradient(135deg, #FF6B6B15, #FF6B6B05)' }}>
                <p className="font-bold text-gray-800">THPT Phan Châu Trinh</p>
                <p className="text-sm font-semibold mt-1" style={{ color: '#FF6B6B' }}>Điểm thi tuyển sinh lớp 10: 10/10</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-md border border-gray-50">
            <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
              <span className="text-3xl">🏅</span>
              <span className="gradient-text">Chứng Chỉ & Thành Tích</span>
            </h2>
            <div className="space-y-4">
              {[
                { cert: "TOEIC", score: "930/990", bar: 95, color: '#FF6B6B' },
                { cert: "VSTEP C1 – Nói", score: "10/10", bar: 100, color: '#4ECDC4' },
                { cert: "VSTEP C1 – Viết", score: "9/10", bar: 90, color: '#a855f7' },
                { cert: "VSTEP C1 – Nghe", score: "9/10", bar: 90, color: '#f59e0b' },
              ].map((item) => (
                <div key={item.cert}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-semibold text-gray-700">{item.cert}</span>
                    <span className="font-bold" style={{ color: item.color }}>{item.score}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${item.bar}%`, background: item.color }} />
                  </div>
                </div>
              ))}
              <div className="mt-4 p-3 rounded-xl text-center text-sm font-semibold text-white"
                style={{ background: 'linear-gradient(135deg, #FFE66D, #FF6B6B)' }}>
                🏆 Phiên dịch tại Triển lãm Du học AAE (2023)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-12">
            <span className="gradient-text">Kinh Nghiệm Làm Việc</span>
          </h2>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#FF6B6B] via-[#4ECDC4] to-[#a855f7] hidden md:block" />
            <div className="space-y-8">
              {experiences.map((exp, i) => (
                <div key={i} className="flex gap-6 md:ml-6">
                  <div className="hidden md:flex flex-col items-center pt-1">
                    <div className="timeline-dot -ml-[6px]" style={{ background: exp.color }} />
                  </div>
                  <div className="flex-1 bg-gray-50 rounded-2xl p-6 hover:shadow-md transition-all">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="font-black text-lg text-gray-800">{exp.role}</h3>
                        <p className="font-semibold text-sm" style={{ color: exp.color }}>{exp.company}</p>
                      </div>
                      <span className="text-xs bg-white px-3 py-1 rounded-full font-semibold text-gray-500 border border-gray-200">
                        {exp.time}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{exp.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Philosophy */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-black text-center mb-4">
          <span className="gradient-text">Phương Pháp Giảng Dạy</span>
        </h2>
        <p className="text-center text-gray-500 mb-10 max-w-xl mx-auto">
          Mỗi học viên là một cá thể độc lập — Ms. Duyên thiết kế lộ trình riêng biệt cho từng người.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: "🎮", title: "Học qua Chơi", desc: "Gamification: đập bảng từ vựng, nhảy thảm câu mẫu, ném vòng — giúp ghi nhớ sâu hơn, lâu hơn.", color: '#4ECDC4' },
            { icon: "🎥", title: "Thực Hành Thực Chiến", desc: "Học viên quay video bài nói, giáo viên chữa bài chi tiết từng lỗi — đúng như thi thật.", color: '#FF6B6B' },
            { icon: "📊", title: "Lộ Trình Cá Nhân Hóa", desc: "3 giai đoạn rõ ràng: Nền tảng → Kỹ năng → Luyện đề, điều chỉnh theo tốc độ từng học viên.", color: '#a855f7' },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition-all hover:-translate-y-1 text-center border border-gray-50">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4"
                style={{ background: `${item.color}20` }}>
                {item.icon}
              </div>
              <h3 className="font-black text-lg mb-3 text-gray-800">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16" style={{ background: 'linear-gradient(135deg, #1a1a2e, #16213e)' }}>
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-white mb-4">Các Khóa Học Đang Mở</h2>
          <p className="text-gray-400 mb-10">Khai giảng 01/06/2026 · Đăng ký sớm để nhận ưu đãi</p>
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {courses.map((c) => (
              <Link
                key={c.slug}
                href="/courses"
                className="flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-white border border-white/20 hover:border-white/50 hover:bg-white/10 transition-all text-sm"
              >
                <span>{c.icon}</span>
                <span>{c.name}</span>
              </Link>
            ))}
          </div>
          <Link
            href="/courses"
            className="inline-block px-10 py-4 rounded-full font-black text-white text-lg shadow-xl hover:opacity-90 hover:scale-105 transition-all"
            style={{ background: 'linear-gradient(135deg, #FF6B6B, #4ECDC4)' }}
          >
            Xem Tất Cả Khóa Học →
          </Link>
        </div>
      </section>
    </div>
  );
}
