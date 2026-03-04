import express from 'express';
import { createServer as createViteServer } from 'vite';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes FIRST
  app.post('/api/submit', async (req, res) => {
    const { firstName, email } = req.body;

    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    try {
      // In a real application, you would configure this with your actual SMTP credentials
      // For this example, we'll use a test account or just log if no credentials are provided
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: parseInt(process.env.SMTP_PORT || '465'),
        secure: true,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const mailOptions = {
        from: '"AM Clínica" <merinodrariel@gmail.com>',
        to: email,
        subject: 'Confirma tu consulta en AM Estética Dental',
        html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Inter:wght@300;400;500&display=swap');
            body { margin: 0; padding: 0; background-color: #000000; font-family: 'Inter', -apple-system, sans-serif; color: #ffffff; -webkit-font-smoothing: antialiased; }
            table { border-collapse: collapse; }
            a { text-decoration: none; }
          </style>
        </head>
        <body style="margin: 0; padding: 0; background-color: #000000; font-family: 'Inter', -apple-system, sans-serif; color: #ffffff;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #000000; padding: 40px 20px;">
            <tr>
              <td align="center">
                <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 500px; background-color: #050505; border: 1px solid #1f1f1f; border-radius: 16px; overflow: hidden;">
                  <tr>
                    <td align="center" style="padding: 40px 40px 20px 40px;">
                      <img src="https://i.ibb.co/bJC2S6s/am-logo-horizontal-final.png" width="160" alt="AM Estética Dental" style="display: block; border: 0; max-width: 100%; height: auto;">
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 0 40px 40px 40px;">
                      <h1 style="font-family: 'Cormorant Garamond', Georgia, serif; font-size: 28px; font-weight: 500; margin: 0 0 16px 0; text-align: center; color: #ffffff;">Hola, ${firstName || 'paciente'}</h1>
                      <p style="font-size: 15px; line-height: 1.6; color: #a1a1aa; margin: 0 0 32px 0; text-align: center; font-weight: 300;">
                        Gracias por elegir AM Estética Dental. Para confirmar tu turno y asegurar tu espacio, por favor completa los siguientes pasos.
                      </p>
                      
                      <div style="margin-bottom: 32px;">
                        <p style="font-size: 11px; text-transform: uppercase; letter-spacing: 2px; color: #71717a; margin: 0 0 16px 0; text-align: center; font-weight: 500;">1. Realiza el pago</p>
                        <table width="100%" cellpadding="0" cellspacing="0">
                          <tr>
                            <td style="padding-bottom: 12px;">
                              <a href="https://mpago.la/2rjmF2W" style="display: block; text-align: center; background-color: #ffffff; color: #000000; padding: 16px 20px; border-radius: 8px; font-size: 13px; font-weight: 500; letter-spacing: 0.5px; text-decoration: none;">Abonar Dr. Merino ($100k)</a>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <a href="https://mpago.la/2MJhrW6" style="display: block; text-align: center; background-color: transparent; color: #ffffff; padding: 16px 20px; border-radius: 8px; font-size: 13px; font-weight: 500; border: 1px solid #333333; letter-spacing: 0.5px; text-decoration: none;">Abonar Staff Médico ($50k)</a>
                            </td>
                          </tr>
                        </table>
                      </div>

                      <hr style="border: none; border-top: 1px solid #1f1f1f; margin: 32px 0;">

                      <div style="margin-bottom: 32px;">
                        <p style="font-size: 11px; text-transform: uppercase; letter-spacing: 2px; color: #71717a; margin: 0 0 16px 0; text-align: center; font-weight: 500;">2. Reserva tu horario</p>
                        <table width="100%" cellpadding="0" cellspacing="0">
                          <tr>
                            <td style="padding-bottom: 12px;">
                              <a href="https://calendar.app.google/oc4VZPzsDkhwB3r58" style="display: block; text-align: center; background-color: #ffffff; color: #000000; padding: 16px 20px; border-radius: 8px; font-size: 13px; font-weight: 500; letter-spacing: 0.5px; text-decoration: none;">Consigue tu turno online</a>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <a href="https://wa.link/zolb52" style="display: block; text-align: center; background-color: #052e16; color: #4ade80; padding: 16px 20px; border-radius: 8px; font-size: 13px; font-weight: 500; border: 1px solid #14532d; letter-spacing: 0.5px; text-decoration: none;">Pido turno por WhatsApp</a>
                            </td>
                          </tr>
                        </table>
                      </div>

                      <div style="text-align: center; padding-top: 32px; border-top: 1px solid #1f1f1f;">
                        <p style="font-family: 'Cormorant Garamond', Georgia, serif; font-size: 20px; color: #ffffff; margin: 0 0 8px 0; font-weight: 500;">AM Clínica Estética Dental</p>
                        <p style="font-size: 12px; color: #71717a; margin: 0 0 24px 0; letter-spacing: 1px; text-transform: uppercase;">Puerto Madero</p>
                        
                        <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 24px;">
                          <tr>
                            <td align="center">
                              <a href="https://bit.ly/Clínica-AM-Google-Maps" style="color: #a1a1aa; font-size: 12px; margin: 0 12px; border-bottom: 1px solid #333; padding-bottom: 2px; text-decoration: none;">Google Maps</a>
                              <a href="https://bit.ly/ClínicaAM-Waze" style="color: #a1a1aa; font-size: 12px; margin: 0 12px; border-bottom: 1px solid #333; padding-bottom: 2px; text-decoration: none;">Waze</a>
                            </td>
                          </tr>
                        </table>
                        
                        <p style="font-size: 11px; color: #52525b; margin: 0;">
                          ¿Ya nos visitaste? <a href="https://bit.ly/AM-DejanosTuOpinion" style="color: #71717a; text-decoration: none; border-bottom: 1px solid #52525b;">Déjanos tu opinión</a>
                        </p>
                      </div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
        `,
      };

      if (process.env.SMTP_USER && process.env.SMTP_PASS) {
        await transporter.sendMail(mailOptions);
        console.log('Email sent successfully to', email);
      } else {
        console.log('SMTP credentials not provided. Email would have been sent to:', email);
        console.log('Email content:', mailOptions.html);
      }

      res.json({ success: true });
    } catch (error) {
      console.error('Error sending email:', error);
      res.status(500).json({ error: 'Failed to send email' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
