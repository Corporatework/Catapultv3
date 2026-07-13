import crypto from "crypto";

export function createSignatureValue(encryptedData: string, accessKey: string) {
    return crypto
        .createHmac("sha256", accessKey)
        .update(encryptedData)
        .digest("hex");
}
export function encrypt(plainText: string, secretKeyString: string) {
    const keyBuffer = Buffer.from(secretKeyString, "utf8");

    if (keyBuffer.length !== 32) {
        throw new Error(
            `Key must be exactly 32 bytes (256-bit). Current length: ${keyBuffer.length}`
        );
    }

    const cipher = crypto.createCipheriv("aes-256-ecb", keyBuffer, null);
    cipher.setAutoPadding(true);

    let encrypted = cipher.update(plainText, "utf8", "base64");
    encrypted += cipher.final("base64");

    return encrypted;
}

export function decrypt(ciphertextBase64: string, secretKeyString: string) {
    const keyBuffer = Buffer.from(secretKeyString, "utf8");

    if (keyBuffer.length !== 32) {
        throw new Error(
            `Key must be exactly 32 bytes (256-bit). Current length: ${keyBuffer.length}`
        );
    }

    const decipher = crypto.createDecipheriv("aes-256-ecb", keyBuffer, null);
    decipher.setAutoPadding(true);

    let decrypted = decipher.update(ciphertextBase64, "base64", "utf8");
    decrypted += decipher.final("utf8");

    return decrypted;
}

export function generateRandomString(length: number) {
    const characters =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let randomString = "";

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        randomString += characters.charAt(randomIndex);
    }

    return randomString;
}
