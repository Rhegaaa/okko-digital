// A preview never inherits access to production, even with shared variables.
export const live = process.env.VERCEL_ENV === 'production' && process.env.VERCEL === '1';
const local = !process.env.VERCEL && !process.env.VERCEL_ENV ? process.env.OKKO_TEST_DATABASE_URL : undefined;
export const testDatabase =
  local && /^postgres(?:ql)?:\/\/[^/]*@127\.0\.0\.1:\d+\/\w+$/.test(local) ? local : undefined;
export const isolated = !live && !testDatabase;
