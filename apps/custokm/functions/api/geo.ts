// GET /api/geo → localização aproximada do visitante pelo IP (dados do Cloudflare, sem pedir permissão).
// Usada só para priorizar endereços próximos na busca do simulador. Não é gravada em lugar nenhum.
interface CfReq extends Request {
  cf?: { latitude?: string; longitude?: string; city?: string; regionCode?: string; country?: string };
}
export async function onRequestGet({ request }: { request: CfReq }): Promise<Response> {
  const cf = request.cf || {};
  const ok = cf.country === 'BR' && cf.latitude && cf.longitude;
  return new Response(
    JSON.stringify(ok ? { lat: Number(cf.latitude), lon: Number(cf.longitude), cidade: cf.city ?? null } : {}),
    { headers: { 'content-type': 'application/json', 'cache-control': 'private, max-age=3600' } },
  );
}
