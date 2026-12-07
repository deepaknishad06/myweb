import express, { type ErrorRequestHandler } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import { env } from "./config/env.js";
import { isDatabaseReady } from "./db/connect.js";
import { adminRouter } from "./routes/admin.js";
import { contactRouter } from "./routes/contact.js";
import { projectRouter } from "./routes/projects.js";

export const app = express();

if (env.NODE_ENV === "production") app.set("trust proxy", 1);
app.disable("x-powered-by");
app.use(helmet());
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || origin === env.CLIENT_ORIGIN) {
        callback(null, true);
        return;
      }
      callback(new Error("Origin is not allowed by CORS."));
    },
    credentials: true,
  }),
);
app.use(express.json({ limit: "16kb", strict: true }));
app.use(cookieParser());

app.get("/api/health", (_request, response) => {
  const status = isDatabaseReady() ? 200 : 503;
  response.status(status).json({
    status: isDatabaseReady() ? "ok" : "database-unavailable",
  });
});
app.use("/api/projects", projectRouter);
app.use("/api/contact", contactRouter);
app.use("/api/admin", adminRouter);

app.use((_request, response) => {
  response.status(404).json({ message: "API route not found." });
});

const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
  if (error instanceof SyntaxError && "body" in error) {
    response.status(400).json({ message: "Request body must be valid JSON." });
    return;
  }
  console.error("Unhandled API error:", error);
  response.status(500).json({ message: "The server could not complete this request." });
};
app.use(errorHandler);
