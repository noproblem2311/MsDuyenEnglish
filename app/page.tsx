import Link from "next/link";
import Image from "next/image";

const achievements = [
  { icon: "🏆", value: "TOEIC 930", label: "Chứng chỉ quốc tế", color: "#FFAFCC", bg: "#fff0f5" },
  { icon: "🎯", value: "VSTEP C1", label: "Nói: 10 · Viết: 9 · Nghe: 9", color: "#CDB4DB", bg: "#f5eeff" },
  { icon: "⭐", value: "GPA 3.57/4.0", label: "Xếp loại Giỏi", color: "#A2D2FF", bg: "#eef7ff" },
  { icon: "📚", value: "3+ năm", label: "Kinh nghiệm giảng dạy", color: "#FFC8DD", bg: "#fff5f8" },
];

const experiences = [
  {
    time: "06/2023 – 12/2023",
    company: "FEC English Centre",
    role: "Cố vấn học tập & Phiên dịch",
    color: "#A2D2FF",
    bg: "#eef7ff",
    desc: "Hỗ trợ học sinh, phiên dịch cho giáo viên bản ngữ, liên hệ phụ huynh và lập báo cáo học tập.",
  },
  {
    time: "04/2024 – Nay",
    company: "Patado Online English Center",
    role: "Giáo viên Tiếng Anh",
    color: "#FFAFCC",
    bg: "#fff0f5",
    desc: "Giảng dạy giao tiếp, Cambridge YLE Flyers, Solutions Intermediate; chấm bài và tham gia đào tạo chuyên môn.",
  },
  {
    time: "05/2025 – Nay",
    company: "ENET English Center",
    role: "Giáo viên Tiếng Anh",
    color: "#CDB4DB",
    bg: "#f5eeff",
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
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(160deg, #3d1b70 0%, #6b3fa0 40%, #9b6bb5 70%, #CDB4DB 100%)' }}>
        {/* Floating blobs */}
        <div className="absolute top-8 right-12 w-72 h-72 rounded-full opacity-20 drift-anim"
          style={{ background: 'radial-gradient(circle, #A2D2FF, transparent)' }} />
        <div className="absolute bottom-16 left-8 w-56 h-56 rounded-full opacity-15 drift-anim"
          style={{ background: 'radial-gradient(circle, #FFAFCC, transparent)', animationDelay: '3s' }} />
        <div className="absolute top-1/2 left-1/3 w-40 h-40 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #FFC8DD, transparent)' }} />

        <div className="max-w-6xl mx-auto px-4 py-20 md:py-28 flex flex-col md:flex-row items-center gap-12 relative z-10">
          {/* Avatar */}
          <div className="flex-shrink-0 float-anim">
            <div className="relative">
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-full pulse-glow overflow-hidden"
                style={{ border: '4px solid rgba(255,255,255,0.35)' }}>
                <Image
                  src="/3067e982-8430-46bf-b290-084901f23edc.jpeg"
                  alt="Ms. Hồ Thị Mai Duyên"
                  width={256}
                  height={256}
                  className="w-full h-full object-cover object-top"
                  priority
                />
              </div>
              <div className="absolute -bottom-3 -right-3 px-3 py-1.5 rounded-full text-[#2d1b69] text-xs font-bold shadow-lg"
                style={{ background: 'linear-gradient(135deg, #FFAFCC, #FFC8DD)' }}>
                ✨ Ms. Duyên
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="text-center md:text-left">
            <div className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 text-[#2d1b69] badge-shimmer">
              🎓 Khai giảng 01/06/2026
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-2">
              Hồ Thị Mai Duyên
            </h1>
            <p className="text-xl md:text-2xl font-semibold mb-6 text-[#BDE0FE]">
              Giáo viên Tiếng Anh
            </p>
            <p className="text-white/80 text-base md:text-lg leading-relaxed max-w-xl mb-8">
              Tốt nghiệp <strong className="text-white">Đại học Ngoại Ngữ</strong> — Chuyên ngành Biên Phiên dịch.
              Thiết kế lộ trình học cá nhân hóa, giúp học viên đạt mục tiêu nhanh nhất.
            </p>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <Link
                href="/courses"
                className="px-8 py-3 rounded-full font-bold text-[#2d1b69] shadow-lg hover:opacity-90 hover:scale-105 transition-all"
                style={{ background: 'linear-gradient(135deg, #FFAFCC, #FFC8DD)' }}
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

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-12">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="#fdf8ff"/>
          </svg>
        </div>
      </section>

      {/* Achievement Badges */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {achievements.map((a, i) => (
            <div
              key={i}
              className="rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-white"
              style={{ background: a.bg }}
            >
              <div className="text-4xl mb-3">{a.icon}</div>
              <div className="font-black text-lg" style={{ color: a.color !== '#FFC8DD' ? '#2d1b69' : '#9b6bb5' }}>{a.value}</div>
              <div className="text-xs text-[#2d1b69]/60 mt-1">{a.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Education */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#FFC8DD]/20">
            <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
              <span className="text-3xl">🎓</span>
              <span className="gradient-text">Học Vấn</span>
            </h2>
            <div className="space-y-4">
              <div className="p-4 rounded-2xl" style={{ background: 'linear-gradient(135deg, #eef7ff, #e2f0ff)' }}>
                <p className="font-bold text-[#2d1b69]">Đại học Ngoại Ngữ</p>
                <p className="text-sm text-[#2d1b69]/70 mt-1">Chuyên ngành Biên Phiên dịch Tiếng Anh</p>
                <p className="text-sm font-semibold mt-1" style={{ color: '#6b9fd4' }}>GPA: 3.57/4.0 — Xếp loại Giỏi</p>
              </div>
              <div className="p-4 rounded-2xl" style={{ background: 'linear-gradient(135deg, #f5eeff, #ede4ff)' }}>
                <p className="font-bold text-[#2d1b69]">Điểm thi Đại học</p>
                <p className="text-sm font-semibold mt-1" style={{ color: '#9b6bb5' }}>9.6 / 10</p>
              </div>
              <div className="p-4 rounded-2xl" style={{ background: 'linear-gradient(135deg, #fff0f5, #ffe5ef)' }}>
                <p className="font-bold text-[#2d1b69]">THPT Phan Châu Trinh</p>
                <p className="text-sm font-semibold mt-1" style={{ color: '#d4758a' }}>Điểm thi tuyển sinh lớp 10: 10/10</p>
              </div>
            </div>
          </div>

          {/* Certificates */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#FFC8DD]/20">
            <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
              <span className="text-3xl">🏅</span>
              <span className="gradient-text">Chứng Chỉ & Thành Tích</span>
            </h2>
            <div className="space-y-4">
              {[
                { cert: "TOEIC", score: "930/990", bar: 95, color: '#FFAFCC' },
                { cert: "VSTEP C1 – Nói", score: "10/10", bar: 100, color: '#CDB4DB' },
                { cert: "VSTEP C1 – Viết", score: "9/10", bar: 90, color: '#A2D2FF' },
                { cert: "VSTEP C1 – Nghe", score: "9/10", bar: 90, color: '#BDE0FE' },
              ].map((item) => (
                <div key={item.cert}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-semibold text-[#2d1b69]">{item.cert}</span>
                    <span className="font-bold text-[#2d1b69]">{item.score}</span>
                  </div>
                  <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${item.bar}%`, background: item.color }} />
                  </div>
                </div>
              ))}
              <div className="mt-4 p-3 rounded-xl text-center text-sm font-semibold text-[#2d1b69]"
                style={{ background: 'linear-gradient(135deg, #FFC8DD, #CDB4DB)' }}>
                🏆 Phiên dịch tại Triển lãm Du học AAE (2023)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-16" style={{ background: 'linear-gradient(180deg, #fdf8ff, #fff5f8)' }}>
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-12">
            <span className="gradient-text">Kinh Nghiệm Làm Việc</span>
          </h2>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 hidden md:block"
              style={{ background: 'linear-gradient(to bottom, #FFAFCC, #CDB4DB, #A2D2FF)' }} />
            <div className="space-y-8">
              {experiences.map((exp, i) => (
                <div key={i} className="flex gap-6 md:ml-6">
                  <div className="hidden md:flex flex-col items-center pt-1">
                    <div className="timeline-dot -ml-[6px]" style={{ background: exp.color }} />
                  </div>
                  <div className="flex-1 rounded-2xl p-6 hover:shadow-md transition-all border border-white"
                    style={{ background: exp.bg }}>
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="font-black text-lg text-[#2d1b69]">{exp.role}</h3>
                        <p className="font-semibold text-sm" style={{ color: exp.color === '#A2D2FF' ? '#6b9fd4' : exp.color === '#FFAFCC' ? '#d4758a' : '#9b6bb5' }}>
                          {exp.company}
                        </p>
                      </div>
                      <span className="text-xs bg-white px-3 py-1 rounded-full font-semibold text-[#2d1b69]/50 border border-[#FFC8DD]/30">
                        {exp.time}
                      </span>
                    </div>
                    <p className="text-[#2d1b69]/70 text-sm leading-relaxed">{exp.desc}</p>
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
        <p className="text-center text-[#2d1b69]/50 mb-10 max-w-xl mx-auto">
          Mỗi học viên là một cá thể độc lập — Ms. Duyên thiết kế lộ trình riêng biệt cho từng người.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: "🎮", title: "Học qua Chơi", desc: "Gamification: đập bảng từ vựng, nhảy thảm câu mẫu, ném vòng — giúp ghi nhớ sâu hơn, lâu hơn.", bg: '#fff0f5', border: '#FFC8DD' },
            { icon: "🎥", title: "Thực Hành Thực Chiến", desc: "Học viên quay video bài nói, giáo viên chữa bài chi tiết từng lỗi — đúng như thi thật.", bg: '#f5eeff', border: '#CDB4DB' },
            { icon: "📊", title: "Lộ Trình Cá Nhân Hóa", desc: "3 giai đoạn rõ ràng: Nền tảng → Kỹ năng → Luyện đề, điều chỉnh theo tốc độ từng học viên.", bg: '#eef7ff', border: '#BDE0FE' },
          ].map((item, i) => (
            <div key={i} className="rounded-3xl p-8 hover:shadow-lg transition-all hover:-translate-y-1 text-center border"
              style={{ background: item.bg, borderColor: `${item.border}40` }}>
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="font-black text-lg mb-3 text-[#2d1b69]">{item.title}</h3>
              <p className="text-[#2d1b69]/60 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16" style={{ background: 'linear-gradient(160deg, #3d1b70 0%, #6b3fa0 50%, #9b6bb5 100%)' }}>
        <div className="max-w-6xl mx-auto px-4 text-center">
          {/* Decorative */}
          <div className="flex justify-center mb-6">
            <div className="flex gap-2">
              {['#FFAFCC','#FFC8DD','#CDB4DB','#BDE0FE','#A2D2FF'].map((c,i) => (
                <div key={i} className="w-3 h-3 rounded-full" style={{ background: c, opacity: 0.8 }} />
              ))}
            </div>
          </div>
          <h2 className="text-3xl font-black text-white mb-4">Các Khóa Học Đang Mở</h2>
          <p className="text-white/60 mb-10">Khai giảng 01/06/2026 · Đăng ký sớm để nhận ưu đãi</p>
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {courses.map((c, i) => {
              const colors = ['#FFAFCC','#CDB4DB','#A2D2FF','#FFC8DD','#BDE0FE'];
              return (
                <Link
                  key={c.slug}
                  href="/courses"
                  className="flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-[#2d1b69] hover:scale-105 transition-all text-sm shadow-sm"
                  style={{ background: colors[i] }}
                >
                  <span>{c.icon}</span>
                  <span>{c.name}</span>
                </Link>
              );
            })}
          </div>
          <Link
            href="/courses"
            className="inline-block px-10 py-4 rounded-full font-black text-[#2d1b69] text-lg shadow-xl hover:opacity-90 hover:scale-105 transition-all"
            style={{ background: 'linear-gradient(135deg, #FFAFCC, #CDB4DB, #A2D2FF)' }}
          >
            Xem Tất Cả Khóa Học →
          </Link>
        </div>
      </section>
    </div>
  );
}
