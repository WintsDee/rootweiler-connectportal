import crypto from 'node:crypto';
import argon2 from 'argon2';
import { config } from './config.js';

const argonOptions = {
  type: argon2.argon2id,
  memoryCost: config.argon2.memoryCost,
  timeCost: config.argon2.timeCost,
  parallelism: config.argon2.parallelism,
};

// 32 random bytes = 256 bits, URL-safe text (43 characters).
export const newToken = () => crypto.randomBytes(32).toString('base64url');

// Tokens and session IDs are stored only as SHA-256 hashes (a Buffer maps to BYTEA).
// A fast hash is fine here because the inputs are 256-bit random values, not passwords.
export const sha256 = (value) => crypto.createHash('sha256').update(value).digest();

// Argon2id generates a fresh random salt for every call and embeds it in the returned string.
export const hashPassword = (password) => argon2.hash(password, argonOptions);

export async function verifyPassword(hash, password) {
  try {
    return await argon2.verify(hash, password);
  } catch {
    return false;
  }
}

export const needsRehash = (hash) => argon2.needsRehash(hash, argonOptions);

// Used when the account does not exist, so "unknown email" costs the same time as "wrong password".
let dummyHash;
export async function dummyVerify(password) {
  dummyHash ??= await hashPassword(crypto.randomBytes(16).toString('hex'));
  await verifyPassword(dummyHash, password);
}
