const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Cek status bot'),

  async execute(interaction) {
    await interaction.reply('🏓 Pong! Bot aktif & online 24 jam.');
  }
};
