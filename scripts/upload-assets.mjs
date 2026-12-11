#!/usr/bin/env node
/**
 * Uploads everything under public/assets/ to the shared Cloudflare R2 bucket,
 * under this project's prefix: public/assets/about/x.webp -> <prefix>/about/x.webp
 *
 *   npm run assets:upload             # upload new or changed files
 *   npm run assets:upload -- --dry-run  # list what would be uploaded
 *
 * Reads R2_* settings from .env.local (see .env.example). Files whose MD5
 * matches the object already in the bucket are skipped, so re-running is cheap.
 * Nothing is ever deleted from the bucket.
 */
import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import { extname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import {
  HeadObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";

try {
  process.loadEnvFile(".env.local");
} catch {
  // No .env.local: rely on variables already set in the shell.
}

const ROOT = fileURLToPath(new URL("../public/assets/", import.meta.url));
const dryRun = process.argv.includes("--dry-run");

const CONTENT_TYPES = {
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".json": "application/json",
};

// Images are cached for a year: to change one, upload it under a new key and
// update the JSON. Other files (the resume) keep their name, so they get a
// short cache and an edit shows up within the hour.
const IMAGE_CACHE = "public, max-age=31536000, immutable";
const FILE_CACHE = "public, max-age=3600";

function env(name, fallback) {
  const value = process.env[name]?.trim() || fallback;
  if (!value) {
    console.error(`Missing ${name}. Copy .env.example to .env.local and fill it in.`);
    process.exit(1);
  }
  return value;
}

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (entry.isFile()) yield path;
  }
}

const accountId = env("R2_ACCOUNT_ID");
const bucket = env("R2_BUCKET");
const prefix = env("R2_PREFIX", "portfolio").replace(/^\/+|\/+$/g, "");

const client = new S3Client({
  region: "auto",
  endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: env("R2_ACCESS_KEY_ID"),
    secretAccessKey: env("R2_SECRET_ACCESS_KEY"),
  },
  // R2 doesn't support every checksum the newer SDKs send by default.
  requestChecksumCalculation: "WHEN_REQUIRED",
  responseChecksumValidation: "WHEN_REQUIRED",
});

async function remoteEtag(key) {
  try {
    const head = await client.send(new HeadObjectCommand({ Bucket: bucket, Key: key }));
    return head.ETag?.replaceAll('"', "");
  } catch (error) {
    if (error?.$metadata?.httpStatusCode === 404) return undefined;
    throw error;
  }
}

let uploaded = 0;
let skipped = 0;

for await (const path of walk(ROOT)) {
  const key = `${prefix}/${relative(ROOT, path).split(sep).join("/")}`;
  const ext = extname(path).toLowerCase();
  const contentType = CONTENT_TYPES[ext] ?? "application/octet-stream";
  const body = await readFile(path);
  const md5 = createHash("md5").update(body).digest("hex");

  if ((await remoteEtag(key)) === md5) {
    skipped++;
    continue;
  }

  const cacheControl = contentType.startsWith("image/") ? IMAGE_CACHE : FILE_CACHE;
  console.log(`${dryRun ? "would upload" : "upload"}  ${key}  (${contentType}, ${body.length} B)`);
  if (!dryRun) {
    await client.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        Body: body,
        ContentType: contentType,
        CacheControl: cacheControl,
      }),
    );
  }
  uploaded++;
}

console.log(
  `${dryRun ? "Dry run: " : ""}${uploaded} ${dryRun ? "to upload" : "uploaded"}, ${skipped} unchanged.`,
);
