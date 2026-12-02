/**
 * Copia texto para a área de transferência com fallback.
 *
 * `navigator.clipboard` só existe em contextos seguros (HTTPS) e pode ser bloqueado
 * por navegadores embutidos (Instagram, Facebook, WebViews) ou por permissões.
 * Nesses casos usamos o método legado com `<textarea>` + `execCommand('copy')`.
 * Nunca lança exceção: retorna `true` se a cópia provavelmente funcionou.
 */
export async function copyText(text: string): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // cai no fallback abaixo
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}
