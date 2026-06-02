// app/page.tsx

"use client";
import { motion } from "framer-motion";
import Link from "next/link";

import React, { JSX } from "react";


export default function Home(): JSX.Element {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-8">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold tracking-tight">
          Stack<span className="text-blue-500">Audit</span>
        </h1>

        <button
          type="button"
          className="border border-zinc-700 px-5 py-2 rounded-xl hover:bg-zinc-900 transition"
        >
          Audit My Stack →
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="text-center py-24 max-w-5xl mx-auto">

        <div className="inline-block bg-blue-500/10 border border-blue-500/30 text-blue-400 px-4 py-2 rounded-full text-sm font-medium">
          ✦ FREE AI SPEND AUDIT
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2 }}
        >
          <div className="text-center text-white"></div>
          <h1 className="text-6xl font-bold mt-8 leading-tight">
            You're probably <br />
            overpaying for AI.
          </h1>
        </motion.div>

        <p className="text-zinc-400 text-lg mt-6 max-w-2xl mx-auto leading-8">
          Input your AI tool subscriptions and get an instant audit —
          what to keep, what to cut, and exactly how much you'll save.
        </p>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">

          <div>
            <h2 className="text-5xl font-bold text-blue-500">
              $847
            </h2>

            <p className="text-zinc-500 mt-2">
              Avg monthly savings found
            </p>
          </div>

          <div>
            <h2 className="text-5xl font-bold text-blue-500">
              12
            </h2>

            <p className="text-zinc-500 mt-2">
              AI tools supported
            </p>
          </div>

          <div>
            <h2 className="text-5xl font-bold text-blue-500">
              2 min
            </h2>

            <p className="text-zinc-500 mt-2">
              Time to audit
            </p>
          </div>

        </div>
         <Link href="/audit">
        <button
          type="button"
          className="mt-14 bg-white text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition duration-300"
        >
          Start Free Audit →
        </button>
        </Link>

      </section>

    </main>
  );
}