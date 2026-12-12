let commands = [];

const tabCmds = [];

const evt = {
    events: {},
    on(event, callback) {
        if (!this.events[event]) {
            this.events[event] = [];
        }
        this.events[event].push(callback);
    },
    emit(event, data) {
        if (this.events[event]) {
            this.events[event].forEach((callback) => callback(data));
        }
    },
};

const randomEmojis = [
    "😊", "😎", "🔥", "⭐", "💫", "✨", "🌟", "💥", "🚀", "🎯",
    "💯", "❤️", "💕", "💖", "💝", "🎉", "🎊", "🏆", "👑", "💎",
    "📌", "📍", "🛎️", "🔔", "🎵", "🎶", "📢", "🔊", "👀", "👁️",
    "🧠", "💡", "🔋", "🔌", "💻", "📱", "⌚", "📷", "🎥", "📹",
    "☀️", "🌙", "⭐", "🌟", "🌈", "☁️", "⚡", "🔥", "💧", "🌊",
    "🎮", "👾", "🕹️", "🎲", "♠️", "♥️", "♦️", "♣️", "🃏", "🀄",
    "🏀", "⚽", "🎾", "🏐", "🎱", "⚾", "🏈", "🎯", "🏹", "⛳",
    "🚗", "🚓", "🚕", "🚙", "🚌", "🚎", "🏎️", "🚀", "✈️", "🛩️",
    "🍎", "🍌", "🍇", "🍓", "🍈", "🍒", "🍑", "🍍", "🥭", "🍉",
    "🍕", "🍔", "🍟", "🌭", "🍿", "🧁", "🎂", "🍰", "🍦", "🍩"
];

function getRandomEmoji() {
    return randomEmojis[Math.floor(Math.random() * randomEmojis.length)];
}

// 𓈆 𝟎% CᎾᎠᎬ BᏒᎬᎪᏦᎬᏒ - Command Handler
// OLD NAME: keith() - REMOVED
// NEW NAME: codebreaker()
function codebreaker(obj, functions) {
    let infoComs = obj;

    if (!obj.category) infoComs.category = "General";

    if (!obj.react) infoComs.react = getRandomEmoji();

    if (!obj.dontAddCommandList) infoComs.dontAddCommandList = false;

    infoComs.function = functions;

    const stack = new Error().stack;

    const filePath = stack.split('\n')[2].match(/\((.*):\d+:\d+\)/)[1];

    infoComs.filename = filePath;

    commands.push(infoComs);
    return infoComs;
}

// Keep old name as alias so old commands don't break, but they now use codebreaker
const keith = codebreaker;

module.exports = { codebreaker, keith, commands, evt, getRandomEmoji };

evt.commands = commands;
