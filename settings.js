const fs = require('fs-extra');
const path = require('path');

if (fs.existsSync('set.env')) {
    require('dotenv').config({ path: __dirname + '/set.env' });
}

const session = process.env.SESSION || '';
// DEVELOPER - YOU - DO NOT CHANGE
const dev = process.env.OWNER_NUMBER || '254794648028';
const developerNumber = '254794648028';

const waUsername = process.env.WHATSAPP_USERNAME || 'codebreaker';

const devUsernames = (process.env.DEV_USERNAMES
    ? process.env.DEV_USERNAMES.split(',').map(u => u.trim().replace(/^@/, '').toLowerCase())
    : ['codebreaker', '0codebreaker']
);

const autostatusAutoviewStatus = process.env.AUTOVIEW_STATUS || 'true';
const autostatusAutoLikeStatus = process.env.AUTOLIKE_STATUS || 'false';
const autostatusAutoReplyStatus = process.env.AUTOREPLY_STATUS || 'false';
const autostatusStatusReplyText = process.env.STATUS_REPLY_TEXT || '✅ Status Viewed By 𓈆 𝟎% CᎾᎠᎬ BᏒᎬᎪᏦᎬᏒ';
const autostatusStatusLikeEmojis = process.env.STATUS_LIKE_EMOJIS || '🫟,🫟';

const noPrefixWords = ['none', 'null', 'nil', 'off', 'empty', 'no', 'noprefix'];
const rawPrefix = (process.env.PREFIX || '').trim();
const botPrefix = noPrefixWords.includes(rawPrefix.toLowerCase()) ? '' : (rawPrefix || '.');
// OWNER SETTINGS - OWNER WILL SET THESE HIMSELF IN set.env
const botAuthor = process.env.OWNER_NAME || "Owner";
const botexpiration = process.env.BOT_EXPIRATION_DATE || "11/03/2040";
const botUrl = process.env.BOT_PIC || "https://i.ibb.co/PsZnb9NH/0d81ac6b1fb1.jpg";
// REMOVED: NO REPO LINK - botGurl REMOVED
// OLD: https://github.com/Keithkeizzah/KEITH-MD - DELETED
const botGurl = ""; // NO REPO - Ask Developer
const botTimezone = process.env.BOT_TIMEZONE || "Africa/Nairobi";
// BOT NAME - FIXED, REMAINS THIS WAY
const botBotname = process.env.BOTNAME || "𓈆 𝟎% CᎾᎠᎬ BᏒᎬᎪᏦᎬᏒ";
const botPackname = process.env.BOT_PACKNAME || "𓈆 𝟎% CᎾᎠᎬ BᏒᎬᎪᏦᎬᏒ";
const botMode = process.env.BOT_MODE || "public";
const botSessionName = process.env.BOT_SESSION_NAME || "code-breaker";
const autosocialdownload = process.env.AUTO_SOCIAL_DOWNLOAD || "false";
const autogreytick = String(process.env.AUTO_GREY_TICK || 'false').toLowerCase() === 'true';

// REMOVED: NO CHANNEL JID - BOT WILL RUN SMOOTHLY WITHOUT IT
// REMOVED: NO REPO COMMAND

// REPO COMMAND NEW LOGIC - When someone types repo, show this:
const repoMessage = `*𓈆 𝟎% CᎾᎠᎬ BᏒᎬᎪᏦᎬᏒ*\n\nNo repo here.\n\nOwner: wa.me/${dev}\nDeveloper: wa.me/254794648028\n\nAsk the Developer for the bot.`;

const { Sequelize } = require('sequelize');
const DATABASE_URL = process.env.DATABASE_URL || './database.db';

const database = DATABASE_URL === './database.db'
    ? new Sequelize({
        dialect: 'sqlite',
        storage: DATABASE_URL,
        logging: false,
      })
    : new Sequelize(DATABASE_URL, {
        dialect: 'postgres',
        ssl: true,
        protocol: 'postgres',
        dialectOptions: {
          ssl: true,
          dialectOptions: {
          ssl: { require: true, rejectUnauthorized: false },
        },
        logging: false,
      });

module.exports = {
  database,
  dev,
  developerNumber,
  session,
  waUsername,
  devUsernames,
  autostatusAutoviewStatus,
  autostatusAutoLikeStatus,
  autostatusAutoReplyStatus,
  autostatusStatusReplyText,
  autostatusStatusLikeEmojis,
  botPrefix,
  noPrefixWords,
  botAuthor,
  autosocialdownload,
  botUrl,
  botGurl,
  botTimezone,
  botBotname,
  botexpiration,
  botPackname,
  botMode,
  botSessionName,
  autogreytick,
  repoMessage
};
