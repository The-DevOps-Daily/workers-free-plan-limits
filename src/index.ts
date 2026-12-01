import { handleApp } from "./app";
import { checkBookmarks } from "./cron";
import { handleLab } from "./lab";
import { Tally, bearer, json } from "./util";

export default {
  async fetch(request, env, ctx): Promise<Response> {
    const url = new URL(request.url);
    const tally = new Tally();
    let res: Response;
    if (url.pathname.startsWith("/lab/")) {
      if (!bearer(request, env.LAB_TOKEN)) return json({ error: "not found" }, { status: 404 });
      res = await handleLab(request, env, url, tally);
    } else {
      res = await handleApp(request, env, ctx, url, tally);
    }
    if (env.METRICS !== "1") return res;
    const out = new Response(res.body, res);
    for (const [k, v] of Object.entries(tally.headers())) out.headers.set(k, v);
    return out;
  },

  async scheduled(controller, env): Promise<void> {
    // The probe override is read only when the lab is enabled.
    let override: { batch?: number; units?: number } | undefined;
    if (env.LAB_TOKEN) override = (await env.CACHE.get<{ batch: number; units: number }>("lab:cron", "json")) ?? undefined;
    const result = await checkBookmarks(env, override);
    console.log(JSON.stringify({ cron: controller.cron, scheduledTime: controller.scheduledTime, ...result }));
  },
} satisfies ExportedHandler<Env>;
