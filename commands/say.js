const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('say')
    .setDescription('Bot mengirim pesan')
    .addStringOption(option =>
      option.setName('text')
        .setDescription('Pesan yang mau dikirim bot')
        .setRequired(true)
    ),

  async execute(interaction) {
    const text = interaction.options.getString('text');
    await interaction.channel.send(text);
    await interaction.reply({ content: '✅ Pesan terkirim.', ephemeral: true });
  }
};
