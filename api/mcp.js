const protocolVersion = "2025-06-18";
const serverInfo = {
  name: "com.thrayeestudio.website",
  title: "Thrayee Studio",
  version: "1.0.0"
};
const topicSchema = {
  type: "object",
  properties: {
    topic: {
      type: "string",
      enum: ["studio", "services", "contact", "pages"],
      description: "The information to retrieve."
    }
  },
  additionalProperties: false
};
const information = {
  studio: "Thrayee Studio is an architecture, interior design, and landscape design studio based in Hyderabad, India.",
  services: "Thrayee Studio offers architecture, interior design, and landscape design services for residential and commercial projects.",
  contact: "Phone: +91 96769 43498. Email: shruthi@thrayeestudio.com. Address: FCW2+VGC, Kalamandir Ln, Hmt Sathavahana Nagar, Kukatpally, Hyderabad, Telangana 500072.",
  pages: "About: https://thrayeestudio.com/about-thrayee-studio/. Services: https://thrayeestudio.com/services/. Architecture design: https://thrayeestudio.com/services/architecture-design-hyderabad/. Interior design: https://thrayeestudio.com/services/interior-design-hyderabad/. Landscape design: https://thrayeestudio.com/services/landscape-design-hyderabad/. Design and execution: https://thrayeestudio.com/services/design-and-execution/. Projects: https://thrayeestudio.com/projects/. Jubilee Hills penthouse: https://thrayeestudio.com/projects/jubilee-hills-penthouse/. Aparna Zenith 4BHK: https://thrayeestudio.com/projects/aparna-zenith/. Gulmohar Residency: https://thrayeestudio.com/projects/gulmohar-residency/. Portfolio: https://thrayeestudio.com/portfolio/. Contact: https://thrayeestudio.com/contact/."
};

function rpcResult(id, result) {
  return { jsonrpc: "2.0", id, result };
}

function rpcError(id, code, message) {
  return { jsonrpc: "2.0", id, error: { code, message } };
}

function handleMessage(message) {
  if (!message || message.jsonrpc !== "2.0" || typeof message.method !== "string") {
    return rpcError(message && message.id !== undefined ? message.id : null, -32600, "Invalid Request");
  }

  const hasId = Object.prototype.hasOwnProperty.call(message, "id");
  if (!hasId) return null;

  switch (message.method) {
    case "initialize":
      return rpcResult(message.id, {
        protocolVersion,
        capabilities: { tools: { listChanged: false } },
        serverInfo
      });
    case "ping":
      return rpcResult(message.id, {});
    case "tools/list":
      return rpcResult(message.id, {
        tools: [{
          name: "get_thrayee_studio_information",
          description: "Get information about Thrayee Studio, its design services, contact details, and key website pages.",
          inputSchema: topicSchema
        }]
      });
    case "tools/call": {
      const params = message.params || {};
      if (params.name !== "get_thrayee_studio_information") {
        return rpcResult(message.id, {
          content: [{ type: "text", text: `Unknown tool: ${String(params.name || "")}` }],
          isError: true
        });
      }
      const topic = params.arguments && params.arguments.topic;
      if (topic !== undefined && !Object.prototype.hasOwnProperty.call(information, topic)) {
        return rpcResult(message.id, {
          content: [{ type: "text", text: "Invalid topic. Choose studio, services, contact, or pages." }],
          isError: true
        });
      }
      return rpcResult(message.id, {
        content: [{ type: "text", text: information[topic || "studio"] }]
      });
    }
    default:
      return rpcError(message.id, -32601, "Method not found");
  }
}

module.exports = (request, response) => {
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type, MCP-Protocol-Version");
  response.setHeader("Access-Control-Expose-Headers", "MCP-Protocol-Version");

  if (request.method === "OPTIONS") {
    response.status(204).end();
    return;
  }
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST, OPTIONS");
    response.status(405).json({ error: "Method not allowed" });
    return;
  }

  let message;
  try {
    message = typeof request.body === "string" ? JSON.parse(request.body) : request.body;
  } catch (error) {
    response.status(400).json(rpcError(null, -32700, "Parse error"));
    return;
  }
  if (Array.isArray(message)) {
    response.status(400).json(rpcError(null, -32600, "Batch requests are not supported"));
    return;
  }

  const result = handleMessage(message);
  if (!result) {
    response.status(202).end();
    return;
  }
  response.setHeader("Content-Type", "application/json");
  response.setHeader("MCP-Protocol-Version", protocolVersion);
  response.status(200).json(result);
};
