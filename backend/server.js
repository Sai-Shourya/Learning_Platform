import "dotenv/config";

import express from "express";
import cors from "cors";

import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";

import { connectDB } from "./db.js";
import { typeDefs } from "./graphql/typeDefs.js";
import { resolvers } from "./graphql/resolver.js";
import { getUserFromToken } from "./auth.js";

const PORT = process.env.PORT || 5000;

async function startServer() {
  await connectDB();

  const app = express();

  const allowedOrigins = (
    process.env.CLIENT_ORIGIN ||
    "http://localhost:5173,http://localhost:5174"
  )
    .split(",")
    .map((origin) => origin.trim());

  app.use(
    cors({
      origin: allowedOrigins,
      credentials: true
    })
  );

  const apolloServer = new ApolloServer({
    typeDefs,
    resolvers
  });

  await apolloServer.start();

  app.get("/", (req, res) => {
    res.send("LearnSpace GraphQL Server is running");
  });

  app.use(
    "/graphql",
    express.json(),
    expressMiddleware(apolloServer, {
      context: async ({ req }) => {
        const authHeader = req.headers.authorization || "";

        const token = authHeader.startsWith("Bearer ")
          ? authHeader.slice(7).trim()
          : null;

        const user = await getUserFromToken(token);

        return { user };
      }
    })
  );

  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`GraphQL endpoint: http://localhost:${PORT}/graphql`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});