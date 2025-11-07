import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-white via-emerald-50 to-indigo-50 dark:from-[#001217] dark:via-[#071826] dark:to-[#02101a] p-6">
      <main className="w-full max-w-4xl rounded-2xl bg-white/90 dark:bg-[#071018]/80 shadow-xl ring-1 ring-zinc-100 dark:ring-zinc-900 overflow-hidden">
        {/* header with nav */}
        <header className="flex items-center justify-between px-6 py-5 border-b border-zinc-100 dark:border-zinc-800">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-indigo-500 bg-clip-text text-transparent">
            บริษัท ตัวอย่าง จำกัด
          </h1>
          <nav className="flex gap-3">
            <Link
              href="/"
              className="px-3 py-1 rounded-md text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200"
            >
              หน้าแรก
            </Link>
            <Link
              href="/about"
              className="px-3 py-1 rounded-md text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200"
            >
              เกี่ยวกับเรา
            </Link>
            <Link
              href="/contact"
              className="px-3 py-1 rounded-md text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200"
            >
              ติดต่อเรา
            </Link>
          </nav>
        </header>

        {/* hero */}
        <section className="p-8 md:p-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h2 className="text-4xl font-semibold leading-tight text-zinc-900 dark:text-zinc-50">
                ยินดีต้อนรับสู่บริการด้านซอฟต์แวร์ระดับมืออาชีพ
              </h2>
              <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
                เราช่วยออกแบบ พัฒนา และดูแลระบบที่ตอบโจทย์ธุรกิจของคุณ ด้วยทีมงานผู้เชี่ยวชาญและเทคโนโลยีทันสมัย
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center rounded-full bg-gradient-to-r from-teal-600 to-indigo-500 px-5 py-3 text-sm font-medium text-white hover:scale-[1.02] transition"
                >
                  ดูข้อมูลเพิ่มเติม
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full border border-zinc-200 px-5 py-3 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200"
                >
                  ติดต่อเรา
                </Link>
              </div>
            </div>

            <div className="mt-6 md:mt-0 w-full md:w-1/3">
              <div className="rounded-xl bg-gradient-to-tr from-white to-emerald-50 dark:from-[#071018] dark:to-[#052233] p-4 shadow-md border border-zinc-100 dark:border-zinc-800">
                <p className="text-sm text-zinc-600 dark:text-zinc-300">
                  บริการเด่น
                </p>
                <ul className="mt-3 space-y-2 text-zinc-700 dark:text-zinc-100">
                  <li>• พัฒนาเว็บไซต์ & เว็บแอป</li>
                  <li>• ระบบ e‑commerce</li>
                  <li>• UX/UI และออกแบบผลิตภัณฑ์</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* footer */}
        <footer className="px-6 py-4 border-t border-zinc-100 dark:border-zinc-800 text-center text-sm text-zinc-500">
          © 2024 บริษัท ตัวอย่าง จำกัด
        </footer>
      </main>
    </div>
  );
}
