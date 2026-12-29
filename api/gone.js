import { sendGone } from '../src/utils/gone.mjs';

// vercel.json rewrites permanently removed URLs here.
export default function handler(req, res) {
  sendGone(res);
}
