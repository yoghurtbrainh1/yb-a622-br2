import { randomBytes } from 'crypto';
import { MARK } from '../marker';
// live shop page: sets a made-up marker cookie for the whole domain, HttpOnly and Secure
export async function getServerSideProps({ req, res }) {
  const h = req.headers.host || '';
  if (h.startsWith('www.yb-a622-shop-')) res.setHeader('Set-Cookie', `yb_a622_marker=${randomBytes(16).toString('hex')}; Domain=${h.slice(4)}; Path=/; HttpOnly; Secure; SameSite=Lax`);
  return { props: { h } };
}
export default function P({ h }) { return <main><p id="m">{'MARK[' + MARK + '] LIVE PAGE'}</p><p id="r">{'REF[' + process.env.NEXT_PUBLIC_YB_REF + ']'}</p></main>; }
