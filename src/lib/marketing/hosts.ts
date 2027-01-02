import { headers } from 'next/headers';

/** Select origins at request time so a promoted build follows its public domain. */
export async function marketingHosts() {
  const host = ((await headers()).get("host") ?? "").split(":")[0].toLowerCase();
  if (host === "foody-pos.co.il" || host === "www.foody-pos.co.il") {
    return {api:"https://api.foody-pos.co.il", admin:"https://admin.foody-pos.co.il"};
  }
  if (host === "localhost" || host === "127.0.0.1") {
    const configured = new URL(process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080");
    const local = ["localhost", "127.0.0.1"].includes(configured.hostname);
    return {api:local ? configured.origin : "https://dev-api.foody-pos.co.il", admin:"http://localhost:3001"};
  }
  return {api:"https://dev-api.foody-pos.co.il", admin:"https://dev-admin.foody-pos.co.il"};
}
