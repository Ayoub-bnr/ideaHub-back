import app from "./app.js";
import env from "./config/env.js";
import logger from "./config/logger.js";
import prisma from "./config/prisma.js";

const startServer = async () => {
  try {
    await prisma.$connect();

    logger.info("Database connected successfully");

    app.listen(env.port, () => {
      logger.info(`IdeaHub API running on port ${env.port}`);
    });
  } catch (error) {
    logger.error({ err: error }, "Failed to start server");
    process.exit(1);
  }
};

startServer();
