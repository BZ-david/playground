const userAgent = process.env.npm_config_user_agent || "";

if (!userAgent.includes("pnpm")) {
  console.error(`
❌ This project requires pnpm.
You are using: ${userAgent || "unknown"}

👉 Please use pnpm to install and run this project.
👉 https://pnpm.io/installation
  `);
  process.exit(1);
}
