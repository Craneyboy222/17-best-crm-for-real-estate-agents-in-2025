import nodemailer from 'nodemailer';

export async function sendEmail(to: string, subject: string, text: string, html: string) {
  let transporter = nodemailer.createTransport({
    service: 'Gmail',
    auth: {
      user: process.env.EMAIL,
      pass: process.env.EMAIL_PASSWORD
    }
  });

  let info = await transporter.sendMail({
    from: `"No Reply" <${process.env.EMAIL}>`,
    to,
    subject,
    text,
    html
  });

  return info;
}