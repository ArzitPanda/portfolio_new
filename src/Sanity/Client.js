import { createClient } from "@sanity/client";
import ImageUrlBuilder from "@sanity/image-url";

// Read-only client. Never put a token in browser code.
const client = createClient({
  projectId: "i6u9981u",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: true,
});

const builder = ImageUrlBuilder(client);

export const urlFor = (source) => builder.image(source);

export default client;
