const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'db.json');

function ensureDb() {
	if (!fs.existsSync(__dirname)) fs.mkdirSync(__dirname, { recursive: true });
	if (!fs.existsSync(DB_PATH)) {
		const init = { users: {}, servers: {} };
		fs.writeFileSync(DB_PATH, JSON.stringify(init, null, 2), 'utf8');
	}
}

function readDb() {
	ensureDb();
	const raw = fs.readFileSync(DB_PATH, 'utf8');
	try {
		return JSON.parse(raw);
	} catch (err) {
		return { users: {}, servers: {} };
	}
}

function writeDb(data) {
	fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}

function getUser(userId) {
	const db = readDb();
	return db.users[userId] || null;
}

function setUser(userId, payload) {
	const db = readDb();
	db.users[userId] = Object.assign({}, db.users[userId] || {}, payload || {});
	writeDb(db);
	return db.users[userId];
}

function updateUser(userId, patch) {
	const db = readDb();
	if (!db.users[userId]) db.users[userId] = {};
	if (typeof patch === 'function') {
		db.users[userId] = patch(db.users[userId]);
	} else {
		db.users[userId] = Object.assign({}, db.users[userId], patch || {});
	}
	writeDb(db);
	return db.users[userId];
}

function deleteUser(userId) {
	const db = readDb();
	delete db.users[userId];
	writeDb(db);
}

function getAllUsers() {
	const db = readDb();
	return db.users;
}

module.exports = {
	getUser,
	setUser,
	updateUser,
	deleteUser,
	getAllUsers,
	// Extra helpers for other DB modules in the project
	readDb,
	writeDb
};
