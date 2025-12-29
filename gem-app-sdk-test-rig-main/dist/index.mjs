// src/index.ts
import * as console2 from "console";

// src/clerk-tokens.ts
import { createClerkClient } from "@clerk/backend";
import * as process from "process";
async function getSellerTestToken() {
  const client = createClerkClient({
    secretKey: process.env.CLERK_SECRET_KEY
  });
  const users = await client.users.getUserList({
    limit: 50
  });
  const user = users.data.find(
    (user2) => user2.publicMetadata.test === true && user2.publicMetadata.seller === true && !user2.publicMetadata.role
  );
  if (!user) {
    throw new Error("a test user not found");
  }
  const session = await client.sessions.createSession({
    userId: user.id
  });
  const token = await client.sessions.getToken(session.id);
  return token.jwt;
}

// src/index.ts
import dotenv from "dotenv";
import { Command } from "commander";
import { createClerkClient as createClerkClient2 } from "@clerk/backend";
import process2 from "process";

// src/util.ts
import createClient from "openapi-fetch";
import console from "console";
import fs from "fs";
import axios from "axios";
var ROOT_URL = "http://localhost:8787";
function printOrThrow(res) {
  if ("error" in res && res.error !== void 0) {
    console.error("Error response:", JSON.stringify(res.error, null, 2));
    throw new Error("Fetch failed");
  }
  console.log("Response Code:", res.response.status);
  console.log(JSON.stringify(res.data, null, 2));
}
var getClient = (token) => createClient({
  baseUrl: ROOT_URL,
  headers: {
    Authorization: `Bearer ${token}`
  }
});
async function uploadImage(src, contentType, fileName, token) {
  const content = fs.readFileSync(src);
  const res = await axios.post(`${ROOT_URL}/storage/files`, content, {
    headers: {
      "content-type": contentType,
      "x-file-name": fileName,
      Authorization: `Bearer ${token}`
    }
  });
  return res.data.data.id;
}

