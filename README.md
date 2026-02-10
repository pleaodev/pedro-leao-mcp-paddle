# Paddle MCP Server

This project implements a Model Context Protocol (MCP) server to interact with the Paddle payment platform. It allows executing operations such as retrieving subscription details and listing transactions directly through MCP-compatible clients (such as Trae or Claude Desktop).

**Author:** Pedro Leão (Senior Fullstack Developer)  
- **GitHub:** [@pleaodev](https://github.com/pleaodev)  
- **Portfolio:** [https://www.pedro-sperandio.com.br/](https://www.pedro-sperandio.com.br/)  
- **Email:** pleao.dev@gmail.com

## Prerequisites

- [Node.js](https://nodejs.org/) installed.

## Installation

1. Clone or download this repository.
2. Open a terminal in the project folder.
3. Install dependencies by running:

```bash
npm install
```

## MCP Configuration

To use this server in your MCP client, add the following configuration to your MCP servers configuration file (e.g., `claude_desktop_config.json` or Trae settings).

You **MUST** provide your Paddle credentials via environment variables in the `env` block.

> **Note:** Make sure to adjust the path in the `args` argument to the absolute path where the `index.js` file of this project is located on your system.

```json
{
  "mcpServers": {
    "paddle": {
      "command": "node",
      "args": [
        "C:\\ABSOLUTE\\PATH\\TO\\pedro-leao-mcp-paddle\\index.js"
      ],
      "env": {
        "PADDLE_API_KEY": "your_api_key_here",
        "PADDLE_ENV": "sandbox" // or "production"
      }
    }
  }
}
```

### Environment Variables

The server uses the following environment variables for connection:

| Variable | Description | Default Value (if not set) |
| :--- | :--- | :--- |
| `PADDLE_API_KEY` | Paddle API Key | *(required)* |
| `PADDLE_ENV` | Execution environment (`sandbox` or `production`) | `sandbox` |

## Features

### Available Tools

- **get_subscription**: Fetches details of a specific subscription in Paddle.
  - **Parameters:** `subscriptionId` (string) - The subscription ID (e.g., `sub_...`).

- **list_transactions**: Lists recent transactions.
  - **Parameters:** `status` (string, optional) - Filter by status (e.g., `billed`, `completed`).

## Troubleshooting

- **Authentication Error:** Check if the `PADDLE_API_KEY` is correct and corresponds to the configured environment (`sandbox` or `production`).
- **File Path:** Ensure you are using absolute paths in the `args` array and use double backslashes (`\\`) if you are on Windows.
