"use client"
import { useEffect, useState } from "react"
import Link from "next/link"

export default function FooterCTA() {
  const words = ["epic", "fun", "delightful", "beautiful", "original", "extraordinary", "engaging", "click", "wonderful"]
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const socialLink =
    "relative px-3 py-1 rounded-full overflow-hidden group text-sm md:text-base"

  const bg =
    "absolute inset-0 bg-black scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"

  const text =
    "relative z-10 transition-colors duration-300 group-hover:text-white"

  return (
    <section className="bg-[#f4f4f2] px-5 sm:px-10 md:px-20 pb-16 md:pb-25 pt-20 md:pt-32 min-h-screen flex flex-col justify-between">

      {/* HERO TEXT */}
      <div>
        <Link href="/contact" className="group">
          <div className="max-w-6xl hover:text-[#90f188]">

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-1">
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-semibold">
                Let’s make
              </h2>

              <svg
                className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 text-[#90f188] group-hover:translate-x-2 transition-transform duration-300 mt-2 sm:mt-5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M5 12h14M13 5l6 7-6 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                />
              </svg>
            </div>

            <div className="mt-2">
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-semibold flex flex-wrap sm:flex-nowrap gap-2 sm:gap-4">
                something

                <span className="relative h-[60px] sm:h-[80px] md:h-[95px] overflow-hidden inline-block w-[200px] sm:w-[300px] md:w-[450px]">
                  <span
                    key={index}
                    className="absolute left-0 animate-slideWord"
                  >
                    {words[index]}
                  </span>
                </span>

              </h2>
            </div>

          </div>
        </Link>
      </div>

      {/* CONTACT INFO */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-16 md:mt-24 text-[15px] md:text-[17px] w-full md:w-[80%]">

        <div className="space-y-2">
          <p className="font-semibold flex items-center gap-2">
            <img src="/icons/globe.png" className="w-5 h-5" />
            We work globally
          </p>

          <p className="cursor-pointer flex items-center gap-2 group">
            Submit a brief
            <svg
              className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-200 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M5 12h14M13 5l6 7-6 7" />
            </svg>
          </p>

          <p className="leading-[1.2] hover:underline font-semibold break-words">
            contact@flowops.com
          </p>
        </div>

        <div className="space-y-1">
          <p className="font-semibold">USA</p>
          <p className="text-[#878e83]">Los Angeles, CA</p>
          <p className="text-[#878e83] break-words">jason@flowops.com</p>
        </div>

        <div className="space-y-1">
          <p className="font-semibold">Australia</p>
          <p className="text-[#878e83]">Perth, WA</p>
          <p className="text-[#878e83] break-words">jay@flowops.com.au</p>
        </div>

      </div>

      {/* FOOTER */}
      <div className="border-t border-green-400 mt-12 md:mt-16 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">

        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6">
          <p className="font-semibold">flowops</p>
          <p className="text-gray-500">© 2026 Privacy</p>
        </div>

        {/* SOCIAL LINKS */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-1 mt-4 md:mt-0">

          <Link href="https://twitter.com" target="_blank" className={socialLink}>
            <span className={bg}></span>
            <span className={text}>Twitter X</span>
          </Link>

          <span className="text-green-400 hidden md:inline">✱</span>

          <Link href="https://instagram.com" target="_blank" className={socialLink}>
            <span className={bg}></span>
            <span className={text}>Instagram</span>
          </Link>

          <span className="text-green-400 hidden md:inline">✱</span>

          <Link href="https://linkedin.com" target="_blank" className={socialLink}>
            <span className={bg}></span>
            <span className={text}>LinkedIn</span>
          </Link>

        </div>

      </div>

    </section>
  )
}