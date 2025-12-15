// squad-server/plugins/discord-player-join-leave.js
// Discord notifications for player connections and disconnections.

import DiscordBasePlugin from './discord-base-plugin.js';

export default class DiscordPlayerJoinLeave extends DiscordBasePlugin {
  static get description() {
    return 'Sends Discord notifications when players connect or disconnect from the server.';
  }

  static get defaultEnabled() {
    return true;
  }

  static get optionsSpecification() {
    return {
      ...DiscordBasePlugin.optionsSpecification,
      channelID: {
        required: true,
        description: 'The ID of the Discord channel to send join/leave notifications to.',
        default: '',
        example: '667741905228136459'
      },
      color: {
        required: false,
        description: 'The color of the embeds.',
        default: 16761867
      },
      showPlayerCount: {
        required: false,
        description: 'Whether to show current player count in the notification.',
        default: true
      }
    };
  }

  constructor(server, options, connectors) {
    super(server, options, connectors);

    this.onPlayerConnected = this.onPlayerConnected.bind(this);
    this.onPlayerDisconnected = this.onPlayerDisconnected.bind(this);
  }

  async mount() {
    this.server.on('PLAYER_CONNECTED', this.onPlayerConnected);
    this.server.on('PLAYER_DISCONNECTED', this.onPlayerDisconnected);
    this.verbose(1, 'DiscordPlayerJoinLeave mounted.');
  }

  async unmount() {
    this.server.removeEventListener('PLAYER_CONNECTED', this.onPlayerConnected);
    this.server.removeEventListener('PLAYER_DISCONNECTED', this.onPlayerDisconnected);
    this.verbose(1, 'DiscordPlayerJoinLeave unmounted.');
  }

  getPlayerCount() {
    if (!this.server.players) return 0;
    if (Array.isArray(this.server.players)) return this.server.players.length;
    if (typeof this.server.players.size === 'number') return this.server.players.size;
    return 0;
  }

  async onPlayerConnected(info) {
    try {
      const player = info.player;
      if (!player) return;

      const playerCount = this.getPlayerCount();
      const fields = [
        {
          name: 'Player Name',
          value: player.name || 'Unknown',
          inline: true
        },
        {
          name: 'SteamID',
          value: player.steamID
            ? `[${player.steamID}](https://steamcommunity.com/profiles/${player.steamID})`
            : 'N/A',
          inline: true
        },
        {
          name: 'EOSID',
          value: player.eosID || 'N/A',
          inline: true
        }
      ];

      if (info.ip) {
        fields.push({
          name: 'IP Address',
          value: info.ip,
          inline: true
        });
      }

      if (this.options.showPlayerCount) {
        fields.push({
          name: 'Current Players',
          value: `${playerCount}/${this.server.maxPlayers || '?'}`,
          inline: true
        });
      }

      await this.sendDiscordMessage({
        embed: {
          title: `✅ Player Connected: ${player.name}`,
          color: 3066993, // Green color for connect
          fields: fields,
          timestamp: info.time ? info.time.toISOString() : new Date().toISOString()
        }
      });

      this.verbose(1, `Player connected: ${player.name} (${player.steamID || player.eosID})`);
    } catch (err) {
      this.verbose(1, `Error in onPlayerConnected: ${err.message}`);
      this.verbose(2, err.stack);
    }
  }

  async onPlayerDisconnected(info) {
    try {
      const player = info.player;
      if (!player) return;

      const playerCount = this.getPlayerCount();
      const fields = [
        {
          name: 'Player Name',
          value: player.name || 'Unknown',
          inline: true
        },
        {
          name: 'SteamID',
          value: player.steamID
            ? `[${player.steamID}](https://steamcommunity.com/profiles/${player.steamID})`
            : 'N/A',
          inline: true
        },
        {
          name: 'EOSID',
          value: player.eosID || 'N/A',
          inline: true
        }
      ];

      if (this.options.showPlayerCount) {
        fields.push({
          name: 'Current Players',
          value: `${playerCount}/${this.server.maxPlayers || '?'}`,
          inline: true
        });
      }

      await this.sendDiscordMessage({
        embed: {
          title: `❌ Player Disconnected: ${player.name}`,
          color: 15158332, // Red color for disconnect
          fields: fields,
          timestamp: info.time ? info.time.toISOString() : new Date().toISOString()
        }
      });

      this.verbose(1, `Player disconnected: ${player.name} (${player.steamID || player.eosID})`);
    } catch (err) {
      this.verbose(1, `Error in onPlayerDisconnected: ${err.message}`);
      this.verbose(2, err.stack);
    }
  }
}