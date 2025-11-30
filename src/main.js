const fs = require('fs');
const path = require('path');

function loadConfig() {
	const cfgPath = path.join(__dirname, '..', 'config', 'config.json');
	try {
		if (fs.existsSync(cfgPath)) {
			const raw = fs.readFileSync(cfgPath, 'utf8');
			return JSON.parse(raw);
		}
	} catch (err) {
		console.warn('Could not read config file:', err.message);
	}
	// Fallback to environment variables
	return {
		token: process.env.BOT_TOKEN || null
	};
}

async function start() {
	const config = loadConfig();
	const token = config.token;

	if (!token) {
		console.error('No bot token found. Set `config/config.json` or the BOT_TOKEN env var.');
		return;
	}

	let Discord;
	try {
		Discord = require('discord.js');
	} catch (err) {
		console.error('discord.js is not installed. Install it with `npm install discord.js` to run the bot.');
		return;
	}

	const { Client, GatewayIntentBits, Partials } = Discord;

	const client = new Client({
		intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent],
		partials: [Partials.Channel]
	});

	// Lazy require loader so that file scanning happens after client creation
	try {
		const loader = require(path.join(__dirname, 'loader'));
		if (typeof loader.load === 'function') {
			await loader.load(client);
		}
	} catch (err) {
		console.warn('Loader could not be initialized:', err.message);
	}

	client.once('ready', () => {
		console.log(`Logged in as ${client.user.tag}`);
	});

	client.on('error', console.error);

	client.login(token).catch(err => console.error('Failed to login:', err));
}

start();