// src/index.ts
dotenv.config();
var program = new Command();
program.name("GemXE SDK Test Rig").description("Test Rig to test GemXE API").version("1.0.0");
program.command("create-store").action(async (str, options) => {
  const token = await getSellerTestToken();
  const client = getClient(token);
  const logoFileId = await uploadImage(
    "./assets/create-store/logo.jpg",
    "image/jpeg",
    "store-logo",
    token
  );
  const bannerFileId = await uploadImage(
    "./assets/create-store/banner.jpg",
    "image/jpeg",
    "store-banner",
    token
  );
  const res = await client.POST("/store", {
    body: {
      title: "Neo Store",
      description: "This is a test store that sells nothing",
      phone: "0717928400",
      country: "LK",
      logoFileId,
      bannerFileId
    }
  });
  printOrThrow(res);
});
program.command("get-store").action(async (str, options) => {
  const token = await getSellerTestToken();
  const client = getClient(token);
  const res = await client.GET("/store");
  printOrThrow(res);
});
program.command("get-my-store").action(async (str, options) => {
  const token = await getSellerTestToken();
  const client = getClient(token);
  const res = await client.GET("/store", {});
  printOrThrow(res);
});
program.command("update-store").action(async (str, options) => {
  const token = await getSellerTestToken();
  const client = getClient(token);
  const res = await client.PUT("/store", {
    body: {
      title: "Updated Title",
      description: "This is an updated store description that sells nothing."
    }
  });
  printOrThrow(res);
});
program.command("add-store-review").action(async (str, options) => {
  const token = await getSellerTestToken();
  const client = getClient(token);
});
program.command("reset-users").action(async (str, options) => {
  const client = createClerkClient2({
    secretKey: process2.env.CLERK_SECRET_KEY
  });
  const users = await client.users.getUserList({
    limit: 50
  });
  const user = users.data.filter((user2) => user2.publicMetadata.test === true);
  if (user.length === 0) {
    console2.warn("no test users found");
  } else {
    for (const u of user) {
      await client.users.deleteUser(u.id);
    }
  }
  const pass = "areallysimplepassword";
  await client.users.createUser({
    firstName: "Normal",
    lastName: "User",
    emailAddress: ["user@gemxe.com"],
    password: pass,
    publicMetadata: {
      test: true
    }
  });
  await client.users.createUser({
    firstName: "Seller",
    lastName: "User",
    emailAddress: ["seller@gemxe.com"],
    password: pass,
    publicMetadata: {
      test: true,
      seller: true
    }
  });
  await client.users.createUser({
    firstName: "Admin",
    lastName: "User",
    emailAddress: ["admin@gemxe.com"],
    password: pass,
    publicMetadata: {
      test: true,
      role: "ADMIN"
    }
  });
});
program.command("create-gem-advert").action(async (str, options) => {
  const token = await getSellerTestToken();
  const client = getClient(token);
  const thumbFileId = await uploadImage(
    "./assets/create-advert/thumb.jpg",
    "image/jpeg",
    "ad-image",
    token
  );
  const certFileId = await uploadImage(
    "./assets/create-advert/cert.pdf",
    "application/pdf",
    "Cert 123",
    token
  );
  const createAdvertRes = await client.POST("/gem-adverts", {
    body: {
      title: "Sapphire Gem Uncut",
      description: "This is a test gem advert description. lorem ipsum test lorem",
      price: 123e3,
      thumbnails: [
        {
          fileId: thumbFileId
        }
      ],
      certifications: [
        {
          fileId: certFileId
        }
      ]
    }
  });
  printOrThrow(createAdvertRes);
});
program.command("get-my-gem-adverts").action(async (str, options) => {
  const token = await getSellerTestToken();
  const client = getClient(token);
  const createAdvertRes = await client.GET("/store/adverts", {
    params: {
      query: {
        page: 1,
        category: "gems"
      }
    }
  });
  printOrThrow(createAdvertRes);
});
program.command("get-advert-as-owner").action(async (str, options) => {
  const token = await getSellerTestToken();
  const client = getClient(token);
  const advertsRes = await client.GET("/store/adverts", {
    params: {
      query: {
        page: 1,
        category: "gems"
      }
    }
  });
  printOrThrow(advertsRes);
  const advertRes = await client.GET("/gem-adverts/{id}", {
    params: {
      path: {
        id: advertsRes.data.data.adverts[0].id
      }
    }
  });
  printOrThrow(advertRes);
});
program.command("get-advert-as-viewer").action(async (str, options) => {
  const token = await getSellerTestToken();
  const client = getClient(token);
  const viewClient = getClient("");
  const advertsRes = await client.GET("/store/adverts", {
    params: {
      query: {
        page: 1,
        category: "gems"
      }
    }
  });
  printOrThrow(advertsRes);
  const advertRes = await viewClient.GET("/gem-adverts/{id}", {
    params: {
      path: {
        id: advertsRes.data.data.adverts[0].id
      }
    }
  });
  printOrThrow(advertRes);
});
program.command("delete-advert").action(async (str, options) => {
  const token = await getSellerTestToken();
  const client = getClient(token);
  const advertsRes = await client.GET("/store/adverts", {
    params: {
      query: {
        page: 1,
        category: "gems"
      }
    }
  });
  printOrThrow(advertsRes);
  if (!advertsRes.data.data.adverts || advertsRes.data.data.adverts.length === 0) {
    throw new Error("No adverts found to delete");
  }
  const advertToDelete = advertsRes.data.data.adverts[0];
  console2.log(
    `Deleting advert: ${advertToDelete.title} (ID: ${advertToDelete.id})`
  );
  const deleteRes = await client.DELETE("/gem-adverts/{id}", {
    params: {
      path: {
        id: advertToDelete.id
      }
    }
  });
  printOrThrow(deleteRes);
});
program.parse();
