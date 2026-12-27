// 福利雷达已从博客下线：相关路径返回 410 Gone，促使搜索引擎尽快移除索引。
const GONE = /^\/(en\/)?(radar|article\/freebie-radar)(\/|$)/;

export async function onRequest(context) {
  const { pathname } = new URL(context.request.url);
  if (GONE.test(pathname)) {
    return new Response("Gone", {
      status: 410,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=86400",
        "X-Robots-Tag": "noindex",
      },
    });
  }
  return context.next();
}
