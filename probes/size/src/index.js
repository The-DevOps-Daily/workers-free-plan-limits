// A Worker that is mostly one large string, to test the bundle size limit.
// scripts/probe-size.mjs writes padding.js before each build.
import { PAD } from "./padding.js";

export default {
  fetch() {
    return new Response(`pad ${PAD.length}\n`);
  },
};
