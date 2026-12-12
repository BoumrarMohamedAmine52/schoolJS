import nodemailer from 'nodemailer';

class Email {
  constructor(user, url) {
    this.to = user.email;
    this.firstName = user.fullName.split(' ')[0];
    this.url = url;
    this.from = process.env.EMAIL_FROM;
  }

  transport() {
    return nodemailer.createTransport({
      host: process.env.STMP_HOST,
      port: process.env.SMTP_PORT,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  async send(subject, text) {
    const info = await this.transport.sendMail({
      from: this.from,
      to: this.to,
      subject,
      text,
    });

    if (!process.env.EMAIL_HOST) console.log('email not sent', info.message);
    return info;
  }

  sendResetPasswordEmail() {
    return this.send(
      'Your password reset token (valid for 10 minutes)',
      `Hi ${this.firstName}, forgot your password? Send a PATCH request with your new password to: ${this.url}\nIf yo
    » u did not forget it, ignore this email.`,
    );
  }

  sendWelcome() {
    return this.send(
      'Welcome to SchoolJS',
      `Hi ${this.firstName}, welcome! Complete your profile: ${this.url}`,
    );
  }
}

export default Email;
