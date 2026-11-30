# Shadow Realm Store — guia para abrir e apresentar

## Como executar

1. Extraia o arquivo ZIP.
2. Abra a pasta `S.A/Codigo` no Visual Studio Code.
3. Abra `index.html` usando a extensão **Live Server** (botão **Go Live** ou clique com o botão direito em `index.html` → **Open with Live Server**).
4. A loja será aberta no navegador. Use os menus do próprio site para navegar.

O Live Server serve apenas os arquivos estáticos do projeto. **Não foi adicionado back-end**, servidor de aplicação, banco de dados ou API própria. A abertura por duplo clique (`file://`) pode impedir a leitura dos arquivos JSON pelo navegador; por isso, use o Live Server ou outro servidor estático local.

## Roteiro sugerido para a apresentação

1. **Início:** mostre a vitrine, a pesquisa e os destaques.
2. **Produtos:** abra a página de produtos, use os filtros e consulte um item.
3. **Cadastro e login de cliente:** crie um cadastro de demonstração com dados fictícios e entre na conta.
4. **Carrinho:** adicione um produto, altere a quantidade, aplique um cupom de demonstração e confira o resumo.
5. **Checkout:** mostre Pix, débito e parcelamento, o cálculo simulado do frete e a opção de retirada por CEP.
6. **Meus pedidos:** depois da compra simulada, mostre o pedido salvo e o acompanhamento. O cliente apenas consulta as etapas; somente o administrador altera o status no painel.
7. **Administração:** entre primeiro por `loginAdmin.html`; após autenticar, acesse o painel administrativo para mostrar pedidos, produtos e estoque.

## Observações importantes para a demonstração

- O projeto é **somente front-end**. Os dados de demonstração são guardados no `localStorage` do navegador usado. Eles não são sincronizados entre computadores ou navegadores.
- Cadastro, login, pedidos, cupons, pontos, moedas, estoque, entrega, retirada e pagamento são simulações acadêmicas.
- Não existe cobrança real, integração bancária ou confirmação real de Pix. O modal Pix mostra um QR visual fictício, não escaneável, e a chave `shadowrealm-demo@pix.local`, que é inválida para transferência. A confirmação apenas registra um pedido de demonstração. Use somente dados fictícios.
- Cada pedido aceita um único cupom por vez. Um cupom resgatado fica registrado para a conta e não pode ser aplicado novamente. A roleta substitui por Shadow Points um cupom antigo já utilizado.
- A opção de retirada é uma simulação regional por CEP; ela não calcula uma distância geográfica real de 15 km.
- O frete demonstrativo é grátis a partir de R$ 700,00 de subtotal bruto dos produtos; abaixo desse limite, o valor padrão simulado é R$ 25,00.
- Carrinhos com 15 unidades ou mais recebem 10% de desconto sobre o subtotal bruto dos produtos. O desconto aparece discriminado no resumo do carrinho.
- O cadastro de cartão é apenas demonstrativo. O sistema não deve receber dados reais de cartão. O código guarda somente os quatro últimos dígitos, titular, validade e endereço; não armazena o número completo nem o CVV.
- Como o login administrativo e os dados do projeto ficam no próprio front-end/arquivos JSON, isso **não é um sistema seguro para uso comercial ou publicação com dados reais**. Não use senhas, CPFs, endereços ou cartões verdadeiros.

## Como reiniciar a demonstração

Os dados de teste ficam no armazenamento local do navegador. Para começar do zero, abra as ferramentas do desenvolvedor do navegador (`F12`), vá em **Application/Aplicativo → Local Storage**, selecione o endereço local do projeto e limpe os dados daquele site. Recarregue a página. Isso apaga os cadastros, carrinho e pedidos salvos naquele navegador.

Consulte também `RELATORIO_REVISAO_FINAL.md` para ver o escopo da revisão e os testes executados.
