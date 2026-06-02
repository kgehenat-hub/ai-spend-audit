"use client";
// app/audit/page.tsx
import {
  JSX,
  useState,
  useEffect,
} from "react";

import { useRouter } from "next/navigation";

import { runAudit } from "../lib/auditengine"
import { main } from "framer-motion/client";







type ToolOption = {
  name: string;
  plans: string[];
};

const AI_TOOLS: ToolOption[] = [
  {
    name: "Cursor",
    plans: ["Hobby", "Pro", "Business", "Enterprise"],
  },

  {
    name: "GitHub Copilot",
    plans: ["Individual", "Business", "Enterprise"],
  },

  {
    name: "Claude",
    plans: [
      "Free",
      "Pro",
      "Max",
      "Team",
      "Enterprise",
      "API Direct",
    ],
  },

  {
    name: "ChatGPT",
    plans: [
      "Plus",
      "Team",
      "Enterprise",
      "API Direct",
    ],
  },

  {
    name: "Anthropic API",
    plans: ["API Direct"],
  },

  {
    name: "OpenAI API",
    plans: ["API Direct"],
  },

  {
    name: "Gemini",
    plans: ["Pro", "Ultra", "API"],
  },

  {
    name: "Windsurf",
    plans: ["Free", "Pro", "Teams"],
  },
];

type ToolRow = {
  tool: string;
  plan: string;
  seats: string;
  monthlyCost: string;
};

