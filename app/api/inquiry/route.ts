import { NextResponse } from "next/server"
import { Resend } from "resend"

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null

export async function POST(request: Request) {
  try {
    const { name, email, company, quantity, notes, leatherName } = await request.json()

    if (!name || !email || !leatherName) {
      return NextResponse.json({ error: "Name, email, and leather type are required." }, { status: 400 })
    }

    if (!resend) {
      console.warn("RESEND_API_KEY is missing. Mocking successful submission.")
      return NextResponse.json({
        success: true,
        message: "Inquiry received successfully (Resend demo mode)."
      })
    }

    const toEmail = process.env.CONTACT_RECEIVER_EMAIL || "info@vtiexports.com"

    const data = await resend.emails.send({
      from: "Vti Exports Website <onboarding@resend.dev>",
      to: toEmail,
      subject: `New Leather Inquiry for ${leatherName} from ${name}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; line-height: 1.6;">
          <h2>New Leather Specification Inquiry</h2>
          <p><strong>Leather Type:</strong> ${leatherName}</p>
          <p><strong>Contact Name:</strong> ${name}</p>
          <p><strong>Email Address:</strong> ${email}</p>
          <p><strong>Company Name:</strong> ${company || "Not provided"}</p>
          <p><strong>Requested Sample Quantity:</strong> ${quantity || "Not provided"} sq. ft.</p>
          <p><strong>Additional Notes:</strong></p>
          <blockquote style="border-left: 4px solid #ccc; padding-left: 15px; margin-left: 0;">
            ${(notes || "No notes provided").replace(/\n/g, "<br />")}
          </blockquote>
        </div>
      `
    })

    return NextResponse.json({ success: true, data })
  } catch (error: any) {
    console.error("Resend API error:", error)
    return NextResponse.json({ error: error.message || "Failed to process inquiry." }, { status: 500 })
  }
}
