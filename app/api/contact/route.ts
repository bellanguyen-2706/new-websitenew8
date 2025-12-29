import { NextResponse } from "next/server"
import { google } from "googleapis"
import { Resend } from "resend"

// Email configuration
const resendApiKey = process.env.RESEND_API_KEY
const toEmail = process.env.CONTACT_NOTIFY_EMAIL || "bella.nguyen@rennlabs.com"
const fromEmail = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev"

// Google Sheets configuration
const sheetsEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL
const sheetsKey = process.env.GOOGLE_SERVICE_ACCOUNT_KEY
const sheetsSpreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID

function getSheetsClient() {
  if (!sheetsEmail || !sheetsKey || !sheetsSpreadsheetId) {
    console.log("Google Sheets not configured - missing credentials")
    return null
  }

  try {
    const auth = new google.auth.JWT({
      email: sheetsEmail,
      key: sheetsKey.replace(/\\n/g, "\n"),
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    })

    return google.sheets({ version: "v4", auth })
  } catch (error) {
    console.error("Failed to initialize Google Sheets client:", error)
    return null
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const {
      firstName = "",
      lastName = "",
      email = "",
      jobTitle = "",
      company = "",
      website = "",
      firmType = "",
      linkedin = "",
      purpose = "",
      message = "",
    } = body

    const nameLine = [firstName, lastName].filter(Boolean).join(" ").trim() || "Unknown sender"
    const timestamp = new Date().toISOString()

    // Prepare email content
    const subject = `New CQ Contact Form Submission from ${nameLine}`

    const htmlContent = `
      <h2>New Contact Form Submission</h2>
      <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
      <hr />
      <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold; width: 150px;">Name</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;">${nameLine}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Email</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;"><a href="mailto:${email}">${email || "N/A"}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Job Title</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;">${jobTitle || "N/A"}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Company</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;">${company || "N/A"}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Website</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;">${website ? `<a href="${website}">${website}</a>` : "N/A"}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Firm Type</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;">${firmType || "N/A"}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">LinkedIn</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;">${linkedin ? `<a href="${linkedin}">${linkedin}</a>` : "N/A"}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Purpose</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;">${purpose || "N/A"}</td>
        </tr>
      </table>
      <h3 style="margin-top: 20px;">Message</h3>
      <p style="background: #f9f9f9; padding: 15px; border-radius: 5px; white-space: pre-wrap;">${message || "No message provided"}</p>
    `

    const textContent = [
      `New CQ Contact Form Submission`,
      `================================`,
      ``,
      `Name: ${nameLine}`,
      `Email: ${email || "N/A"}`,
      `Job Title: ${jobTitle || "N/A"}`,
      `Company: ${company || "N/A"}`,
      `Website: ${website || "N/A"}`,
      `Firm Type: ${firmType || "N/A"}`,
      `LinkedIn: ${linkedin || "N/A"}`,
      `Purpose: ${purpose || "N/A"}`,
      ``,
      `Message:`,
      `--------`,
      message || "No message provided",
    ].join("\n")

    const results = {
      email: { success: false, error: null as string | null },
      sheets: { success: false, error: null as string | null },
    }

    // Send email via Resend
    if (resendApiKey) {
      try {
        const resend = new Resend(resendApiKey)
        await resend.emails.send({
          from: fromEmail,
          to: toEmail,
          subject,
          replyTo: email || undefined,
          html: htmlContent,
          text: textContent,
        })
        results.email.success = true
        console.log(`Email sent successfully to ${toEmail}`)
      } catch (emailError) {
        results.email.error = emailError instanceof Error ? emailError.message : "Unknown email error"
        console.error("Failed to send email:", emailError)
      }
    } else {
      results.email.error = "Resend API key not configured"
      console.log("Email notification skipped - RESEND_API_KEY not set")
    }

    // Save to Google Sheets
    const sheets = getSheetsClient()
    if (sheets && sheetsSpreadsheetId) {
      try {
        await sheets.spreadsheets.values.append({
          spreadsheetId: sheetsSpreadsheetId,
          range: "Leads!A:K",
          valueInputOption: "RAW",
          requestBody: {
            values: [
              [
                timestamp,
                firstName,
                lastName,
                email,
                jobTitle,
                company,
                website,
                firmType,
                linkedin,
                purpose,
                message,
              ],
            ],
          },
        })
        results.sheets.success = true
        console.log("Data saved to Google Sheets successfully")
      } catch (sheetsError) {
        results.sheets.error = sheetsError instanceof Error ? sheetsError.message : "Unknown sheets error"
        console.error("Failed to save to Google Sheets:", sheetsError)
      }
    } else {
      results.sheets.error = "Google Sheets not configured"
      console.log("Google Sheets save skipped - credentials not set")
    }

    // Return success if at least one operation succeeded
    if (results.email.success || results.sheets.success) {
      return NextResponse.json({
        ok: true,
        results,
      })
    }

    // Both operations failed
    return NextResponse.json(
      {
        error: "Failed to process contact form",
        details: results,
      },
      { status: 500 }
    )

  } catch (error) {
    console.error("Contact form submission failed:", error)
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    )
  }
}
