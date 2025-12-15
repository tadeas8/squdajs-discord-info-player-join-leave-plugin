# Discord Player Join/Leave Plugin

A SquadJS plugin that sends Discord notifications whenever a player connects to or disconnects from your Squad server. Provides real-time player activity monitoring with detailed information in Discord embeds.

## Description

The Discord Player Join/Leave plugin automatically monitors player connections and disconnections, sending formatted notifications to a Discord channel. Each notification includes player details, SteamID links, EOSID, IP address (if available), and current server population.

## Features

- **Real-Time Notifications**: Instant Discord alerts for player connections and disconnections
- **Rich Embeds**: Beautiful Discord embeds with color-coded notifications (green for join, red for leave)
- **Player Information**: Includes player name, SteamID (with clickable profile link), and EOSID
- **IP Address Tracking**: Displays player IP address when available
- **Server Population**: Optional display of current player count and server capacity
- **Timestamp**: Each notification includes a timestamp for tracking

## Installation

1. Copy `discord-player-join-leave.js` to your SquadJS `plugins` directory
2. Ensure you have a Discord connector configured in your SquadJS setup
3. Add the plugin to your server configuration

## Configuration

Add the plugin to your server configuration file:

```json
{
  "plugins": [
    {
      "plugin": "discord-player-join-leave",
      "enabled": true,
      "discordClient": "discord",
      "channelID": "667741905228136459",
      "color": 16761867,
      "showPlayerCount": true
    }
  ]
}
```

### Configuration Options

| Option | Required | Default | Description |
|--------|----------|---------|-------------|
| `discordClient` | Yes | `"discord"` | The name of your Discord connector |
| `channelID` | Yes | - | Discord channel ID where notifications will be sent |
| `color` | No | `16761867` | Embed color (note: join/leave use their own colors) |
| `showPlayerCount` | No | `true` | Whether to display current player count in notifications |

## Usage

Once configured, the plugin automatically sends notifications to Discord:

### Player Connected Notification
- **Title**: `✅ Player Connected: [Player Name]`
- **Color**: Green (3066993)
- **Information**: Player name, SteamID, EOSID, IP address (if available), current player count

### Player Disconnected Notification
- **Title**: `❌ Player Disconnected: [Player Name]`
- **Color**: Red (15158332)
- **Information**: Player name, SteamID, EOSID, current player count

## Requirements

- SquadJS server instance
- Discord connector configured and connected
- Discord bot with permissions to send messages in the target channel

## Notes

- SteamID links are automatically generated and clickable in Discord
- IP addresses are only shown if available in the connection event
- Player count is calculated dynamically and may vary slightly
- The plugin uses different colors for join (green) and leave (red) events, regardless of the `color` option
- Notifications include timestamps for each event

## Default Status

This plugin is **enabled by default**. You can disable it by setting `"enabled": false` in your configuration.
