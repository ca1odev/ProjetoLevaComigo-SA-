# LevaComigo - React

Protótipo desenvolvido em React para a avaliação prática de Programação de Aplicativos.

## Tecnologias

- React
- Vite
- JavaScript
- IndexedDB
- Biblioteca idb
- API pública ViaCEP

## Requisitos

- Node.js instalado
- VS Code ou outra IDE
- Navegador atualizado

## Como executar

Abra a pasta do projeto no VS Code e, no terminal, execute:

```bash
npm install
```

Depois:

```bash
npm run dev
```

Abra no navegador o endereço mostrado pelo Vite.

## Funcionalidades

- Consulta de CEP pela API ViaCEP.
- Preenchimento automático de rua, bairro e cidade.
- Validação de CEP.
- Tratamento de CEP inexistente.
- Tratamento de falhas de conexão.
- Cadastro de solicitação de entrega.
- Persistência local usando IndexedDB com `idb`.
- Listagem de pedidos salvos.
- Exclusão de pedidos.
- Indicador de conexão online/offline.
- Layout responsivo e mobile-first.

## Estrutura

- `src/App.jsx`: componente principal e lógica da aplicação.
- `src/api.js`: consulta e validação da API de CEP.
- `src/db.js`: criação e operações do IndexedDB.
- `src/main.jsx`: ponto de entrada do React.
- `src/style.css`: estilos da aplicação.
- `vite.config.js`: configuração do Vite.

## Testes sugeridos

1. Informe um CEP válido e clique em Buscar.
2. Informe um CEP incompleto e confira a validação.
3. Informe um CEP inexistente e confira a mensagem de erro.
4. Preencha o formulário e salve uma solicitação.
5. Atualize a página e confirme que o pedido continua salvo.
6. Exclua um pedido.
7. Desative a internet e confira o indicador Offline.
