import nodemailer from "nodemailer";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return Response.json(
        { success: false, message: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // Use App Password (not your Gmail password)
      },
    });

    // Email to YOU (portfolio owner)
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: `📬 New Message: ${subject || "Portfolio Contact"} — from ${name}`,
      html: `
        <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #080B14; color: #E2E8F0; border-radius: 12px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #0AFFE8, #7B2FFF); padding: 2px;">
            <div style="background: #080B14; padding: 40px 32px;">
              <h1 style="color: #0AFFE8; font-size: 24px; margin: 0 0 8px;">New Contact Message</h1>
              <p style="color: #8892A4; margin: 0; font-size: 14px;">Received from your portfolio website</p>
            </div>
          </div>
          <div style="padding: 32px; border: 1px solid rgba(255,255,255,0.06); border-top: none; border-radius: 0 0 12px 12px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.06); color: #8892A4; width: 100px; font-size: 13px;">From</td>
                <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.06); color: #E2E8F0; font-weight: 600;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.06); color: #8892A4; font-size: 13px;">Email</td>
                <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.06); color: #0AFFE8;">
                  <a href="mailto:${email}" style="color: #0AFFE8; text-decoration: none;">${email}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.06); color: #8892A4; font-size: 13px;">Subject</td>
                <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.06); color: #E2E8F0;">${subject || "No subject"}</td>
              </tr>
            </table>
            <div style="margin-top: 24px;">
              <p style="color: #8892A4; font-size: 13px; margin-bottom: 8px;">MESSAGE</p>
              <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; padding: 16px; color: #E2E8F0; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${message}</div>
            </div>
            <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.06);">
              <a href="mailto:${email}?subject=Re: ${subject || "Your Portfolio Message"}" 
                style="display: inline-block; background: linear-gradient(135deg, #0AFFE8, #7B2FFF); color: #080B14; padding: 12px 28px; border-radius: 8px; font-weight: 700; text-decoration: none; font-size: 14px;">
                Reply to ${name}
              </a>
            </div>
          </div>
        </div>
      `,
    });

    // Confirmation email to the SENDER
    await transporter.sendMail({
      from: `"${process.env.PORTFOLIO_OWNER_NAME || "Muhammad Ali"}" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `✅ Message Received — I'll get back to you soon!`,
      html: `
        <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #080B14; color: #E2E8F0; border-radius: 12px; overflow: hidden; border: 1px solid rgba(10,255,232,0.2);">
          <div style="padding: 40px 32px; text-align: center; background: linear-gradient(135deg, rgba(10,255,232,0.1), rgba(123,47,255,0.1));">
            <div style="font-size: 48px; margin-bottom: 16px;">👋</div>
            <h1 style="color: #E2E8F0; font-size: 26px; margin: 0 0 8px;">Thanks for reaching out, ${name}!</h1>
            <p style="color: #8892A4; margin: 0; font-size: 15px;">Your message has been received successfully.</p>
          </div>
          <div style="padding: 32px;">
            <p style="color: #E2E8F0; line-height: 1.7; font-size: 15px;">
              I've received your message and will get back to you within <strong style="color: #0AFFE8;">24 hours</strong>. 
              In the meantime, feel free to check out my work on GitHub or connect with me on LinkedIn.
            </p>
            <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; padding: 16px; margin: 20px 0;">
              <p style="color: #8892A4; font-size: 12px; margin: 0 0 4px; text-transform: uppercase; letter-spacing: 0.05em;">Your message</p>
              <p style="color: #E2E8F0; margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${message}</p>
            </div>
            <p style="color: #8892A4; font-size: 14px;">
              Best regards,<br/>
              <strong style="color: #0AFFE8;">${process.env.PORTFOLIO_OWNER_NAME || "Muhammad Ali"}</strong><br/>
              MERN Stack Developer
            </p>
          </div>
        </div>
      `,
    });

    return Response.json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error("Email error:", error);
    return Response.json(
      { success: false, message: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}
