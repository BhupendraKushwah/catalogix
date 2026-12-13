const forgotPasswordTemplate = (otp) => ({
  subject: "Catalogix Password Reset Code",
  html: `
    <div style="font-family: Arial, sans-serif; max-width: 480px; margin: auto; padding: 24px; color: #3B1D4A;">
      <h2>Reset your password</h2>

      <p>We received a request to reset your Catalogix account password.</p>

      <p>Use the following OTP to verify your identity and reset your password.</p>

      <h1 style="letter-spacing: 8px; color: #FF6B57; text-align: center;">
        ${otp}
      </h1>

      <p>This OTP expires in 5 minutes.</p>

      <p>If you didn't request a password reset, you can safely ignore this email. Your password will remain unchanged.</p>

      <p style="margin-top: 32px; font-size: 12px; color: #6E5A74;">
        This is an automated email from Catalogix. Please do not reply.
      </p>
    </div>
  `,
});

export default forgotPasswordTemplate;
