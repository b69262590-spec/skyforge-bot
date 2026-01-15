require('dotenv').config();
const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
});

const PREFIX = '!';
const ROLE_DEV = 'Developer'; // exact name in server

client.once('ready', () => console.log(`✅ ${client.user.tag} online!`));

// Ping
client.on('messageCreate', (msg) => {
  if (msg.author.bot || !msg.content.startsWith(PREFIX)) return;
  const args = msg.content.slice(PREFIX.length).trim().split(/ +/);
  const cmd = args.shift().toLowerCase();

  if (cmd === 'ping') msg.reply({ embeds: [new EmbedBuilder().setColor('#00bfff').setDescription('Pong! Latency: `' + client.ws.ping + 'ms`')] });
});

// Kick
if (cmd === 'kick') {
  if (!msg.member.roles.cache.some(r => r.name === ROLE_DEV)) return msg.reply('❌ Dev only.');
  const user = msg.mentions.members.first();
  if (!user) return msg.reply('Usage: `!kick @user reason`');
  const reason = args.join(' ') || 'No reason';
  user.kick(reason).then(() => msg.reply(`👢 Kicked **${user.user.tag}** | ${reason}`)).catch(e => msg.reply('Error: ' + e.message));
}

// Ban
if (cmd === 'ban') {
  if (!msg.member.roles.cache.some(r => r.name === ROLE_DEV)) return msg.reply('❌ Dev only.');
  const user = msg.mentions.members.first();
  if (!user) return msg.reply('Usage: `!ban @user reason`');
  const reason = args.join(' ') || 'No reason';
  user.ban({ reason }).then(() => msg.reply(`🔨 Banned **${user.user.tag}** | ${reason}`)).catch(e => msg.reply('Error: ' + e.message));
}
});

client.login(process.env.TOKEN);