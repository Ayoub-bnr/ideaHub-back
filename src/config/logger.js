import pino from "pino";
import env from "./env.js";

const logger = pino({
  level: env.logLevel,

  transport:
    env.nodeEnv !== "production"
      ? {
          target: "pino-pretty",
          options: {
            colorize: true,
          },
        }
      : undefined,
});

export default logger;
