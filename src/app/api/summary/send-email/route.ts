import { Resend }
from "resend";

const resend =
  new Resend(
    process.env.RESEND_API_KEY
  );

export async function POST(
  req: Request
) {

  try {

    const body =
      await req.json();

    await resend.emails.send({
      from:
        "onboarding@resend.dev",

      to: body.email,

      subject:
        "Your AI Audit Results",

      html: `
        <h1>AI Audit Completed</h1>

        <p>
          Thanks for using StackAudit.
        </p>

        <p>
          Potential Monthly Savings:
          $${body.savings}
        </p>
      `,
    });

    return Response.json({
      success: true,
    });

  } catch (error) {

    console.log(error);

    return Response.json({
      success: false,
    });
  }
}