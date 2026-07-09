import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";

// Initialize the MCP Server
const server = new Server(
  {
    name: "hello-world-server",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {}, 
    },
  }
);

// Define the hello_world tool
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "hello_world",
        description: "A tool that prints and returns Hello World.",
        inputSchema: {
          type: "object",
          properties: {}, 
        },
      },
    ],
  };
});

// Handle what happens when the tool is called
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  if (request.params.name === "hello_world") {
    console.error("LOG: The hello_world tool was triggered!"); 
    
    return {
      content: [
        {
          type: "text",
          text: "Hello World",
        },
      ],
    };
  }
  throw new Error("Tool not found");
});

// Connect using standard I/O
const transport = new StdioServerTransport();
await server.connect(transport);
console.error("Hello World MCP Server running...");