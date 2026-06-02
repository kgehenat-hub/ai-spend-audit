// app/results/page.tsx

"use client"
import { supabase }
from "../lib/supabase";
import { v4 as uuidv4 }
from "uuid";
import React, {
  JSX,
  useEffect,
  useState,
} from "react";
import  { useRouter } from "next/navigation";


type AuditResult = {
  tool: string;
  currentSpend: number;
  recommendedSpend: number;
  monthlySavings: number;
  annualSavings: number;
  action: string;
  reason: string;
};

export default  function ResultsPage(): JSX.Element {
  const [email, setEmail] =
  useState("");

const [company, setCompany] =
  useState("");

const [role, setRole] =
  useState("");

const [loading, setLoading] =
  useState(false);
  const [summary, setSummary] =
  useState("");

const router =
  useRouter();
  const [results, setResults] =
    useState<AuditResult[]>([]);
  
  
    const handleSaveLead =
  async () => {
      const publicId = 
  uuidv4();
    await fetch(
  "/api/summary/send-email",
  {
    method: "POST",

    headers: {
      "Content-Type":
        "application/json",
    },

    body: JSON.stringify({
      email,
      savings:
        totalMonthlySavings,
    }),
    
  }
  

);
router.push(
  `/results/${publicId}`
)
  try {

    setLoading(true);
  


    const {
      error,
    } = await supabase
      .from("audits")
      .insert([
        {
          email,
          company,
          role,
          results,
           public_id: publicId,
        },
      ]);

    if (error) {
      console.log(error);
      return;
    }

    alert(
      "Audit saved successfully!"
    );

  } catch (error) {

    console.log(error);

  } finally {

    setLoading(false);
  }


};

  useEffect(() => {
    

    const storedResults =
      localStorage.getItem(
        "auditResults"
      );

    if (storedResults) {

        const parsed =
      JSON.parse(storedResults);

    setResults(parsed);

    fetch("/api/summary", {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify(parsed),
    })
      .then((res) => res.json())

      .then((data) => {
        setSummary(data.summary);
      });
  }

    
    
  

  }, []);


  const totalMonthlySavings =
    results.reduce(
      (sum, item) =>
        sum + item.monthlySavings,
      0
    );

  const totalAnnualSavings =
    totalMonthlySavings * 12;

  return (
    
    <main className="min-h-screen bg-black text-white px-6 py-10">

      <section className="max-w-6xl mx-auto">

        {/* HERO */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-9 mt-8">

  <h2 className="text-2xl font-bold">
    AI Audit Summary
  </h2>

  <p className="text-zinc-400 mt-4 leading-8">
    {summary}
  </p>

</div>
        <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-3xl p-10 text-center mt-8">

          <p className="text-zinc-400 uppercase tracking-widest text-sm">
            Potential Savings Found
          </p>

          <h1 className="text-7xl font-bold mt-6 text-green-400">
            ${totalMonthlySavings}

            <span className="text-3xl text-white">
              /mo
            </span>
          </h1>

          <p className="text-zinc-400 mt-4 text-xl">
            ${totalAnnualSavings}/year potential savings
          </p>

        </div>

        {/* CONDITIONAL CTA */}
        {totalMonthlySavings > 500 ? (

          <div className="bg-blue-500/10 border border-blue-500/30 rounded-3xl p-8 mt-8">

            <h2 className="text-3xl font-bold">
              You’re leaving serious money on the table.
            </h2>

            <p className="text-zinc-300 mt-4">
              Credex can help optimize procurement,
              vendor credits, and enterprise AI spend.
            </p>

            <button className="mt-6 bg-blue-500 px-6 py-3 rounded-xl font-semibold">
              Book Credex Consultation
            </button>

          </div>

        ) : (

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 mt-8">

            <h2 className="text-3xl font-bold">
              Your AI spend looks healthy.
            </h2>

            <p className="text-zinc-400 mt-4">
              We’ll notify you when better optimization
              opportunities appear.
            </p>

            {/* <input
              type="email"
              placeholder="Enter email"
              className="mt-6 w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-4"
            /> */}
            <div className="mt-6 space-y-4">

  <input
    type="email"
    placeholder="Email"
    value={email}
    onChange={(e) =>
      setEmail(e.target.value)
    }
    className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-4"
  />

  <input
    type="text"
    placeholder="Company Name"
    value={company}
    onChange={(e) =>
      setCompany(e.target.value)
    }
    className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-4"
  />

  <input
    type="text"
    placeholder="Role"
    value={role}
    onChange={(e) =>
      setRole(e.target.value)
    }
    className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-4"
  />

  <button
    onClick={handleSaveLead}
    className="bg-white text-black px-6 py-3 rounded-xl font-semibold"
  >
    {loading
      ? "Saving..."
      : "Save Audit"}
  </button>

</div>

          </div>

        )}

        {/* RESULTS */}
        <div className="space-y-6 mt-10">

          {results.map((result) => (

            <div
              key={result.tool}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8"
            >

              <div className="flex justify-between items-start flex-wrap gap-4">

                <div>

                  <h2 className="text-3xl font-bold">
                    {result.tool}
                  </h2>

                  <p className="text-zinc-400 mt-3">
                    {result.reason}
                  </p>

                </div>

                <div className="text-right">

                  <p className="text-zinc-500">
                    Monthly Savings
                  </p>

                  <h3 className="text-4xl font-bold text-green-400">
                    ${result.monthlySavings}
                  </h3>

                </div>

              </div>

              <div className="grid md:grid-cols-3 gap-6 mt-8">

                <div className="bg-zinc-800 rounded-2xl p-5">

                  <p className="text-zinc-500 text-sm">
                    Current Spend
                  </p>

                  <h3 className="text-2xl font-bold mt-2">
                    ${result.currentSpend}
                  </h3>

                </div>

                <div className="bg-zinc-800 rounded-2xl p-5">

                  <p className="text-zinc-500 text-sm">
                    Recommended
                  </p>

                  <h3 className="text-2xl font-bold mt-2">
                    ${result.recommendedSpend}
                  </h3>

                </div>

                <div className="bg-zinc-800 rounded-2xl p-5">

                  <p className="text-zinc-500 text-sm">
                    Action
                  </p>

                  <h3 className="text-xl font-bold mt-2">
                    {result.action}
                  </h3>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

    </main>
  );
}