export default function AuditPage(): JSX.Element {
 const router = useRouter();
 const [teamSize, setTeamSize] =
  useState("");
  const [tool, setTool] =
  useState([]);


const [useCase, setUseCase] =
  useState("");
  useEffect(() => {

  const savedAudit =
    localStorage.getItem(
      "auditForm"
    );

  if (savedAudit) {

    const parsed =
      JSON.parse(savedAudit);

    setTools(parsed.tools || []);

    setTeamSize(
      parsed.teamSize || ""
    );

    setUseCase(
      parsed.useCase || ""
    );
  }

}, []);
useEffect(() => {

  localStorage.setItem(
    "auditForm",

    JSON.stringify({
      tool,
      teamSize,
      useCase,
    })
  );

}, [tool, teamSize, useCase]);

 const handleRunAudit = () => {

  const formattedTools = tools.map(
    (tool) => ({
      tool: tool.tool,
      plan: tool.plan,
      seats: Number(tool.seats),
      monthlyCost: Number(
        tool.monthlyCost
      ),
    })
  );

 const results =
    runAudit(formattedTools);

  localStorage.setItem(
    "auditResults",
    JSON.stringify(results)
  );

  router.push("/results");
};
  const [tools, setTools] = useState<ToolRow[]>([
    {
      tool: "",
      plan: "",
      seats: "",
      monthlyCost: "",
    },
  ]);

  const handleToolChange = (
    index: number,
    field: keyof ToolRow,
    value: string
  ): void => {

    const updatedTools = [...tools];

    updatedTools[index][field] = value;

    // Reset plan when tool changes
    if (field === "tool") {
      updatedTools[index].plan = "";
    }

    setTools(updatedTools);
  };

  const addToolRow = (): void => {
    setTools([
      ...tools,
      {
        tool: "",
        plan: "",
        seats: "",
        monthlyCost: "",
      },
    ]);
  };

  return (
    <main className="min-h-screen bg-black text-white px-6 py-8">

      <section className="max-w-6xl mx-auto">

        {/* TEAM CARD */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 mb-8">

          <h2 className="text-3xl font-bold">
            Tell us about your team
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mt-8">

            <div>
              <label className="text-sm text-zinc-400 block mb-2">
                TEAM SIZE
              </label>

             <input
             type="number"
             placeholder="e.g. 5"
                 value={teamSize}
                onChange={(e) =>
                setTeamSize(e.target.value)
  }
            ></input></div>

            <div>
              <select
              
  value={useCase}
  onChange={(e) =>
    setUseCase(e.target.value)
  }
  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-4 outline-none"
>
   
      
                <option value="">
                  Select use case...
                </option>

                <option value="coding">
                  Coding
                </option>

                <option value="writing">
                  Writing
                </option>

                <option value="data">
                  Data
                </option>

                <option value="research">
                  Research
                </option>

                <option value="mixed">
                  Mixed
                </option>
              </select>
            </div>

          </div>
        </div>

        {/* TOOLS CARD */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

          <h2 className="text-3xl font-bold">
            Your AI tools
          </h2>

          <p className="text-zinc-400 mt-3">
            Add every AI subscription your team currently pays for.
          </p>

          {/* HEADERS */}
          <div className="hidden md:grid grid-cols-4 gap-4 mt-10 text-zinc-500 text-sm font-medium">
            <p>TOOL</p>
            <p>PLAN</p>
            <p>SEATS</p>
            <p>MONTHLY COST</p>
          </div>

          {/* TOOL ROWS */}
          {tools.map((toolRow, index) => {

            const selectedTool = AI_TOOLS.find(
              (tool) => tool.name === toolRow.tool
            );

            return (
              <div
                key={index}
                className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4"
              >

                {/* TOOL DROPDOWN */}
                <select
                  value={toolRow.tool}
                  onChange={(e) =>
                    handleToolChange(
                      index,
                      "tool",
                      e.target.value
                    )
                  }
                  className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-4 outline-none"
                >
                  <option value="">
                    Select Tool
                  </option>

                  {AI_TOOLS.map((tool) => (
                    <option
                      key={tool.name}
                      value={tool.name}
                    >
                      {tool.name}
                    </option>
                  ))}
                </select>

                {/* PLAN DROPDOWN */}
                <select
                  value={toolRow.plan}
                  onChange={(e) =>
                    handleToolChange(
                      index,
                      "plan",
                      e.target.value
                    )
                  }
                  className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-4 outline-none"
                >
                  <option value="">
                    Select Plan
                  </option>

                  {selectedTool?.plans.map((plan) => (
                    <option
                      key={plan}
                      value={plan}
                    >
                      {plan}
                    </option>
                  ))}
                </select>

                {/* SEATS */}
                <input
                  type="number"
                  placeholder="Seats"
                  value={toolRow.seats}
                  onChange={(e) =>
                    handleToolChange(
                      index,
                      "seats",
                      e.target.value
                    )
                  }
                  className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-4 outline-none"
                />

                {/* MONTHLY COST */}
                <input
                  type="number"
                  placeholder="$ Monthly Cost"
                  value={toolRow.monthlyCost}
                  onChange={(e) =>
                    handleToolChange(
                      index,
                      "monthlyCost",
                      e.target.value
                    )
                  }
                  className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-4 outline-none"
                />

              </div>
            );
          })}

          {/* ADD BUTTON */}
          <button
            type="button"
            onClick={addToolRow}
            className="mt-8 border border-zinc-700 px-5 py-3 rounded-xl hover:bg-zinc-800 transition"
          >
            + Add another tool
          </button>

          {/* ACTION BUTTONS */}
          <div className="flex justify-end gap-4 mt-10">

            <button
              type="button"
              className="border border-zinc-700 px-6 py-3 rounded-xl hover:bg-zinc-800 transition"
            >
              ← Back
            </button>
<button
  type="button"
  onClick={handleRunAudit}
  className="bg-white text-black px-6 py-3 rounded-xl font-semibold"
>
  Run Audit →
</button>

          </div>

        </div>

      </section>

    </main>
  );
}



// // app/audit/page.tsx

// "use client";

// import React, { JSX } from "react";

// export default function AuditPage(): JSX.Element {
//   return (
//     <main className="min-h-screen bg-black text-white px-6 py-8">

//       {/* FORM SECTION */}
//       <section className="max-w-6xl mx-auto">

//         {/* STEPS */}
//         <div className="grid grid-cols-3 border border-zinc-800 rounded-2xl overflow-hidden mb-8">

//           <div className="bg-zinc-800 p-5 text-center font-medium">
//             1. Your Stack
//           </div>

//           <div className="bg-zinc-900 p-5 text-center text-zinc-400">
//             2. Review Audit
//           </div>

//           <div className="bg-zinc-900 p-5 text-center text-zinc-400">
//             3. Get Report
//           </div>

//         </div>

//         {/* TEAM CARD */}
//         <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 mb-8">

//           <h2 className="text-3xl font-bold">
//             Tell us about your team
//           </h2>

//           <p className="text-zinc-400 mt-3">
//             This helps us evaluate whether your plans are sized correctly.
//           </p>

//           <div className="grid md:grid-cols-2 gap-6 mt-8">

//             <div>
//               <label className="text-sm text-zinc-400 block mb-2">
//                 TEAM SIZE
//               </label>

//               <input
//                 type="number"
//                 placeholder="e.g. 5"
//                 className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-4 outline-none"
//               />
//             </div>

//             <div>
//               <label className="text-sm text-zinc-400 block mb-2">
//                 PRIMARY USE CASE
//               </label>

//               <select className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-4 outline-none">
//                 <option>Select use case...</option>
//                 <option>Coding</option>
//                 <option>Research</option>
//                 <option>Writing</option>
//                 <option>Data Analysis</option>
//                 <option>Mixed</option>
//               </select>
//             </div>

//           </div>
//         </div>

//         {/* TOOLS CARD */}
//         <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

//           <h2 className="text-3xl font-bold">
//             Your AI tools
//           </h2>

//           <p className="text-zinc-400 mt-3">
//             Add every AI subscription your team currently pays for.
//           </p>

//           {/* TABLE HEADERS */}
//           <div className="hidden md:grid grid-cols-4 gap-4 mt-10 text-zinc-500 text-sm font-medium">
//             <p>TOOL</p>
//             <p>PLAN</p>
//             <p>SEATS / USERS</p>
//             <p>MONTHLY COST</p>
//           </div>

//           {/* INPUT ROW */}
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">

//             <input
//               type="text"
//               placeholder="ChatGPT"
//               className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-4 outline-none"
//             />

//             <select className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-4 outline-none">
//               <option>Plus</option>
//               <option>Team</option>
//               <option>Enterprise</option>
//             </select>

//             <input
//               type="number"
//               placeholder="5"
//               className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-4 outline-none"
//             />

//             <input
//               type="number"
//               placeholder="200"
//               className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-4 outline-none"
//             />

//           </div>

//           <button
//             type="button"
//             className="mt-8 border border-zinc-700 px-5 py-3 rounded-xl hover:bg-zinc-800 transition"
//           >
//             + Add another tool
//           </button>

//           {/* BUTTONS */}
//           <div className="flex justify-end gap-4 mt-10">

//             <button
//               type="button"
//               className="border border-zinc-700 px-6 py-3 rounded-xl hover:bg-zinc-800 transition"
//             >
//               ← Back
//             </button>

//             <button
//               type="button"
//               className="bg-white text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
//             >
//               Run Audit →
//             </button>

//           </div>

//         </div>

//         {/* FOOTER */}
//         <footer className="text-center py-16 text-zinc-500">
//           Built with Next.js + Tailwind CSS
//         </footer>

//       </section>

//     </main>
//   );
// }