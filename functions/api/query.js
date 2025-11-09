export async function onRequestGet(context) {
  const { DB } = context.env;

  // 查询全部销售数据
  const res = await DB.prepare('SELECT * FROM sales').all();
  const results = res.results || [];

  return new Response(JSON.stringify(results), {
    headers: { 'Content-Type': 'application/json' },
  });
}