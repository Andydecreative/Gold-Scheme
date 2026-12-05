import type { Env, NotificationJob } from './types';
import { handleApi } from './api/router';

export default {
  async fetch(request, env, ctx): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname.startsWith('/api/')) return handleApi(request, env, ctx);
    // Normally unreachable (assets are served before the Worker, see run_worker_first); kept as a safe fallback.
    return env.ASSETS.fetch(request);
  },

  // Notification consumer. Milestone 1: acknowledges only. Milestone 6 loads the notification row,
  // sends via the SMS/WhatsApp provider, and records delivery status.
  async queue(batch: MessageBatch<NotificationJob>): Promise<void> {
    for (const message of batch.messages) {
      console.log(JSON.stringify({ level: 'info', msg: 'notification job received', id: message.body.notificationId }));
      message.ack();
    }
  },
} satisfies ExportedHandler<Env, NotificationJob>;
