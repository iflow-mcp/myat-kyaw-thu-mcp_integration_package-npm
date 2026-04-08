import { defineMCP } from './src/index.js';

export default defineMCP({
  name: "Test MCP App",
  version: "1.0.0",
  description: "Test MCP server for iflow",
  tools: [
    ["hello", async ({ name = "World" }) => `Hello ${name}!`],
    {
      name: "echo",
      description: "Echo back the input",
      schema: {
        type: "object",
        properties: {
          message: { type: "string", description: "Message to echo" }
        },
        required: ["message"]
      },
      handler: async ({ message }) => `Echo: ${message}`
    }
  ]
});