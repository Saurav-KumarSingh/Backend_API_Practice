import { app } from "./app.js";
import { env } from "./config/env.js";

app.listen(env.PORT, () => {
  console.log(`API running at http://localhost:${env.PORT}/api/v1 (${env.NODE_ENV})`);
});
