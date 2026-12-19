import express from "express";
import cors from "cors";
import helmet from "helmet";
import routes from "./routes/index.js";
import notFound from "./middlewares/not-found.middleware.js";
import { toNodeHandler } from "better-auth/node";
import auth from "./config/auth.js";
import env from "./config/env.js";
import errorHandler from "./middlewares/error.middleware.js";

const app = express();

//Security headers
app.use(helmet());

// CORS
app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
  }),
);

// Better Auth
app.all("/api/auth/*splat", toNodeHandler(auth));

//Parse incoming JSON requests
app.use(express.json());

// 5. API routes
app.use("/api", routes);
app.use(notFound);
app.use(errorHandler);

export default app;
// TODO: Add rate limiting.
