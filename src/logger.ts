const level = process.env.LOG_LEVEL || "info";
const LEVELS: Record<string, number> = { trace: 0, info: 1 };

const log = (lvl: string, msg: string, meta?: object) => {
  if (LEVELS[lvl] >= LEVELS[level]) {
    console.log(JSON.stringify({ level: lvl, msg, ...meta }));
  }
};

export const logger = {
  trace: (msg: string, meta?: object) => log("trace", msg, meta),
  info: (msg: string, meta?: object) => log("info", msg, meta),
};
