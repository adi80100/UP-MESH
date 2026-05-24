import crypto from "crypto";

/**
 * Encrypt payload using Hybrid Crypto:
 * AES-256-GCM + RSA-OAEP (SHA-256)
 */
export const encryptPayload = (data, publicKey) => {
  // 1. Generate AES key (32 bytes = 256-bit)
  const aesKey = crypto.randomBytes(32);

  // 2. Generate IV (12 bytes for GCM)
  const iv = crypto.randomBytes(12);

  // 3. Encrypt payload using AES-GCM
  const cipher = crypto.createCipheriv("aes-256-gcm", aesKey, iv);

  let encrypted = cipher.update(JSON.stringify(data), "utf8");
  encrypted = Buffer.concat([encrypted, cipher.final()]);

  // 4. Get authentication tag
  const authTag = cipher.getAuthTag();

  // 5. Encrypt AES key using RSA-OAEP (SHA-256)
  const encryptedKey = crypto.publicEncrypt(
    {
      key: publicKey,
      padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
      oaepHash: "sha256"
    },
    aesKey
  );

  /**
   * FINAL FORMAT (VERY IMPORTANT)
   * [encryptedKey (256 bytes)][iv (12 bytes)][ciphertext][authTag (16 bytes)]
   */
  const finalBuffer = Buffer.concat([
    encryptedKey,
    iv,
    encrypted,
    authTag
  ]);

  return finalBuffer.toString("base64");
};

/**
 * Decrypt payload using Hybrid Crypto
 */
export const decryptPayload = (ciphertextBase64, privateKey) => {
  const buffer = Buffer.from(ciphertextBase64, "base64");

  // 1. Extract components based on fixed sizes
  const encryptedKey = buffer.subarray(0, 256);      // RSA key (2048-bit = 256 bytes)
  const iv = buffer.subarray(256, 268);              // 12 bytes
  const authTag = buffer.subarray(buffer.length - 16); // last 16 bytes
  const encrypted = buffer.subarray(268, buffer.length - 16);

  // 2. Decrypt AES key
  const aesKey = crypto.privateDecrypt(
    {
      key: privateKey,
      padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
      oaepHash: "sha256"
    },
    encryptedKey
  );

  // 3. Decrypt payload
  const decipher = crypto.createDecipheriv("aes-256-gcm", aesKey, iv);
  decipher.setAuthTag(authTag);

  let decrypted = decipher.update(encrypted);
  decrypted = Buffer.concat([decrypted, decipher.final()]);

  return JSON.parse(decrypted.toString());
};

/**
 * SHA-256 Hash (for idempotency)
 */
export const hashCiphertext = (ciphertext) => {
  return crypto
    .createHash("sha256")
    .update(ciphertext)
    .digest("hex");
};