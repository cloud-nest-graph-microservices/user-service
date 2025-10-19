import crypto from "crypto";

export const generateRandomSecretKey = (butesNumber: number) => {
  const secret = crypto.randomBytes(butesNumber).toString("hex");
  console.log("Your SECRET:", secret);
  return secret;
};

generateRandomSecretKey(15);