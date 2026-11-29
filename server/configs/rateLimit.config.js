export const RATE_LIMITS = {
  global: {
    windowMs: 15 * 60 * 1000,
    limit: Number(process.env.RL_GLOBAL || 300),
  },
  auth: { windowMs: 15 * 60 * 1000, limit: Number(process.env.RL_AUTH || 10) },
  public: { windowMs: 60 * 1000, limit: Number(process.env.RL_PUBLIC || 300) },
};
