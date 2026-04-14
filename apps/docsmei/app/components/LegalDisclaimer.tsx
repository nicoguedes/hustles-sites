export function LegalDisclaimer() {
  return (
    <div className="mt-6 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl">
      <div className="flex gap-3">
        <svg className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
        <div>
          <p className="text-sm font-semibold text-amber-800 dark:text-amber-200">
            Aviso jurídico
          </p>
          <p className="text-sm text-amber-700 dark:text-amber-300 mt-1 leading-relaxed">
            Modelo genérico para referência. Para documentos de alto valor ou situações complexas,
            consulte um advogado. O DocsMEI não se responsabiliza pelo conteúdo final ou pelo uso dado ao documento.
          </p>
        </div>
      </div>
    </div>
  );
}
