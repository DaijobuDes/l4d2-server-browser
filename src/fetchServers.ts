interface Servers {
	addr: string;
	gameport: string;
	steamid: string;
	name: string;
	appid: number;
	gamedir: string;
	version: string;
	product: string;
	region: number;
	players: number;
	max_players: number;
	bots: number;
	map: string;
	secure: boolean;
	dedicated: boolean;
	os: string;
	gametype: string;
}

interface ServerResponse {
	response: {
		servers: Servers[];
	};
}

const AS32590 = [
	'103.10.124.0/24',
	'103.10.125.0/24',
	'103.28.54.0/24',
	'146.66.152.0/24',
	'146.66.155.0/24',
	'155.133.224.0/24',
	'155.133.225.0/24',
	'155.133.226.0/24',
	'155.133.227.0/24',
	'155.133.228.0/24',
	'155.133.229.0/24',
	'155.133.230.0/24',
	'155.133.231.0/24',
	'155.133.236.0/23',
	'155.133.238.0/24',
	'155.133.239.0/24',
	'155.133.240.0/23',
	'155.133.244.0/24',
	'155.133.246.0/24',
	'155.133.248.0/24',
	'155.133.249.0/24',
	'155.133.250.0/24',
	'155.133.251.0/24',
	'155.133.252.0/24',
	'155.133.254.0/24',
	'155.133.255.0/24',
	'162.254.192.0/24',
	'162.254.193.0/24',
	'162.254.194.0/24',
	'162.254.195.0/24',
	'162.254.196.0/24',
	'162.254.197.0/24',
	'162.254.198.0/24',
	'162.254.199.0/24',
	'185.25.180.0/24',
	'185.25.182.0/24',
	'185.25.183.0/24',
	'192.69.96.0/22',
	'205.196.6.0/24',
	'208.64.200.0/24',
	'208.64.201.0/24',
	'208.64.202.0/24',
	'208.64.203.0/24',
	'208.78.164.0/22',
	'45.121.184.0/24',
	'103.10.124.0/24',
	'103.10.125.0/24',
	'103.28.54.0/24',
	'146.66.152.0/24',
	'146.66.155.0/24',
	'155.133.224.0/24',
	'155.133.225.0/24',
	'155.133.226.0/24',
	'155.133.227.0/24',
	'155.133.228.0/24',
	'155.133.229.0/24',
	'155.133.230.0/24',
	'155.133.231.0/24',
	'155.133.236.0/23',
	'155.133.238.0/24',
	'155.133.239.0/24',
	'155.133.240.0/23',
	'155.133.244.0/24',
	'155.133.246.0/24',
	'155.133.248.0/24',
	'155.133.249.0/24',
	'155.133.250.0/24',
	'155.133.251.0/24',
	'155.133.252.0/24',
	'155.133.254.0/24',
	'155.133.255.0/24',
	'162.254.192.0/24',
	'162.254.193.0/24',
	'162.254.194.0/24',
	'162.254.195.0/24',
	'162.254.196.0/24',
	'162.254.197.0/24',
	'162.254.198.0/24',
	'162.254.199.0/24',
	'185.25.180.0/24',
	'185.25.182.0/24',
	'185.25.183.0/24',
	'192.69.96.0/22',
	'205.196.6.0/24',
	'208.64.200.0/24',
	'208.64.201.0/24',
	'208.64.202.0/24',
	'208.64.203.0/24',
	'208.78.164.0/22',
	'45.121.184.0/24',
	'103.10.124.0/24',
	'103.10.125.0/24',
	'103.28.54.0/24',
	'146.66.152.0/24',
	'146.66.155.0/24',
	'155.133.224.0/24',
	'155.133.225.0/24',
	'155.133.226.0/24',
	'155.133.227.0/24',
	'155.133.228.0/24',
	'155.133.229.0/24',
	'155.133.230.0/24',
	'155.133.231.0/24',
	'155.133.236.0/23',
	'155.133.238.0/24',
	'155.133.239.0/24',
	'155.133.240.0/23',
	'155.133.244.0/24',
	'155.133.246.0/24',
	'155.133.248.0/24',
	'155.133.249.0/24',
	'155.133.250.0/24',
	'155.133.251.0/24',
	'155.133.252.0/24',
	'155.133.254.0/24',
	'155.133.255.0/24',
	'162.254.192.0/24',
	'162.254.193.0/24',
	'162.254.194.0/24',
	'162.254.195.0/24',
	'162.254.196.0/24',
	'162.254.197.0/24',
	'162.254.198.0/24',
	'162.254.199.0/24',
	'185.25.180.0/24',
	'185.25.182.0/24',
	'185.25.183.0/24',
	'192.69.96.0/22',
	'205.196.6.0/24',
	'208.64.200.0/24',
	'208.64.201.0/24',
	'208.64.202.0/24',
	'208.64.203.0/24',
	'208.78.164.0/22',
	'45.121.184.0/24',
];

export async function fetchServers(env: Env) {
	const key = env.STEAM_API_KEY;
	const filter = '\\appid\\550\\name_match\\Valve+Left4Dead+2*';
	const limit = 10000;
	const url = `https://api.steampowered.com/IGameServersService/GetServerList/v1?key=${key}&filter=${filter}&limit=${limit}`;

	let body = await env.l4d2_steam_servers.get('latest');
	let data: ServerResponse;
	if (!body) {
		const response = await fetch(url);
		data = await response.json();
		await env.l4d2_steam_servers.put('latest', JSON.stringify(data), { expirationTtl: Number(env.RESPONSE_EXPIRATION_TTL) });
	} else {
		data = JSON.parse(body);
	}

	let filtered: ServerResponse = {
		response: {
			servers: [],
		},
	};
	data.response.servers.forEach((server) => {
		const address = server.addr.split(':');
		const isValveIp = ipInAnyCidr(address[0], AS32590);
		if (isValveIp) {
			filtered.response.servers.push(server);
		}
	});

	return JSON.stringify(filtered);
}

function ipToInt(ip: string) {
	const parts = ip.split('.').map(Number);
	if (parts.length !== 4 || parts.some((p) => !Number.isInteger(p) || p < 0 || p > 255)) {
		throw new Error(`Invalid IPv4 address: ${ip}`);
	}
	// >>> 0 keeps the result as an unsigned 32-bit number
	return ((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0;
}

function ipInCidr(ip: string, cidr: string) {
	const [range, bitsStr = '32'] = cidr.split('/');
	const bits = Number(bitsStr);
	if (!Number.isInteger(bits) || bits < 0 || bits > 32) {
		throw new Error(`Invalid prefix length: ${cidr}`);
	}
	// `<< 32` wraps around in JS, so handle /0 separately
	const mask = bits === 0 ? 0 : (~0 << (32 - bits)) >>> 0;
	return (ipToInt(ip) & mask) >>> 0 === (ipToInt(range) & mask) >>> 0;
}

function ipInAnyCidr(ip: string, cidrs: string[]) {
	return cidrs.some((cidr) => ipInCidr(ip, cidr));
}
