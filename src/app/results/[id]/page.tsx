import CopyButton
from "@/app/components/CopyButton";
// import { supabase }
// from "@/app/lib/supabase";
import { supabaseServer}
from "@/app/lib/supabase-server";


 export const dynamic = 'force-dynamic';
 export const runtime = 'nodejs';

export default async function ResultPage(
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  }
) {
   const { id } = await params;


const { data } =
  await supabaseServer
    .from("audits")
    .select("*")
    .eq(
      "public_id",
      id
    )
    .single();
  // const { data } =
  //   await supabase
  //     .from("audits")
  //     .select("*")
  //     .eq(
  //       "public_id",
  //       id,
  //     )
  //     .single();

  if (!data) {

    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">

        <h1 className="text-5xl font-bold">
          Audit Not Found
        </h1>

      </main>
    );
  }

  const totalSavings =
    data.results.reduce(
      (
        sum: number,
        item: any
      ) =>
        sum +
        item.monthlySavings,
      0
    );

  return (
    

    <main
     
    className="min-h-screen bg-black text-white px-6 py-10">

      <section className="max-w-6xl mx-auto">

        {/* HERO */}
        <div className="mt-6 flex justify-center">
          
{/* <div className="mt-10 flex justify-center">
  <CopyButton /> */}
{/* </div> */}
  {/* /* <button
    onClick={() =>
      navigator.clipboard.writeText(
        window.location.href
      )
    }
    className="bg-white text-black px-6 py-3 rounded-xl font-semibold"
  >
    Copy Share Link
  </button> */ }

</div>
        <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-3xl p-10 text-center">

          <p className="text-zinc-400 uppercase tracking-widest text-sm">
            Public AI Spend Audit
          </p>

          <h1 className="text-7xl font-bold mt-6 text-green-400">
            ${totalSavings}

            <span className="text-3xl text-white">
              /mo
            </span>
          </h1>

          <p className="text-zinc-400 mt-4 text-xl">
            Potential Monthly Savings
          </p>

        </div>

        <div className="mt-10 flex justify-center">
  <CopyButton />
  </div>
        {/* RESULTS */}
        <div className="space-y-6 mt-10">

          {data.results.map(
            (
              result: any,
              index: number
            ) => (

              <div
                key={index}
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
                      $
                      {result.monthlySavings}
                    </h3>

                  </div>

                </div>

                <div className="grid md:grid-cols-3 gap-6 mt-8">

                  <div className="bg-zinc-800 rounded-2xl p-5">

                    <p className="text-zinc-500 text-sm">
                      Current Spend
                    </p>

                    <h3 className="text-2xl font-bold mt-2">
                      $
                      {result.currentSpend}
                    </h3>

                  </div>

                  <div className="bg-zinc-800 rounded-2xl p-5">

                    <p className="text-zinc-500 text-sm">
                      Recommended
                    </p>

                    <h3 className="text-2xl font-bold mt-2">
                      $
                      {result.recommendedSpend}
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
            )
          )}

        </div>

      </section>

    </main>
  );
}

// import { supabase }
// from "@/app/lib/supabase";
// export const dynamic = 'force-dynamic';
// export const runtime = 'nodejs';

// export default async function ResultPage(
//   {
//     params,
//   }: {
//     params: Promise<{
//       id: string;
//     }>;
//   }
// ) {
//    const { id } = await params;

 

//   const { data } =
//     await supabase
//       .from("audits")
//       .select("*")
//       .eq(
//         "public_id",
//          id,
//       )
//       .single();

//   if (!data) {

//     return (
//       <main className="min-h-screen bg-black text-white p-10">

//         <h1 className="text-4xl font-bold">
//           Audit Not Found
//         </h1>

//       </main>
//     );
//   }

//   return (
//     <main className="min-h-screen bg-black text-white p-10">

//       <h1 className="text-5xl font-bold">
//         Public Audit Result
//       </h1>

//       <pre>
//         {JSON.stringify(
//           data,
//           null,
//           2
//         )}
//       </pre>

//     </main>
//   );
// }