import { build } from "esbuild";
const { outputFiles } = await build({
  entryPoints: ["gallery.tsx"],
  bundle: true,
  write: false,
  outdir: "dist",
  minify: true,
  loader: { ".woff2": "dataurl", ".woff": "dataurl", ".svg": "dataurl" },
  define: { "process.env.NODE_ENV": '"production"' },
});
const read = (ext: string) =>
  outputFiles.find((file) => file.path.endsWith(ext))!.text;
await Bun.write(
  "index.html",
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Owner UI · Component gallery</title><style>${read(".css")}</style></head><body><div id="root"></div><script>${read(".js").replaceAll(/<\/script/gi, "<\\/script")}</script></body></html>`,
);
