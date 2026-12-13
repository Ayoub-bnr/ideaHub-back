import express from "express";
import cors from "cors";
import helmet from "helmet";
import routes from "./routes/index.js";
import notFound from "./middlewares/not-found.middleware.js";

import errorHandler from "./middlewares/error.middleware.js";
const app = express();

// Security middleware
app.use(helmet());

// Cross-Origin Resource Sharing
app.use(cors());

// Parse incoming JSON requests
app.use(express.json());

// API routes
app.use("/api", routes);
app.use(notFound);
app.use(errorHandler);
export default app;
