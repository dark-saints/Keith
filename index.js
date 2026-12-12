'use strict';
// 𓈆 𝟎% CᎾᎠᎬ BᏒᎬᎪᏦᎬᏒ - CLEAN INDEX
// Developer: 254794648028
// REMOVED: NO fetchKeithUrl, NO eval, NO verifyJid, NO Channel JID, NO Repo

const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys');
const pino = require('pino');
const fs = require('fs');
const path = require('path');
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
      console.log(`✅ ${settings.botBotname} ONLINE - Developer: 254794648028`);
      console.log(`✅ No JID Check - Bot Runs Smoothly`);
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

    // REPO COMMAND - REMOVED, REPLACED WITH DEVELOPER CONTACT
    if (command === 'repo' || command === 'script' || command === 'sc') {
      await sock.sendMessage(from, { text: settings.repoMessage });
      return;
    }

    // MENU COMMAND EXAMPLE
    if (command === 'menu' || command === 'help') {
      await sock.sendMessage(from, { 
        text: `*${settings.botBotname}*\n\nOwner: ${settings.botAuthor}\nDeveloper: wa.me/254794648028\nPrefix: ${prefix}\nMode: ${settings.botMode}\n\nType ${prefix}menu for commands`,
        image: { url: settings.botUrl },
        caption: settings.botBotname
      });
      return;
    }

    // Load other commands from commands folder if exists
    // Your other command files go in ./commands/
  });
}

startBot();
