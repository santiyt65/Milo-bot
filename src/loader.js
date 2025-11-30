const fs = require('fs');
const path = require('path');

function safeReaddir(dir) {
	try {
		return fs.readdirSync(dir, { withFileTypes: true });
	} catch (err) {
		return [];
	}
}

function loadCommands(client) {
	const commandsDir = path.join(__dirname, 'commands');
	client.commands = client.commands || new Map();

	const categories = safeReaddir(commandsDir).filter(d => d.isDirectory()).map(d => d.name);
	// also allow commands directly inside commandsDir
	const filesAtRoot = safeReaddir(commandsDir).filter(d => d.isFile()).map(d => d.name);

	categories.forEach(category => {
		const catPath = path.join(commandsDir, category);
		safeReaddir(catPath).forEach(f => {
			if (!f.isFile()) return;
			if (!f.name.endsWith('.js')) return;
			try {
				const cmd = require(path.join(catPath, f.name));
				if (cmd && cmd.name) client.commands.set(cmd.name, cmd);
			} catch (err) {
				console.warn('Failed to load command', f.name, err.message);
			}
		});
	});

	filesAtRoot.forEach(f => {
		if (!f.endsWith('.js')) return;
		try {
			const cmd = require(path.join(commandsDir, f));
			if (cmd && cmd.name) client.commands.set(cmd.name, cmd);
		} catch (err) {
			console.warn('Failed to load command', f, err.message);
		}
	});
}

function loadEvents(client) {
	const eventsDir = path.join(__dirname, 'events');
	safeReaddir(eventsDir).forEach(entry => {
		if (!entry.isFile()) return;
		if (!entry.name.endsWith('.js')) return;
		try {
			const evt = require(path.join(eventsDir, entry.name));
			const name = evt.name || entry.name.replace(/\.js$/, '');
			const handler = evt.execute || evt.run || evt;
			if (typeof handler === 'function') {
				client.on(name, (...args) => handler(client, ...args));
			}
		} catch (err) {
			console.warn('Failed to load event', entry.name, err.message);
		}
	});
}

async function load(client) {
	if (!client) throw new Error('Client is required for loader.load');
	loadCommands(client);
	loadEvents(client);
	return client;
}

module.exports = { load };
