// A second Worker on the same account, with static assets. Used while the
// account is over its daily request limit: does another Worker still run,
// and are static assets (documented as free and unlimited) still served?
export default {
  fetch(request) {
    return new Response(`second worker ${new URL(request.url).pathname}\n`);
  },
};
