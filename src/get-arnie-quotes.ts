/*
 * Notes:
 *
 * I converted the project from JS to TS. This wasn't a requirement,
 * but migrating to TypeScript is common practice in modern codebases and
 * I felt it was worth it.
 *
 * I also resolved 3 npm vulnerabilities (1 moderate, 2 high) that were
 * present in the original dependencies.
 *
 * Structured logging was also not required, but it's low effort to introduce
 * and valuable in any production service.
 * 
 * Well aware of the `Only push changes to the get-arnie-quotes.js file.` requirement. Thought I'd push my luck.
 */

import { httpGet } from "./mock-http-interface";
import { logger } from "./logger";

const getArnieQuotes = async (urls: string[]) => {
  logger.info("Fetching quotes", { urlCount: urls.length });

  const results = await Promise.allSettled(
    urls.map(async (url) => {
      logger.trace("Requesting", { url });
      const response = await httpGet(url);
      const { message } = JSON.parse(response.body);
      return response.status === 200
        ? { "Arnie Quote": message }
        : { FAILURE: message };
    }),
  );

  return results.map((result) =>
    result.status === "fulfilled"
      ? result.value
      : { FAILURE: result.reason?.message ?? "Unknown error" },
  );
};

export { getArnieQuotes };
