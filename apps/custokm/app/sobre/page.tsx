import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sobre o CustoKm — Calculadora para Motoristas de App',
  description:
    'Conheça o CustoKm: calculadora gratuita de custo por km para motoristas de Uber, 99 e outros aplicativos. Ferramenta 100% online e gratuita.',
  alternates: { canonical: '/sobre' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://custokm.com.br/sobre',
    siteName: 'CustoKm',
    title: 'Sobre o CustoKm — Calculadora para Motoristas de App',
    description:
      'Conheça o CustoKm: calculadora gratuita de custo por km para motoristas de Uber, 99 e outros aplicativos.',
    images: [{ url: 'https://custokm.com.br/og-image.jpg', width: 1200, height: 630, alt: 'CustoKm - Sobre' }],
  },
};

export default function SobrePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold text-white mb-8">Sobre o CustoKm</h1>

      <div className="prose prose-invert prose-sm max-w-none prose-headings:text-white prose-p:text-gray-400 prose-li:text-gray-400 prose-strong:text-gray-200">
        <h2>O que é o CustoKm?</h2>
        <p>
          O <strong>CustoKm</strong> é uma plataforma gratuita de calculadoras para motoristas de aplicativo
          (Uber, 99, iFood e outros). Nossa missão é ajudar motoristas a entenderem seus custos reais e
          tomarem decisões mais inteligentes no dia a dia.
        </p>
        <p>
          Muitos motoristas não sabem quanto realmente gastam por quilômetro rodado. Sem essa informação,
          é impossível saber se uma corrida vale a pena ou se o motorista está tendo prejuízo. O CustoKm
          resolve esse problema com calculadoras simples e precisas.
        </p>

        <h2>Nossas Ferramentas</h2>
        <ul>
          <li>
            <strong>Calculadora de Custo por Km:</strong> Descubra seu custo real por quilômetro rodado,
            considerando combustível, manutenção, depreciação, seguro, IPVA e impostos.
          </li>
          <li>
            <strong>Vale a Pena essa Corrida?:</strong> Avalie rapidamente se uma corrida oferecida pelo
            aplicativo compensa, com base no valor, distância e seu custo por km.
          </li>
        </ul>

        <h2>Privacidade e Segurança</h2>
        <p>
          Todos os cálculos das calculadoras são feitos diretamente no seu navegador (ou celular), e as
          configurações ficam salvas apenas no seu dispositivo. O Diário do Motorista, opcional, guarda os
          dias que você anotar na sua conta (login com Google) para você acessar de qualquer aparelho — e
          você pode apagar tudo quando quiser.
        </p>

        <h2>Gratuito e Sem Cadastro</h2>
        <p>
          O CustoKm é 100% gratuito. As calculadoras não exigem cadastro; só o Diário do Motorista pede
          login com Google, para salvar seus registros. O site é mantido por
          anúncios exibidos pelo Google AdSense, o que nos permite oferecer as ferramentas sem cobrar nada.
        </p>

        <h2>Contato</h2>
        <p>
          Dúvidas, sugestões ou parcerias? Entre em contato pelo e-mail{' '}
          <a href="mailto:contato@custokm.com.br" className="text-green-400 hover:underline">
            contato@custokm.com.br
          </a>
          .
        </p>
      </div>
    </div>
  );
}
