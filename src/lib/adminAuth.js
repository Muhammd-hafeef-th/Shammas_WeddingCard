import crypto from 'crypto';

export const ADMIN_COOKIE_NAME = 'admin_session';

const ADMIN_EMAIL = 'shammas@gmail.com';
const PASSWORD_SALT = 'cfe5b2cdce0992db42f203ea068a746c';
const PASSWORD_HASH_HEX =
  'ae8da82e03b5821ea68d26f6abadee59911a484aabf7fd607bee33b0331f5bf6439cb79269d89339d42c40e0f62c19f08399d5dcea151f3d175cb05f54dbfc2e';

const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days
const SESSION_SECRET = crypto
  .createHash('sha256')
  .update(`${ADMIN_EMAIL}:${PASSWORD_SALT}:${PASSWORD_HASH_HEX}`)
  .digest();

export function verifyAdminCredentials(email, password) {
  if (typeof email !== 'string' || typeof password !== 'string') {
    return false;
  }

  const normalizedEmail = email.toLowerCase().trim();
  const emailBuf = Buffer.from(normalizedEmail, 'utf-8');
  const expectedEmailBuf = Buffer.from(ADMIN_EMAIL, 'utf-8');

  const emailMatches =
    emailBuf.length === expectedEmailBuf.length &&
    crypto.timingSafeEqual(emailBuf, expectedEmailBuf);

  const derived = crypto.scryptSync(password, PASSWORD_SALT, 64);
  const expectedHash = Buffer.from(PASSWORD_HASH_HEX, 'hex');
  const passwordMatches =
    derived.length === expectedHash.length &&
    crypto.timingSafeEqual(derived, expectedHash);

  return emailMatches && passwordMatches;
}

export function createSessionToken() {
  const payload = Buffer.from(
    JSON.stringify({
      email: ADMIN_EMAIL,
      exp: Date.now() + SESSION_TTL_MS,
    })
  ).toString('base64url');

  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');

  return `${payload}.${signature}`;
}

export function verifySessionToken(token) {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;

  const [payload, signature] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(signature, 'utf-8');
  const expectedBuf = Buffer.from(expectedSig, 'utf-8');
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return false;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8'));
    if (!decoded || decoded.email !== ADMIN_EMAIL) return false;
    if (typeof decoded.exp !== 'number' || decoded.exp < Date.now()) return false;
    return true;
  } catch {
    return false;
  }
}

export function isAdminRequest(request) {
  const token = request.cookies?.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
