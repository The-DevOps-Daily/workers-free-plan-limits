// A Worker with N Cron Triggers, to test the per-account trigger limit.
export default {
  fetch() {
    return new Response("cron probe\n");
  },
  scheduled(controller) {
    console.log(JSON.stringify({ cron: controller.cron, scheduledTime: controller.scheduledTime }));
  },
};
