const userDb = require('./userinfo');

function getServer(serverId) {
	const servers = userDb.readDb ? userDb.readDb().servers : null;
	if (!servers) return null;
	return servers[serverId] || null;
}

function setServer(serverId, payload) {
	// reuse userinfo module's read/write
	const db = (userDb && userDb.readDb) ? userDb.readDb() : { users: {}, servers: {} };
	db.servers = db.servers || {};
	db.servers[serverId] = Object.assign({}, db.servers[serverId] || {}, payload || {});
	if (userDb && userDb.writeDb) userDb.writeDb(db);
	return db.servers[serverId];
}

function updateServer(serverId, patch) {
	const db = (userDb && userDb.readDb) ? userDb.readDb() : { users: {}, servers: {} };
	db.servers = db.servers || {};
	if (!db.servers[serverId]) db.servers[serverId] = {};
	if (typeof patch === 'function') {
		db.servers[serverId] = patch(db.servers[serverId]);
	} else {
		db.servers[serverId] = Object.assign({}, db.servers[serverId], patch || {});
	}
	if (userDb && userDb.writeDb) userDb.writeDb(db);
	return db.servers[serverId];
}

function deleteServer(serverId) {
	const db = (userDb && userDb.readDb) ? userDb.readDb() : { users: {}, servers: {} };
	if (db.servers) delete db.servers[serverId];
	if (userDb && userDb.writeDb) userDb.writeDb(db);
}

module.exports = {
	getServer,
	setServer,
	updateServer,
	deleteServer
};
