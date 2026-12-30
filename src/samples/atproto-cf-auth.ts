import type { D1Database } from '@cloudflare/workers-types';
import { createAtprotoAuth, d1Store } from '@phonicfactory/atproto-cf-auth/server';

interface Env { DB: D1Database; SESSION_SECRET: string }

export default {
  async fetch(request: Request, env: Env) {
    const auth = createAtprotoAuth({
      appName: 'My app',
      store: d1Store(env.DB),
      secret: env.SESSION_SECRET,
    });
    const page = await auth.handle(request); // sign-in, callback, sign-out
    if (page) return page;

    const user = await auth.getUser(request);
    return new Response(user ? `Hello ${user.did}` : 'Hello');
  },
};
