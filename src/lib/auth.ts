import { SignJWT, jwtVerify } from "jose";
import type { JWTPayload } from "jose";

const secret = new TextEncoder().encode(
  process.env.JWT_SECRET || "my_secret_key"
);

export async function generateToken(payload: JWTPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1h")
    .sign(secret);
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload;
  } catch {
    return null;
  }
}
