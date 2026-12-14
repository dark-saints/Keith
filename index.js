'use strict';
// 𓈆 𝟎% CᎾᎠᎬ BᏒᎬᎪᏦᎬᏒ - CLEAN INDEX v4.0.0
// Developer: 254794648028
// Hacker Edition | No fetch | No eval | No JID | No Repo

const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys');
const pino = require('pino');
const settings = require('./settings');

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState('./session');
  
  const sock = makeWASocket({
    logger: pino({ level: 'silent' }),
    auth: state,
    printQRInTerminal: true,
    browser: [settings.botBotname, 'Chrome', '1.0.0']
  });

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('connection.update', (update) => {
    const { connection, lastDisconnect } = update;
    if (connection === 'close') {
      const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
      console.log('Connection closed, reconnecting:', shouldReconnect);
      if (shouldReconnect) startBot();
    } else if (connection === 'open') {
      console.log(`✅ ${settings.botBotname} ONLINE`);
      console.log(`✅ Dev: 254794648028 | No JID Check`);
    }
  });

  sock.ev.on('messages.upsert', async ({ messages }) => {
    const m = messages[0];
    if (!m.message || m.key.fromMe) return;
    
    const text = m.message.conversation || m.message.extendedTextMessage?.text || '';
    const prefix = settings.botPrefix;
    if (!text.startsWith(prefix)) return;
    
    const command = text.slice(prefix.length).trim().split(' ')[0].toLowerCase();
    const from = m.key.remoteJid;

    // REPO - REPLACED
    if (command === 'repo' || command === 'script' || command === 'sc') {
      await sock.sendMessage(from, { text: settings.repoMessage });
      return;
    }

    // MENU - HACKER STYLE
    if (command === 'menu' || command === 'help') {
      const menuText = `┌─── 𓈆 𝟎% CᎾᎠᎬ BᏒᎬᎪᏦᎬᏒ ───┐
│ > SYSTEM ONLINE_
│ > Dev: 254794648028
│ > Owner: ${settings.botAuthor}
│ > Prefix: ${prefix}
│ > Mode: ${settings.botMode}
└──────────────────┘

> Type ${prefix}menu for commands
> No Repo. No JID. No Limits.`;
      await sock.sendMessage(from, { 
        image: { url: settings.botUrl },
        caption: menuText
      });
      return;
    }
  });
}

startBot();
