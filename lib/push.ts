import webpush from "web-push";
import fs from "fs";
import path from "path";

interface VapidKeys {
  publicKey: string;
  privateKey: string;
}

const KEYS_FILE = path.join(process.cwd(), "lib", "vapid.json");

// Cache for VAPID keys to avoid redundant filesystem reads
let cachedKeys: VapidKeys | null = null;

export function getVapidKeys(): VapidKeys {
  if (cachedKeys) return cachedKeys;

  // 1. Try environment variables
  if (process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY) {
    cachedKeys = {
      publicKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
      privateKey: process.env.VAPID_PRIVATE_KEY
    };
    return cachedKeys;
  }

  // 2. Try loading from vapid.json
  try {
    if (fs.existsSync(KEYS_FILE)) {
      const content = fs.readFileSync(KEYS_FILE, "utf-8");
      cachedKeys = JSON.parse(content);
      if (cachedKeys?.publicKey && cachedKeys?.privateKey) {
        return cachedKeys;
      }
    }
  } catch (err) {
    console.error("Failed to read VAPID keys file:", err);
  }

  // 3. Generate new keys and save them
  console.log("Generating new VAPID keys...");
  const keys = webpush.generateVAPIDKeys();
  cachedKeys = {
    publicKey: keys.publicKey,
    privateKey: keys.privateKey
  };

  try {
    const dir = path.dirname(KEYS_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(KEYS_FILE, JSON.stringify(cachedKeys, null, 2), "utf-8");
    console.log("Saved new VAPID keys to", KEYS_FILE);
  } catch (err) {
    console.error("Failed to write VAPID keys file:", err);
  }

  return cachedKeys;
}

// In-memory registry of active scheduled timeout objects, keyed by timerId or registration ID
const activeSchedules = new Map<string, NodeJS.Timeout>();

export function scheduleNotification(
  timerId: string,
  subscription: any,
  title: string,
  body: string,
  delayMs: number
) {
  // Cancel existing schedule for this timerId if any
  cancelNotification(timerId);

  const keys = getVapidKeys();
  webpush.setVapidDetails(
    "mailto:user@tempo.io",
    keys.publicKey,
    keys.privateKey
  );

  console.log(`Scheduling push notification in ${delayMs}ms for timer: ${timerId}`);

  const timeout = setTimeout(async () => {
    try {
      console.log(`Sending scheduled push notification for timer: ${timerId}`);
      await webpush.sendNotification(
        subscription,
        JSON.stringify({ title, body })
      );
    } catch (err: any) {
      console.error("Failed to send scheduled push notification:", err);
      // Clean up dead subscriptions if the service worker is gone
      if (err.statusCode === 410 || err.statusCode === 404) {
        console.log("Subscription is expired or invalid.");
      }
    } finally {
      activeSchedules.delete(timerId);
    }
  }, delayMs);

  activeSchedules.set(timerId, timeout);
}

export function cancelNotification(timerId: string) {
  if (activeSchedules.has(timerId)) {
    console.log(`Canceling scheduled push notification for timer: ${timerId}`);
    clearTimeout(activeSchedules.get(timerId)!);
    activeSchedules.delete(timerId);
    return true;
  }
  return false;
}
