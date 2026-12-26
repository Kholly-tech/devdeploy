import "dotenv/config";
import { createApp } from "./app.js";
import { initializeDatabase } from "./db.js";

const app = createApp();
const PORT = Number(process.env.PORT ?? 5005);

async function start() {
  await initializeDatabase();
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

start().catch((error) => {
  console.error("Failed to start the application:", error);
  process.exit(1);
});
