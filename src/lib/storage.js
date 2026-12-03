import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';

const DATA_DIR = path.join(process.cwd(), '.data');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readLocalJson(filename) {
  ensureDataDir();
  const filePath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(filePath)) return [];
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalJson(filename, items) {
  ensureDataDir();
  const filePath = path.join(DATA_DIR, filename);
  fs.writeFileSync(filePath, JSON.stringify(items, null, 2), 'utf-8');
}

// Optional MongoDB connection when MONGODB_URI is configured
let cached = global.mongoose;
if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectMongoIfConfigured() {
  const uri = process.env.MONGODB_URI;
  if (!uri || uri.includes('<db_password>') || uri.includes('<password>')) {
    return false;
  }

  if (cached.conn) return true;
  if (!cached.promise) {
    cached.promise = mongoose.connect(uri, { bufferCommands: false });
  }
  try {
    cached.conn = await cached.promise;
    return true;
  } catch (err) {
    cached.promise = null;
    throw err;
  }
}

const rsvpSchema = new mongoose.Schema(
  {
    guestName: { type: String, required: true, trim: true },
    attendance: { type: String, enum: ['yes', 'no'], required: true },
    guestCount: { type: Number, default: 1 },
  },
  { timestamps: true }
);

const wishSchema = new mongoose.Schema(
  {
    guestName: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    isApproved: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const RSVPModel = mongoose.models.RSVP || mongoose.model('RSVP', rsvpSchema);
const WishModel = mongoose.models.GuestWish || mongoose.model('GuestWish', wishSchema);

export async function getRsvps() {
  if (await connectMongoIfConfigured()) {
    return RSVPModel.find().sort({ createdAt: -1 }).lean();
  }
  const items = readLocalJson('rsvps.json');
  return items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function createRsvp({ guestName, attendance, guestCount }) {
  if (await connectMongoIfConfigured()) {
    return RSVPModel.create({ guestName, attendance, guestCount });
  }
  const items = readLocalJson('rsvps.json');
  const item = {
    _id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    guestName,
    attendance,
    guestCount,
    createdAt: new Date().toISOString(),
  };
  items.unshift(item);
  writeLocalJson('rsvps.json', items);
  return item;
}

export async function deleteRsvp(id) {
  if (await connectMongoIfConfigured()) {
    return RSVPModel.findByIdAndDelete(id);
  }
  const items = readLocalJson('rsvps.json');
  const idx = items.findIndex((x) => x._id === id);
  if (idx === -1) return null;
  const [removed] = items.splice(idx, 1);
  writeLocalJson('rsvps.json', items);
  return removed;
}

export async function getWishes() {
  if (await connectMongoIfConfigured()) {
    return WishModel.find({ isApproved: true }).sort({ createdAt: -1 }).lean();
  }
  const items = readLocalJson('wishes.json');
  return items
    .filter((w) => w.isApproved !== false)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function createWish({ guestName, message }) {
  if (await connectMongoIfConfigured()) {
    return WishModel.create({ guestName, message, isApproved: true });
  }
  const items = readLocalJson('wishes.json');
  const item = {
    _id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    guestName,
    message,
    isApproved: true,
    createdAt: new Date().toISOString(),
  };
  items.unshift(item);
  writeLocalJson('wishes.json', items);
  return item;
}

export async function deleteWish(id) {
  if (await connectMongoIfConfigured()) {
    return WishModel.findByIdAndDelete(id);
  }
  const items = readLocalJson('wishes.json');
  const idx = items.findIndex((x) => x._id === id);
  if (idx === -1) return null;
  const [removed] = items.splice(idx, 1);
  writeLocalJson('wishes.json', items);
  return removed;
}
