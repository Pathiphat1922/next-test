"use client";

import Link from "next/link";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-indigo-50 dark:from-[#001217] dark:via-[#071826] dark:to-[#02101a] p-6">
      <main className="mx-auto w-full max-w-4xl">
        <header className="mb-8 flex items-center justify-between bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm border border-zinc-100 dark:border-zinc-800">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-indigo-500 bg-clip-text text-transparent">
            เกี่ยวกับเรา
          </h1>
          <nav className="flex gap-3">
            <Link
              href="/"
              className="px-3 py-1 rounded-md text-sm font-medium text-zinc-700 hover:bg-blue-50 dark:text-zinc-200"
            >
              หน้าแรก
            </Link>
            <Link
              href="/contact"
              className="px-3 py-1 rounded-md text-sm font-medium text-zinc-700 hover:bg-blue-50 dark:text-zinc-200"
            >
              ติดต่อเรา
            </Link>
          </nav>
        </header>

        <section className="rounded-2xl p-8 bg-white/90 dark:bg-[#071018]/90 shadow-lg border border-zinc-100 dark:border-zinc-800">
          <h2 className="text-3xl font-bold mb-4 text-zinc-900 dark:text-zinc-50">
            วิสัยทัศน์ของเรา
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
            มุ่งมั่นเป็นผู้นำด้านการพัฒนาซอฟต์แวร์และโซลูชันดิจิทัลที่ช่วยให้ธุรกิจเติบโตอย่างยั่งยืน
          </p>
        </section>

        <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl p-6 bg-gradient-to-br from-white to-emerald-50 dark:from-zinc-900 dark:to-[#051421] border border-emerald-100 dark:border-zinc-700 shadow-sm">
            <h3 className="text-xl font-semibold text-blue-900 dark:text-blue-300 mb-3">
              บริการของเรา
            </h3>
            <ul className="space-y-2 text-zinc-700 dark:text-zinc-300">
              <li>• พัฒนาเว็บไซต์</li>
              <li>• พัฒนาแอปพลิเคชัน</li>
              <li>• ให้คำปรึกษาด้านไอที</li>
              <li>• บริการดูแลระบบ</li>
            </ul>
          </div>

          <div className="rounded-2xl p-6 bg-gradient-to-br from-white to-indigo-50 dark:from-zinc-900 dark:to-[#031827] border border-indigo-100 dark:border-zinc-700 shadow-sm">
            <h3 className="text-xl font-semibold text-cyan-900 dark:text-cyan-300 mb-3">
              ทีมของเรา
            </h3>
            <ul className="space-y-2 text-zinc-700 dark:text-zinc-300">
              <li>• ผู้เชี่ยวชาญด้านการพัฒนา</li>
              <li>• นักออกแบบ UX/UI</li>
              <li>• ทีมสนับสนุนลูกค้า</li>
              <li>• ผู้จัดการโครงการ</li>
            </ul>
          </div>
        </section>

        <div className="mt-8 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-teal-600 to-indigo-500 text-white font-medium shadow-lg hover:scale-[1.02] transition"
          >
            ติดต่อเรา →
          </Link>
        </div>
      </main>
    </div>
  );
}
