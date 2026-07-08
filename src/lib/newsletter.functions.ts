import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const subscribeNewsletter = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) =>
    z
      .object({
        nome: z.string().trim().min(1, "Nome obrigatório").max(120),
        email: z.string().trim().email("E-mail inválido").max(255),
        telefone: z
          .string()
          .trim()
          .min(10, "Telefone inválido")
          .max(30)
          .refine((v) => (v.match(/\d/g) ?? []).length >= 10, "Telefone inválido"),
        aceite: z.literal(true, { errorMap: () => ({ message: "Aceite obrigatório" }) }),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.NEWSLETTER_TO_EMAIL;
    if (!apiKey || !to) {
      throw new Error("Serviço de e-mail não configurado.");
    }

    const escape = (s: string) =>
      s.replace(/[&<>"']/g, (c) =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!),
      );

    const now = new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" });

    const html = `<!doctype html>
<html><body style="margin:0;padding:0;background:#f6f5f2;font-family:Arial,Helvetica,sans-serif;color:#2b2b2b;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f5f2;padding:32px 12px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #e6e2d9;border-radius:6px;overflow:hidden;">
        <tr><td style="background:#3E2723;padding:24px 32px;color:#C9A96A;font-family:Georgia,'Times New Roman',serif;font-size:20px;letter-spacing:1px;">
          Glück Brasil Tours
        </td></tr>
        <tr><td style="padding:32px;">
          <h1 style="margin:0 0 8px;font-family:Georgia,'Times New Roman',serif;font-size:22px;color:#3E2723;font-weight:normal;">
            Novo cadastro na Newsletter
          </h1>
          <p style="margin:0 0 24px;font-size:14px;color:#6b6b6b;">Um novo visitante se inscreveu na landing page.</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;line-height:1.6;">
            <tr><td style="padding:8px 0;border-bottom:1px solid #eee;width:160px;color:#6b6b6b;">Nome</td><td style="padding:8px 0;border-bottom:1px solid #eee;">${escape(data.nome)}</td></tr>
            <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#6b6b6b;">E-mail</td><td style="padding:8px 0;border-bottom:1px solid #eee;"><a href="mailto:${escape(data.email)}" style="color:#3E2723;">${escape(data.email)}</a></td></tr>
            <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#6b6b6b;">Telefone</td><td style="padding:8px 0;border-bottom:1px solid #eee;">${escape(data.telefone)}</td></tr>
            <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#6b6b6b;">Aceite</td><td style="padding:8px 0;border-bottom:1px solid #eee;">Sim — aceitou receber novidades e promoções</td></tr>
            <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#6b6b6b;">Data e hora</td><td style="padding:8px 0;border-bottom:1px solid #eee;">${escape(now)}</td></tr>
            <tr><td style="padding:8px 0;color:#6b6b6b;">Origem</td><td style="padding:8px 0;">Landing Page Glück Brasil Tours</td></tr>
          </table>
        </td></tr>
        <tr><td style="background:#faf8f3;padding:16px 32px;font-size:12px;color:#8a8a8a;">
          E-mail automático enviado pelo formulário da Newsletter.
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;

    const from =
      process.env.NEWSLETTER_FROM_EMAIL ||
      "Glück Brasil Tours <onboarding@resend.dev>";

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: "Novo cadastro na Newsletter - Glück Brasil Tours",
        html,
      }),
    });

    if (!res.ok) {
      const body = await res.text();
      console.error(`Resend failed [${res.status}]: ${body}`);
      throw new Error("Falha ao enviar e-mail.");
    }

    return { ok: true as const };
  });
