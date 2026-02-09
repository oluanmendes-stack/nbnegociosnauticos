import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  initializeProducts,
  setProductsStore,
} from "./routes/products";
import { mockBoats } from "./mock-boats";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Initialize products store with mock data
  setProductsStore(mockBoats);

  // Admin authentication middleware
  app.use((req, res, next) => {
    // Check for admin token or session
    // For now, we check if user is admin based on a simple header
    const authHeader = req.headers.authorization;
    (req as any).isAdmin = authHeader === "Bearer admin-token";
    next();
  });

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Product management routes
  app.get("/api/products", getAllProducts);
  app.post("/api/products", createProduct);
  app.put("/api/products/:id", updateProduct);
  app.delete("/api/products/:id", deleteProduct);

  return app;
}

export { setProductsStore, initializeProducts };
