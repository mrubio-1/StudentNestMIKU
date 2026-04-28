import { readFile } from "node:fs/promises";
import { cert, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const [, , email, serviceAccountPath] = process.argv;

if (!email || !serviceAccountPath) {
  console.error(
    "Usage: node scripts/verify-firebase-user.mjs student@lsu.edu /path/to/serviceAccount.json",
  );
  process.exit(1);
}

const serviceAccount = JSON.parse(await readFile(serviceAccountPath, "utf8"));

initializeApp({
  credential: cert(serviceAccount),
});

const user = await getAuth().getUserByEmail(email.toLowerCase());
await getAuth().updateUser(user.uid, {
  emailVerified: true,
});

console.log(`Verified ${user.email}`);
