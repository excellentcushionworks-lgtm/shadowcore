const { Client, GatewayIntentBits, Events } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.once(Events.ClientReady, (bot) => {
    console.log(`${bot.user.tag} is online!`);
});

client.on(Events.MessageCreate, async (message) => {
    if (message.author.bot || !message.guild) return;

    if (message.content === '!ping') {
        await message.reply('🏓 Pong! ShadowCore is online.');
    }
});

client.login(process.env.DISCORD_TOKEN);
