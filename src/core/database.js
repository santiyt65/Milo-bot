const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '..', 'database', 'db.json');

function ensureDb() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(DB_PATH)) {
    const init = { users: {}, servers: {}, chats: {} };
    fs.writeFileSync(DB_PATH, JSON.stringify(init, null, 2), 'utf8');
  }
}

function readDb() {
  ensureDb();
  const raw = fs.readFileSync(DB_PATH, 'utf8');
  try {
    return JSON.parse(raw);
  } catch (err) {
    return { users: {}, servers: {}, chats: {} };
  }
}

function writeDb(data) {
  ensureDb();
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}

// Usuario (por ID global: discordId, telefonoWA, etc.)
function getUser(userId) {
  const db = readDb();
  return db.users[userId] || null;
}

function setUser(userId, payload) {
  const db = readDb();
  const isNew = !db.users[userId];
  db.users[userId] = Object.assign({}, db.users[userId] || {}, payload || {});
  if (isNew) {
    db.users[userId].createdAt = Date.now();
  }
  writeDb(db);
  return db.users[userId];
}

function updateUser(userId, patch) {
  const db = readDb();
  if (!db.users[userId]) db.users[userId] = {};
  db.users[userId] = Object.assign({}, db.users[userId], patch || {});
  writeDb(db);
  return db.users[userId];
}

function deleteUser(userId) {
  const db = readDb();
  delete db.users[userId];
  writeDb(db);
}

function getAllUsers() {
  return readDb().users;
}

// Chat / Grupo (para WhatsApp/Twilio)
function getChat(chatId) {
  const db = readDb();
  return db.chats[chatId] || null;
}

function setChat(chatId, payload) {
  const db = readDb();
  db.chats[chatId] = Object.assign({}, db.chats[chatId] || {}, payload || {});
  writeDb(db);
  return db.chats[chatId];
}

function updateChat(chatId, patch) {
  const db = readDb();
  if (!db.chats[chatId]) db.chats[chatId] = {};
  db.chats[chatId] = Object.assign({}, db.chats[chatId], patch || {});
  writeDb(db);
  return db.chats[chatId];
}

module.exports = {
  getUser,
  setUser,
  updateUser,
  deleteUser,
  getAllUsers,
  getChat,
  setChat,
  updateChat,
  readDb,
  writeDb
};
