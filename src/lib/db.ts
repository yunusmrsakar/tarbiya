import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJsonFile<T>(filename: string): T[] {
  ensureDataDir();
  const filePath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(filePath)) {
    return [];
  }
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

function writeJsonFile<T>(filename: string, data: T[]) {
  ensureDataDir();
  const filePath = path.join(DATA_DIR, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

export interface Registration {
  id: string;
  studentName: string;
  parentName: string;
  email: string;
  phone: string;
  age: string;
  grade: string;
  emergencyContact: string;
  emergencyPhone: string;
  registeredAt: string;
  paymentStatus: "pending" | "active" | "cancelled";
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  sentAt: string;
}

export function getRegistrations(): Registration[] {
  return readJsonFile<Registration>("registrations.json");
}

export function addRegistration(reg: Registration) {
  const registrations = getRegistrations();
  registrations.push(reg);
  writeJsonFile("registrations.json", registrations);
}

export function updateRegistrationPayment(email: string, status: Registration["paymentStatus"]) {
  const registrations = getRegistrations();
  const updated = registrations.map((r) =>
    r.email === email ? { ...r, paymentStatus: status } : r
  );
  writeJsonFile("registrations.json", updated);
}

export function getContactMessages(): ContactMessage[] {
  return readJsonFile<ContactMessage>("contacts.json");
}

export function addContactMessage(msg: ContactMessage) {
  const messages = getContactMessages();
  messages.push(msg);
  writeJsonFile("contacts.json", messages);
}
