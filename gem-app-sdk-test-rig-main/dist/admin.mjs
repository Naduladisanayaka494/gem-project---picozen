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
async function getAdminTestToken() {
  const client = createClerkClient({
    secretKey: process.env.CLERK_SECRET_KEY
  });
  const users = await client.users.getUserList({
    limit: 50
  });
  const user = users.data.find(
    (user2) => user2.publicMetadata.test === true && user2.publicMetadata.role === "ADMIN"
  );
  if (!user) {
    throw new Error("a test admin not found");
  }
  const session = await client.sessions.createSession({
    userId: user.id
  });
  const token = await client.sessions.getToken(session.id);
  return token.jwt;
}

// src/admin.ts
import dotenv from "dotenv";
import { Command } from "commander";

// src/util.ts
import createClient from "openapi-fetch";
import console2 from "console";
import fs from "fs";
import axios from "axios";
var ROOT_URL = "http://localhost:8787";
function printOrThrow(res) {
  if ("error" in res && res.error !== void 0) {
    console2.error("Error response:", JSON.stringify(res.error, null, 2));
    throw new Error("Fetch failed");
  }
  console2.log("Response Code:", res.response.status);
  console2.log(JSON.stringify(res.data, null, 2));
}
var getClient = (token) => createClient({
  baseUrl: ROOT_URL,
  headers: {
    Authorization: `Bearer ${token}`
  }
});

// src/admin.ts
dotenv.config();
var program = new Command();
program.name("GemXE SDK ADMIN Test Rig").description("Test Rig to test GemXE Admin API").version("1.0.0");
program.command("change-store-permissions").action(async (str, options) => {
  const token = await getAdminTestToken();
  const client = getClient(token);
  const res = await client.PUT("/admin/stores/{storeId}/permissions", {
    params: {
      path: {
        storeId: "25160b3b-d2f0-4992-8ff7-a44da8035316"
      }
    },
    body: {
      postAdvertisementsEnabled: false,
      publicContactInfoEnabled: true,
      offersEnabled: false
    }
  });
  printOrThrow(res);
});
program.command("approve-advert").action(async (str, options) => {
  const adminToken = await getAdminTestToken();
  const adminClient = getClient(adminToken);
  const sellerToken = await getSellerTestToken();
  const sellerClient = getClient(sellerToken);
  const advertsRes = await sellerClient.GET("/store/adverts", {
    params: {
      query: {
        page: 1,
        category: "gems"
      }
    }
  });
  printOrThrow(advertsRes);
  const pendingAdvert = advertsRes.data.data.adverts.find(
    (a) => a.status === "PENDING"
  );
  if (!pendingAdvert) {
    throw new Error("no pending advert found");
  }
  const approveRes = await adminClient.PUT(
    "/admin/gem-adverts/{advertId}/finalize",
    {
      params: {
        path: {
          advertId: pendingAdvert.id
        }
      },
      body: {
        approve: true
      }
    }
  );
  printOrThrow(approveRes);
});
program.command("approve-all-ads").action(async (str, options) => {
  const adminToken = await getAdminTestToken();
  const adminClient = getClient(adminToken);
  const sellerToken = await getSellerTestToken();
  const sellerClient = getClient(sellerToken);
  const advertIds = [];
  let hasMoreAdverts = true;
  let page = 1;
  do {
    const advertsRes = await sellerClient.GET("/store/adverts", {
      params: {
        query: {
          page: page++,
          category: "gems",
          pendingOnly: true
        }
      }
    });
    printOrThrow(advertsRes);
    advertIds.push(...advertsRes.data.data.adverts.map((a) => a.id));
    hasMoreAdverts = advertsRes.data.data.pagination.hasMore;
  } while (hasMoreAdverts);
  console.log("Adverts to approve: ", advertIds.length);
  for (const advertId of advertIds) {
    const approveRes = await adminClient.PUT(
      "/admin/gem-adverts/{advertId}/finalize",
      {
        params: {
          path: {
            advertId
          }
        },
        body: {
          approve: true
        }
      }
    );
    printOrThrow(approveRes);
  }
});
program.command("deny-advert").action(async (str, options) => {
  const adminToken = await getAdminTestToken();
  const adminClient = getClient(adminToken);
  const sellerToken = await getSellerTestToken();
  const sellerClient = getClient(sellerToken);
  const advertsRes = await sellerClient.GET("/store/adverts", {
    params: {
      query: {
        page: 1,
        category: "gems"
      }
    }
  });
  printOrThrow(advertsRes);
  const pendingAdvert = advertsRes.data.data.adverts.find(
    (a) => a.status === "PENDING"
  );
  if (!pendingAdvert) {
    throw new Error("no pending advert found");
  }
  const denyRes = await adminClient.PUT(
    "/admin/gem-adverts/{advertId}/finalize",
    {
      params: {
        path: {
          advertId: pendingAdvert.id
        }
      },
      body: {
        approve: false,
        reason: "Advert does not meet quality standards"
      }
    }
  );
  printOrThrow(denyRes);
});
program.parse();
