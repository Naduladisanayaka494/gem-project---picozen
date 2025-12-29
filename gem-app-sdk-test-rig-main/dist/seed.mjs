// src/seed.ts
import * as console2 from "console";

// src/clerk-tokens.ts
import { createClerkClient } from "@clerk/backend";
import * as process from "process";
async function getTestToken() {
  const client = createClerkClient({
    secretKey: process.env.CLERK_SECRET_KEY
  });
  const users = await client.users.getUserList({
    limit: 50
  });
  const user = users.data.find(
    (user2) => user2.publicMetadata.test === true && !user2.publicMetadata.role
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

// src/seed.ts
import dotenv from "dotenv";
import { Command } from "commander";
import process2 from "process";
import axios2 from "axios";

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
async function downloadImage(url) {
  const res = await axios.get(url, {
    responseType: "arraybuffer"
  });
  return Buffer.from(res.data, "binary");
}

// src/seed.ts
import { faker } from "@faker-js/faker";
import GoogleImages from "google-images";
import { first, chunk } from "underscore";
dotenv.config();
var program = new Command();
program.name("GemXE SDK Test Rig Seeder").description("Test Rig to test GemXE API").version("1.0.0");
program.command("seed-offers").action(async (str, options) => {
  const sellerToken = await getSellerTestToken();
  const sellerClient = getClient(sellerToken);
  const userToken = await getTestToken();
  const userClient = getClient(userToken);
  console2.log("Fetching non-pending adverts...");
  const advertsRes = await sellerClient.GET("/store/adverts", {
    params: {
      query: {
        page: 1,
        category: "gems",
        pendingOnly: false
        // Get non-pending adverts
      }
    }
  });
  printOrThrow(advertsRes);
  const adverts = advertsRes.data.data.adverts;
  const availableAdverts = adverts.filter(
    (advert) => advert.status === "APPROVED"
  );
  console2.log(`Found ${availableAdverts.length} approved adverts`);
  if (availableAdverts.length === 0) {
    console2.log("No approved adverts available for creating offers");
    return;
  }
  const advertsToUse = availableAdverts.slice(
    0,
    Math.min(5, availableAdverts.length)
  );
  console2.log(`Creating offers for ${advertsToUse.length} adverts...`);
  for (const advert of advertsToUse) {
    try {
      console2.log(
        `Creating offer for advert: ${advert.title} (ID: ${advert.id})`
      );
      const offerPrice = faker.number.float({
        min: advert.price * 0.7,
        // 70% of original price
        max: advert.price * 0.95
        // 95% of original price
      });
      console2.log(`Offer details:
  - Advert: ${advert.title}
  - Original Price: ${advert.price}
  - Offer Price: ${offerPrice.toFixed(2)}
  - Status: ${advert.status}
`);
      const offerRes = await userClient.POST(
        "/gem-adverts/{advertId}/offer",
        {
          params: {
            path: {
              advertId: advert.id
            }
          },
          body: {
            price: offerPrice
          }
        }
      );
      printOrThrow(offerRes);
      console2.log(
        `\u2705 Successfully created offer for advert: ${advert.title}`
      );
    } catch (error2) {
      console2.error(
        `Failed to create offer for advert ${advert.id}:`,
        error2
      );
    }
  }
  console2.log(`Successfully processed ${advertsToUse.length} offers`);
});
program.command("seed-adverts").argument("<query>", "query to search for images").action(async (str, options) => {
  let query = str || "gemstone red";
  console2.log("Query:", query);
  const token = await getSellerTestToken();
  const client = getClient(token);
  const imageClient = new GoogleImages(
    "4383c2254afe14e2c",
    process2.env.GOOGLE_CUSTOM_SEARCH_KEY || ""
  );
  console2.log("KEY", process2.env.GOOGLE_CUSTOM_SEARCH_KEY);
  const images = first(
    await imageClient.search(query, {
      safe: "high"
    }),
    10
  ).filter(
    (i) => i.type === "image/jpeg" || i.type === "image/png" || i.type === "image/jpg" || i.type === "image/webp"
  );
  const imageIds = [];
  for (const image of images) {
    const imgData = await downloadImage(image.url);
    const res = await axios2.post(`${ROOT_URL}/storage/files`, imgData, {
      headers: {
        "content-type": image.type,
        Authorization: `Bearer ${token}`
      }
    });
    imageIds.push(res.data.data.id);
  }
  const imageIdChunks = chunk(imageIds, 2);
  const certFileId = await uploadImage(
    "./assets/create-advert/cert.pdf",
    "application/pdf",
    "Cert 123",
    token
  );
  let certsAdded = 0;
  for (const imageChunk of imageIdChunks) {
    const createAdvertRes = await client.POST("/gem-adverts", {
      body: {
        title: faker.book.title(),
        description: "This is a test gem advert description. " + faker.lorem.word(10),
        price: faker.number.float({
          min: 65e3,
          max: 1e7
        }),
        thumbnails: imageChunk.map((i) => ({
          fileId: i
        })),
        certifications: certsAdded++ < 3 ? [
          {
            fileId: certFileId
          }
        ] : []
      }
    });
    printOrThrow(createAdvertRes);
  }
});
program.command("approve").action(async (str, options) => {
  const token = await getSellerTestToken();
  const client = getClient(token);
});
program.parse();
