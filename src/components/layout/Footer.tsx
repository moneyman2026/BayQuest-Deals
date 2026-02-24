import Link from 'next/link';
import { Logo } from '../shared/Logo';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const categories = [
    { href: '/categorias/tech', label: 'Tech' },
    { href: '/categorias/moda', label: 'Moda' },
    { href: '/categorias/casa', label: 'Casa' },
    { href: '/categorias/saude', label: 'Saúde' },
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground">
              Seu hub de recomendações e deals afiliados para os melhores produtos da internet.
            </p>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Categorias</h3>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.href}>
                  <Link href={cat.href} className="text-sm text-muted-foreground hover:text-primary">
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/privacidade" className="text-sm text-muted-foreground hover:text-primary">
                  Política de Privacidade
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t pt-8">
          <p className="text-xs text-muted-foreground">
            Este site contém links de afiliados. Compras via nossos links geram comissão sem custo adicional para você.
          </p>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            &copy; {currentYear} BayQuest Deals. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
