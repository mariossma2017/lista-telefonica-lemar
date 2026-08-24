# Lista Telefônica Lemar

Aplicação web estática (HTML, CSS e JavaScript puros) com os contatos internos da Lemar Transportes, feita para apoiar os motoristas a encontrar rapidamente quem precisam chamar.

## Como cadastrar, alterar ou excluir contatos

Todos os contatos ficam em um único lugar: o array `CONTATOS`, no topo do arquivo [`script.js`](script.js).

### Incluir um novo contato

Copie o modelo abaixo e cole dentro do array `CONTATOS`, preenchendo os dados do colaborador:

```js
{
  nome: "Nome Completo",
  cargo: "Cargo do colaborador",
  setor: "SSMA" | "Operações" | "RH" | "Manutenção",
  telefoneExibido: "(19) 90000-0000",
  telefoneLigacao: "+5519900000000",
  whatsapp: "5519900000000",
  mensagemWhatsapp: "Olá! Sou motorista da Lemar e preciso de apoio.",
  email: "nome@lemar.com.br" // ou null se ainda não houver e-mail
}
```

### Alterar um contato

Edite diretamente os valores do objeto correspondente dentro do array `CONTATOS`.

### Excluir um contato

Remova o objeto inteiro do contato (do `{` ao `}`) de dentro do array `CONTATOS`.

Se um setor ficar sem nenhum contato, a tela mostra automaticamente a mensagem "Nenhum contato encontrado".

## Estrutura do projeto

```
index.html   → estrutura da página
style.css    → estilos e identidade visual da Lemar
script.js    → lista de contatos e lógica de busca/filtro
assets/      → logos oficiais da Lemar
```
