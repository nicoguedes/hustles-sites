import { tools } from './tools';
import { ANO_REFERENCIA } from '../data/mei';

export function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <a href="/" className="flex items-center gap-2">
              <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden="true">
                <defs>
                  <linearGradient id="dm-footer-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#4f46e5' }} />
                    <stop offset="100%" style={{ stopColor: '#1d4ed8' }} />
                  </linearGradient>
                </defs>
                <rect width="36" height="36" rx="8" fill="url(#dm-footer-grad)" />
                <rect x="10" y="7" width="16" height="21" rx="2" fill="white" />
                <rect x="13" y="11" width="10" height="1.4" rx="0.7" fill="#4f46e5" />
                <rect x="13" y="14" width="10" height="1.2" rx="0.6" fill="#94a3b8" />
                <rect x="13" y="16.5" width="10" height="1.2" rx="0.6" fill="#94a3b8" />
                <rect x="13" y="19" width="7" height="1.2" rx="0.6" fill="#94a3b8" />
              </svg>
              <span className="text-lg font-bold font-display">
                <span className="text-gray-900 dark:text-white">Docs</span>
                <span className="text-indigo-600 dark:text-indigo-400">MEI</span>
              </span>
            </a>
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              Documentos profissionais grátis para microempreendedores individuais e autônomos do Brasil.
            </p>
            <p className="mt-3 text-xs text-gray-400 dark:text-gray-600">
              &copy; {ANO_REFERENCIA} DocsMEI. Todos os direitos reservados.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-3">
              Ferramentas
            </p>
            <ul className="space-y-2">
              {tools.map((tool) => (
                <li key={tool.id}>
                  <a
                    href={tool.href}
                    className="text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    {tool.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-3">
              Legal
            </p>
            <ul className="space-y-2">
              <li>
                <a href="/sobre" className="text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Sobre
                </a>
              </li>
              <li>
                <a href="/privacidade" className="text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Privacidade
                </a>
              </li>
              <li>
                <a href="/termos" className="text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Termos de Uso
                </a>
              </li>
              <li>
                <a href="mailto:contato@docsmei.com" className="text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-3">
              Nossos Sites
            </p>
            <ul className="space-y-2">
              <li>
                <a href="https://calcfree.org" target="_blank" rel="noopener" className="text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  CalcFree
                </a>
              </li>
              <li>
                <a href="https://slimpdf.org" target="_blank" rel="noopener" className="text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  SlimPDF
                </a>
              </li>
              <li>
                <a href="https://geradorfacil.com" target="_blank" rel="noopener" className="text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  GeradorFacil
                </a>
              </li>
              <li>
                <a href="https://calculepro.com.br" target="_blank" rel="noopener" className="text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  CalculePro
                </a>
              </li>
              <li>
                <a href="https://custokm.com.br" target="_blank" rel="noopener" className="text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  CustoKm
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
