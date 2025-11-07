"use client";

import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-emerald-50 via-white to-indigo-50 dark:from-[#001217] dark:via-[#071826] dark:to-[#02101a] p-6">
      <main className="mx-auto w-full max-w-5xl">
        {/* Header */}
        <header className="flex items-center justify-between mb-10 border-b border-zinc-200 dark:border-zinc-800 pb-4">
          <h1 className="text-3xl font-bold text-teal-700 dark:text-indigo-300">
            ติดต่อเรา
          </h1>
          <nav className="flex gap-3">
            <Link
              href="/"
              className="px-4 py-2 rounded-md text-sm font-medium text-zinc-700 hover:bg-blue-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              หน้าแรก
            </Link>
            <Link
              href="/about"
              className="px-4 py-2 rounded-md text-sm font-medium text-zinc-700 hover:bg-blue-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              เกี่ยวกับเรา
            </Link>
          </nav>
        </header>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left: Contact info */}
          <div>
            <h2 className="text-2xl font-semibold mb-6 text-zinc-800 dark:text-zinc-100">
              ข้อมูลติดต่อ
            </h2>
            <div className="space-y-6 text-zinc-600 dark:text-zinc-400">
              <p className="flex items-start gap-3">
                <MapPin className="text-teal-600 mt-1" />
                <span>
                  <strong>ที่อยู่:</strong>
                  <br />
                  123 ถนนตัวอย่าง แขวงตัวอย่าง เขตตัวอย่าง กรุงเทพฯ 10xxx
                </span>
              </p>
              <p className="flex items-start gap-3">
                <Mail className="text-teal-600 mt-1" />
                <span>
                  <strong>อีเมล:</strong>
                  <br />
                  <a
                    href="mailto:contact@example.com"
                    className="text-blue-600 hover:underline"
                  >
                    contact@example.com
                  </a>
                </span>
              </p>
              <p className="flex items-start gap-3">
                <Phone className="text-teal-600 mt-1" />
                <span>
                  <strong>โทรศัพท์:</strong>
                  <br />
                  <a
                    href="tel:+66812345678"
                    className="text-blue-600 hover:underline"
                  >
                    081-234-5678
                  </a>
                </span>
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white/95 dark:bg-[#071018]/95 p-8 rounded-2xl shadow-lg border border-zinc-100 dark:border-zinc-800">
            <h2 className="text-2xl font-semibold mb-6 text-teal-700 dark:text-indigo-300">
              ส่งข้อความถึงเรา
            </h2>
            <form className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2">ชื่อ</label>
                <input
                  type="text"
                  placeholder="กรอกชื่อของคุณ"
                  className="w-full rounded-md border border-zinc-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-zinc-900 dark:border-zinc-700"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">อีเมล</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full rounded-md border border-zinc-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-zinc-900 dark:border-zinc-700"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">ข้อความ</label>
                <textarea
                  rows={4}
                  placeholder="เขียนข้อความของคุณที่นี่..."
                  className="w-full rounded-md border border-zinc-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-zinc-900 dark:border-zinc-700"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full rounded-md bg-gradient-to-r from-teal-600 to-indigo-500 px-4 py-2 text-white font-medium hover:from-teal-700 hover:to-indigo-600 transition"
              >
                ส่งข้อความ
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
