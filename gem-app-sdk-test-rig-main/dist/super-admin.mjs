// src/clerk-tokens.ts
import { createClerkClient } from "@clerk/backend";
import * as process from "process";
async function getSuperAdminTestToken() {
  const client = createClerkClient({
    secretKey: process.env.CLERK_SECRET_KEY
  });
  const users = await client.users.getUserList({
    limit: 50
  });
  const user = users.data.find(
    (user2) => user2.publicMetadata.test === true && user2.publicMetadata.role === "SUPER_ADMIN"
  );
  if (!user) {
    throw new Error("a super admin not found");
  }
  const session = await client.sessions.createSession({
    userId: user.id
  });
  const token = await client.sessions.getToken(session.id);
  return token.jwt;
}

// src/super-admin.ts
import dotenv from "dotenv";
import { Command } from "commander";
import axios from "axios";
var BASE_URL = "https://gem-app-rest-api.gem-app.workers.dev";
dotenv.config();
var program = new Command();
program.name("GemXE SDK ADMIN Test Rig").description("Test Rig to test GemXE Admin API").version("1.0.0");
program.command("create-ts-schemas").action(async (str, options) => {
  const token = await getSuperAdminTestToken();
  console.log("Token", token);
  const res = await axios.post(
    `${BASE_URL}/utilities/__create_typesense_schemas`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );
  if (res.status === 200) {
    console.log("Success!");
  } else {
    console.log(res.status, res.data);
  }
});
program.parse();
