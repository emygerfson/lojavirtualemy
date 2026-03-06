export function Footer() {
    return (
        <footer className="w-full border-t border-gray-100 bg-white py-12">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-lg font-bold tracking-tight mb-4">EmyFlix</h3>
                        <p className="text-sm text-gray-500">
                            Sua loja completa com os melhores produtos para você.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Categorias</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><a href="/produtos" className="hover:text-black transition-colors">Todos os Produtos</a></li>
                            <li><a href="/produtos?categoria=eletronicos" className="hover:text-black transition-colors">Eletrônicos</a></li>
                            <li><a href="/produtos?categoria=roupas" className="hover:text-black transition-colors">Roupas</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li>Termos de Serviço</li>
                            <li>Política de Privacidade</li>
                            <li>Trocas e Devoluções</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Contato</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li>suporte@emyflix.com</li>
                            <li>(11) 99999-9999</li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 pt-8 border-t border-gray-100 text-center text-sm text-gray-500">
                    © {new Date().getFullYear()} EmyFlix. Todos os direitos reservados.
                </div>
            </div>
        </footer>
    );
}
