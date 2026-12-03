/** Chamada para o Diário do Motorista (leva quem usa as calculadoras a voltar todo dia). */
export function DiarioCta({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <a
      href="/diario"
      className="group mb-8 flex items-center gap-4 rounded-2xl border border-green-500/30 bg-gradient-to-r from-green-500/10 to-gray-900 p-5 transition-colors hover:border-green-500/60"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icon-192.png" alt="" className="h-11 w-11 shrink-0 rounded-xl" />
      <div className="flex-1">
        <p className="font-semibold text-white">{titulo}</p>
        <p className="mt-0.5 text-sm text-gray-400">{texto}</p>
      </div>
      <span className="shrink-0 rounded-xl bg-green-500 px-3 py-2 text-xs font-bold text-gray-950 group-hover:bg-green-400">Abrir diário</span>
    </a>
  );
}
