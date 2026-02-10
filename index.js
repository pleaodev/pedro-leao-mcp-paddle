import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { Paddle, Environment } from "@paddle/paddle-node-sdk";

// --- DECLARAÇÃO DA VARIÁVEL (O que faltou) ---
const isProduction = process.env.PADDLE_ENV === "production";

// Inicialização do Paddle com base no ambiente definido no JSON de configuração
const paddle = new Paddle(process.env.PADDLE_API_KEY, {
  environment: isProduction ? Environment.production : Environment.sandbox,
});

// Log para debug (aparecerá nos logs do MCP)
console.error(`Iniciando MCP Paddle em modo: ${isProduction ? "PRODUÇÃO" : "SANDBOX"}`);

const server = new Server(
  { name: "paddle-manager", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

/**
 * Lista as ferramentas disponíveis
 */
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "get_subscription",
        description: "Busca detalhes de uma assinatura específica no Paddle",
        inputSchema: {
          type: "object",
          properties: {
            subscriptionId: { type: "string", description: "O ID da assinatura (ex: sub_...)" },
          },
          required: ["subscriptionId"],
        },
      },
      {
        name: "list_transactions",
        description: "Lista as transações recentes",
        inputSchema: {
          type: "object",
          properties: {
            status: { type: "string", description: "Filtro por status (billed, completed, etc)" },
          },
        },
      },
    ],
  };
});

/**
 * Lógica de execução das ferramentas
 */
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  try {
    switch (request.params.name) {
      case "get_subscription": {
        const id = request.params.arguments?.subscriptionId;
        const subscription = await paddle.subscriptions.get(id);
        return {
          content: [{ type: "text", text: JSON.stringify(subscription, null, 2) }],
        };
      }

      case "list_transactions": {
        const transactions = paddle.transactions.list();
        const results = await transactions.next();
        return {
          content: [{ type: "text", text: JSON.stringify(results, null, 2) }],
        };
      }

      default:
        throw new Error("Ferramenta não encontrada");
    }
  } catch (error) {
    return {
      isError: true,
      content: [{ type: "text", text: `Erro no Paddle: ${error.message}` }],
    };
  }
});

// Inicialização do transporte via Stdio
const transport = new StdioServerTransport();
await server.connect(transport);