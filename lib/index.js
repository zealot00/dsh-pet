// Host half of the dsh-pet plugin.
// Registers the "pet" settings namespace (persisted in the dsh settings
// document) and serves the bundled skin images under /pet-assets/.
//
// Dependency policy: this file imports exactly ONE third-party package
// (@deepseek-ai/schemastery) so the plugin stays trivially installable into
// a dsh profile (install.sh copies the 3-package leaf dependency tree).
import z from "@deepseek-ai/schemastery";
import { readFile } from "node:fs/promises";
import { basename, join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const name = "dsh-pet";

export const NS = "pet"; // settings namespace (kebab-case, matches settingsNamespace())

export const DEFAULT_LINES = [
  "博士，今天也要好好加油哦！",
  "唔…这个文件有点难……",
  "休息一下嘛，博士～",
  "哼，我可是很强的！",
  "有我在，任务没问题的！",
  "嗯？叫我有什么事吗？"
];

/** Settings schema for the pet: size, position, skin, lines, alarm, enabled. */
export const PetSettingsSchema = z.object({
  enabled: z.boolean().default(true),
  width: z.number().min(60).max(500).default(180),
  right: z.number().min(-50).max(400).default(24),
  bottom: z.number().min(-50).max(400).default(20),
  opacity: z.number().min(0.2).max(1).default(1),
  image: z.string().default("zhuangfangyi.png"),
  lines: z.array(z.string()).default(DEFAULT_LINES),
  // alarm: pure front-end widget (browser timer + Notification + WebAudio)
  alarmEnabled: z.boolean().default(false),
  alarmTime: z.string().default("09:00"),
  alarmMessage: z.string().default("该休息一下啦～")
});

const MIME = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".svg": "image/svg+xml"
};

export function apply(ctx) {
  // 1) settings namespace registration (persisted via the dsh settings document)
  ctx.inject(["settings"], (settingsCtx) => {
    settingsCtx.settings.register(NS, PetSettingsSchema);
  });

  // 2) serve bundled skins: GET /pet-assets/<file>
  ctx.inject(["webServer"], (httpCtx) => {
    const assetsDir = join(dirname(fileURLToPath(import.meta.url)), "..", "assets");
    httpCtx.effect(() => httpCtx.webServer.register({
      kind: "prefix",
      path: "/pet-assets",
      handler: async (req, res) => {
        const raw = decodeURIComponent(new URL(req.url ?? "/", "http://x").pathname);
        const file = basename(raw); // no directory traversal
        if (file === ".." || file === "/" || !file) {
          res.writeHead(404);
          res.end();
          return;
        }
        const dot = file.lastIndexOf(".");
        const ext = dot === -1 ? "" : file.slice(dot).toLowerCase();
        try {
          const body = await readFile(join(assetsDir, file));
          res.writeHead(200, {
            "content-type": MIME[ext] ?? "application/octet-stream",
            "cache-control": "no-cache"
          });
          res.end(body);
        } catch {
          res.writeHead(404);
          res.end();
        }
      }
    }), "dsh-pet: skin assets route");
  });
}
