# Relatório de Configuração e Testes - LevaComigo

## 1. Ambiente

- IDE: Visual Studio Code
- Node.js e npm
- React
- Vite
- Biblioteca idb
- IndexedDB
- API pública ViaCEP

## 2. Configuração

Dependências instaladas com:

npm install

Projeto iniciado com:

npm run dev

## 3. Testes

### CEP válido
Foi informado um CEP válido e realizada a consulta na API. O sistema deve preencher automaticamente rua, bairro e cidade.

### CEP inválido
Foi informado um CEP com quantidade incorreta de números. O sistema deve apresentar uma mensagem de validação.

### CEP inexistente
Foi informado um CEP com oito números, mas que não existe. O sistema deve apresentar uma mensagem informando que o CEP não foi encontrado.

### Falha de conexão
Com a conexão indisponível, a consulta de CEP deve apresentar uma mensagem de erro.

### Salvamento local
Após preencher os dados e salvar, a solicitação deve aparecer na lista. Ao atualizar a página, o registro deve continuar disponível.

### Exclusão
Ao clicar em Excluir e confirmar, o registro deve ser removido do IndexedDB e da lista.

### Modo offline
Ao perder a conexão, o indicador deve mudar para Offline. Os registros já salvos localmente continuam disponíveis.

## 4. Documentação

Os arquivos `api.js`, `db.js` e `App.jsx` possuem comentários em pontos importantes para facilitar a compreensão da lógica.

## 5. Conclusão

O projeto utiliza React para a interface, consulta de CEP por API pública, IndexedDB com a biblioteca idb para persistência local e tratamento dos principais erros previstos para o módulo.
