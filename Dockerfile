FROM node:22-alpine

LABEL io.modelcontextprotocol.server.name="io.github.kinverylong-ai/indian-statute-mcp"
LABEL org.opencontainers.image.source="https://github.com/kinverylong-ai/indian-statute-mcp"
LABEL org.opencontainers.image.url="https://www.gurdharam.com/"
LABEL org.opencontainers.image.licenses="MIT"

WORKDIR /app

COPY package.json ./
COPY bin ./bin
COPY src ./src

ENTRYPOINT ["node", "./bin/indian-statute-mcp.js"]
