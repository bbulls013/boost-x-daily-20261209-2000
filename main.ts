// Boost entry: hand the house the list of quote posts.
// The program only copies POSTS.json into the output directory,
// byte for byte and printing nothing; scoring is read from X
// by make.fun itself, so there is nothing else to compute here.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outDir, "POSTS.json"));
