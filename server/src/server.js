import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { connectDatabase } from "./db/mongoose.js";

const app = createApp();

connectDatabase()
  .then(() => {
    app.listen(env.port, () => {
      console.log(`Server listening on http://localhost:${env.port}`);
    });
  })
  .catch((error) => {
    console.error("Failed to start server", error);
    process.exit(1);
  });
