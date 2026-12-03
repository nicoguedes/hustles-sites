import type { Metadata } from 'next';
import { AdminStats } from './AdminStats';

export const metadata: Metadata = {
  title: 'Métricas do diário',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-bold text-white">Métricas do Diário do Motorista</h1>
      <p className="mt-1 text-sm text-gray-500">Adoção e uso. Visível só para administradores. Dados sem identificação dos usuários.</p>
      <div className="mt-6">
        <AdminStats />
      </div>
    </div>
  );
}
