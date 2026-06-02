


import OpenAI
from "openai";

const openai =
  new OpenAI({
    apiKey:
      process.env.OPENAI_API_KEY,
  });

export async function POST(
  req: Request
) {

  try {

    const body =
      await req.json();

    const prompt = `
Generate a professional
100-word AI spend audit summary.

Audit Data:
${JSON.stringify(body)}
`;

    const completion =
      await openai.chat.completions.create({
        model:
          "gpt-4o-mini",

        messages: [
          {
            role: "system",
            content:
              "You are an AI spend optimization expert.",
          },

          {
            role: "user",
            content:
              prompt,
          },
        ],
      });

    const summary =
      completion.choices[0]
        .message.content;

    return Response.json({
      summary,
    });

  } catch (error) {

    console.log(
      "OPENAI ERROR:",
      error
    );

    return Response.json({
      summary:
        "Your organization has opportunities to optimize AI spending through better plan selection and reduced overlap between tools.",
    });
  }
}
// import {
//   GoogleGenerativeAI,
// } from "@google/generative-ai";

// const genAI =
//   new GoogleGenerativeAI(
//     process.env.GEMINI_API_KEY!
//   );

// export async function POST(
//   req: Request
// ) {

//   try {

//     const body =
//       await req.json();

//     const prompt = `
// Generate a professional 100-word AI spend audit summary.

// Audit Data:
// ${JSON.stringify(body)}
// `;

//     const model =
//       genAI.getGenerativeModel({
//         model:"gemini-2.0-flash",
//       });

//     const result =
//   await model.generateContent({
//     contents: [
//       {
//         role: "user",
//         parts: [
//           {
//             text: prompt,
//           },
//         ],
//       },
//     ],
//   });
//     const response =
//       result.response;

//     const text =
//       response.text();

//     return Response.json({
//       summary: text,
//     });

//   } catch (error) {

//     console.error(
//       "GEMINI ERROR:",
//       error
//     );

//     return Response.json({
//       summary:
//         "Your organization has opportunities to optimize AI spending through better plan selection and reduced overlap between tools"
//     });
//   }
// }