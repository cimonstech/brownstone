declare module "nodemailer" {
  interface TransportOptions {
    service?: string;
    auth?: { user: string; pass: string };
  }
  interface SendMailOptions {
    from?: string;
    to: string | string[];
    subject: string;
    html?: string;
    text?: string;
  }
  interface Transporter {
    sendMail(options: SendMailOptions): Promise<unknown>;
  }
  function createTransport(options: TransportOptions): Transporter;
  const nodemailer: { createTransport: typeof createTransport };
  export = nodemailer;
}
