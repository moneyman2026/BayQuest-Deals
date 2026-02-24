export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-16 md:px-6">
      <div className="prose prose-lg dark:prose-invert mx-auto">
        <h1>Política de Privacidade</h1>
        <p>Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>

        <h2>1. Introdução</h2>
        <p>
          Bem-vindo ao BayQuest Deals. A sua privacidade é importante para nós. Esta Política de Privacidade explica como coletamos, usamos, divulgamos e protegemos suas informações quando você visita nosso site.
        </p>

        <h2>2. Coleta de Informações</h2>
        <p>
          Podemos coletar informações sobre você de várias maneiras. As informações que podemos coletar no Site incluem:
        </p>
        <ul>
          <li>
            <strong>Dados de Derivativos:</strong> Informações que nossos servidores coletam automaticamente quando você acessa o Site, como seu endereço IP, tipo de navegador, sistema operacional, horários de acesso e as páginas que você visualizou diretamente antes e depois de acessar o Site.
          </li>
          <li>
            <strong>Cookies e Tecnologias de Rastreamento:</strong> Usamos cookies, web beacons, pixels de rastreamento e outras tecnologias de rastreamento no Site para ajudar a personalizar o Site e melhorar sua experiência.
          </li>
        </ul>

        <h2>3. Links de Afiliados</h2>
        <p>
          Este site contém links de afiliados. Se você clicar em um link de afiliado e fizer uma compra, podemos receber uma comissão sem custo adicional para você. Usamos cookies para rastrear essas vendas de afiliados.
        </p>
        
        <h2>4. Uso de Suas Informações</h2>
        <p>
          Ter informações precisas sobre você nos permite fornecer uma experiência tranquila, eficiente e personalizada. Especificamente, podemos usar as informações coletadas sobre você através do Site para:
        </p>
        <ul>
            <li>Compilar dados estatísticos anônimos e análises para uso interno ou com terceiros.</li>
            <li>Melhorar a eficiência e operação do Site.</li>
            <li>Monitorar e analisar o uso e as tendências para melhorar sua experiência com o Site.</li>
        </ul>

        <h2>5. Contato</h2>
        <p>
          Se você tiver dúvidas ou comentários sobre esta Política de Privacidade, entre em contato conosco em [email de contato].
        </p>
      </div>
    </div>
  );
}
