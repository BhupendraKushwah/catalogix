const otpTemplate = (otp) => ({
  subject: "Your Catalogix Verification Code",
  html: `
    <div style="font-family: Arial, sans-serif; max-width: 480px; margin: auto;">
      <h2>Verify your email</h2>
      <p>Use the following OTP to verify your email address.</p>
      <h1 style="letter-spacing: 8px;">${otp}</h1>
      <p>This OTP expires in 5 minutes.</p>
      <p>If you didn't request this code, ignore this email.</p>
    </div>
  `,
});
export default otpTemplate;
