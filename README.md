# Site da Luianza

Site institucional da **Luianza**: *Acenda a sua intenção.*
Feito com [Astro](https://astro.build) e [Tailwind CSS](https://tailwindcss.com). O site é estático: rápido, barato de hospedar e bom para o Google.

Endereço: **https://luianza.com.br**

**Prioridade atual: o Luianza Connect.** O plano é começar pelos encontros e depois iniciar a fabricação das Velas Luianza. Por isso o Connect vem primeiro no menu e abre a Home, tem uma página própria de propósito (`/connect/proposito`) e as Velas Luianza aparecem como **Em breve** até a chave `VELAS_LUIANZA_LANCADAS` ser ligada (veja a seção 7).

---

## 1. Rodar no computador (conferir antes de publicar)

É preciso ter o **Node.js 22.12 ou mais novo** instalado ([nodejs.org](https://nodejs.org)). Para conferir, rode `node -v` no terminal.

Abra o terminal **na pasta do projeto**. No VS Code: menu *Terminal → Novo terminal*, que já abre na pasta certa.

```bash
npm install        # só na primeira vez (ou quando o package.json mudar)
npm run dev        # abre o site em modo de edição
```

Abra **http://localhost:4321** no navegador. Cada arquivo salvo (texto, produto, foto) atualiza a página sozinho. Para parar, aperte `Ctrl + C` no terminal.

**Ver no celular** (o celular precisa estar no mesmo Wi-Fi do computador):

```bash
npm run dev -- --host
```

O terminal mostra uma linha `Network: http://192.168.x.x:4321`. Digite esse endereço no navegador do celular. Se o Windows perguntar sobre o firewall, permita o acesso em **redes privadas**.

**Conferência final** (é exatamente o que vai para o ar):

```bash
npm run build      # confere erros de conteúdo e de código e gera a pasta dist/
npm run preview    # mostra a versão final em http://localhost:4321
```

Se o `npm run build` mostrar um erro, ele diz o arquivo e o campo com problema (por exemplo, um produto sem foto).

Para ver cores, fontes, botões e ícones do site, abra a página interna **/guia-de-estilo**. Ela não aparece no menu nem no Google.

---

## 2. Onde fica cada coisa

```
src/
├─ config.ts            ← chaves liga/desliga (Espiritualidade, orçamento, Google Analytics/Meta Pixel)
├─ content/
│  ├─ site.json         ← WhatsApp, e-mails, Instagram, textos da Home, do Sobre, do Contato e da página 404
│  ├─ connect.json      ← textos do Luianza Connect e da página do propósito
│  ├─ empresas.json     ← textos e formulário da página Para empresas e escolas
│  ├─ loja.json, velas-luianza.json, espiritualidade.json ← textos dessas páginas
│  ├─ paginas/privacidade.md ← política de privacidade (LGPD)
│  ├─ taxonomia.json    ← nomes e descrições das intenções, categorias e tradições
│  ├─ products/         ← um arquivo .md por produto
│  └─ events/           ← um arquivo .md por encontro do Luianza Connect
├─ assets/
│  ├─ marca/            ← logo (recortado do arquivo enviado; troque pela versão em alta)
│  └─ placeholders/     ← fotos provisórias (troque pelas fotos reais)
├─ components/          ← peças do layout (cabeçalho, rodapé, botões…)
├─ layouts/             ← estrutura comum de todas as páginas
├─ lib/                 ← funções de apoio (WhatsApp, datas, SEO)
├─ pages/               ← cada arquivo é uma página do site
└─ styles/global.css    ← cores, fontes e estilos gerais
public/                 ← favicon, imagem de compartilhamento (og-default.jpg)
```

**Regra de ouro:** para mudar textos, produtos e encontros, mexa **só** em `src/content/`. Não precisa tocar no código.

Se algum campo ficar errado (por exemplo, um preço escrito como texto), o `npm run build` para e mostra o arquivo e o campo com problema.

---

## 3. Editar textos e contatos

Abra `src/content/site.json` e troque o texto entre aspas. Cuidados:

- Mantenha as aspas `"` e as vírgulas no fim das linhas.
- **WhatsApp:** só números, com 55 + DDD. Exemplo: `"5511914288952"`.
- **Sobre:** cada item de `"paragrafos"` vira um parágrafo da página.
- **Fotos no site.json** (Home): use o caminho a partir de `src/assets`, por exemplo `"imagem": "placeholders/ambiente.jpg"`, e descreva a foto em `"alt"`.
- **Home → frentes:** a ordem dos itens é a ordem dos cards. O card de Espiritualidade some sozinho quando a seção está desligada.
- **Depoimentos:** só publique depoimentos com autorização da pessoa.
- **Página 404** (endereço que não existe): textos em `site.json` → `pagina404`.

### Para empresas e escolas (`/empresas`)

Textos em `src/content/empresas.json`: ofertas, passo a passo, perguntas e todos os rótulos do formulário de orçamento.

O formulário **não guarda nada**: ele monta a mensagem no aparelho da pessoa e abre o WhatsApp (ou o e-mail, se `QUOTE_FORM_MODE` for `'email'` em `src/config.ts`). No e-mail, vai para o endereço `emailOrcamentos` do `site.json`. Nome, empresa ou escola e ao menos um interesse são obrigatórios.

### Política de privacidade (`/privacidade`)

O texto fica em `src/content/paginas/privacidade.md`, em Markdown: `##` faz um título e `**texto**` deixa em negrito.

- No topo do arquivo ficam a data da última atualização (`atualizadoEm`), o responsável e o **CNPJ**. Campo vazio (`''`) some da página.
- O quadro "Em resumo" diz sozinho se o site usa ou não ferramentas de medição, de acordo com o `ANALYTICS` do `src/config.ts`.
- Sempre que mudar a forma de tratar dados (por exemplo, ao ligar o Google Analytics ou começar a vender pelo site), atualize o texto e a data.

> O texto é um ponto de partida escrito com base na LGPD. Peça para um(a) advogado(a) revisar antes de divulgar o site.

---

## 4. Produtos

Cada produto é um arquivo em `src/content/products/`. O nome do arquivo vira o endereço da página:
`vela-aromatica-calma.md` → `luianza.com.br/loja/vela-aromatica-calma`.
Use letras minúsculas, sem acento e com hífen no lugar do espaço.

Para criar um produto novo, copie um arquivo existente e altere:

```yaml
---
nome: Vela aromática Calma
categoria: velas-aromaticas          # velas-aromaticas | velas-luianza | espiritualidade | kits
intencoes: [calma, gratidao]          # calma | protecao | gratidao | prosperidade | amor | recomeco | devocao
tradicao: todas-as-fes                # opcional: catolica | matriz-africana | espiritualista | todas-as-fes
resumo: Frase curta que aparece nos cards.
tamanho: 250 g                        # opcional
cores:                                # opcional
  - { nome: Branca, hex: "#F7F3EC" }
preco: 49.90                          # opcional; sem preço, o site mostra "Consulte"
fotos:
  - src: ../../assets/produtos/minha-foto.jpg
    alt: Descrição da foto para quem usa leitor de tela
disponivel: true                      # false = mostra "Indisponível no momento"
destaque: false                       # true = aparece primeiro
ordem: 10                             # menor número aparece antes
---

Texto completo do produto. Pode usar **negrito**, listas e parágrafos.
```

O botão **"Quero este"** abre o WhatsApp com uma mensagem pronta com o nome do produto, o link da página e a cor escolhida (quando houver cores).

**Páginas da loja geradas automaticamente:**

- `/loja`: todos os produtos
- `/loja/intencao/calma` (e as outras 6 intenções): produtos que têm aquela intenção em `intencoes`
- `/loja/categoria/velas-aromaticas`, `/loja/categoria/velas-luianza` e `/loja/categoria/kits`
- A categoria Espiritualidade é listada na página própria, `/espiritualidade`
- `/loja/nome-do-arquivo`: a página de cada produto

Os textos fixos da loja (título, filtros, botão, aviso de entrega) ficam em `src/content/loja.json`.

**Outras páginas com produtos:**

- **Velas Luianza** (`/velas-luianza`): textos em `src/content/velas-luianza.json` (história, como fazemos, cuidados e compras em quantidade). Os produtos e a cartela de cores vêm automaticamente dos produtos com `categoria: velas-luianza`.
- **Espiritualidade** (`/espiritualidade`): o texto de boas-vindas fica em `src/content/espiritualidade.json`. O catálogo mostra os produtos com `categoria: espiritualidade`, com o filtro opcional por tradição, e também as Velas Luianza.

> **Linguagem:** nunca prometa cura, milagre, dinheiro ou amor. Prefira frases como "um momento para a sua intenção".

---

## 5. Encontros do Luianza Connect

Cada encontro é um arquivo em `src/content/events/`. O site mostra como **próximo encontro** o primeiro com data de hoje em diante. Encontros sem data aparecem com "Data a confirmar".

```yaml
---
titulo: Luianza Connect · 1º encontro
tema: Tema do encontro
data: 2027-01-30          # AAAA-MM-DD
inicio: "14:00"
fim: "17:00"
local:
  nome: Nome do espaço
  endereco: Rua Exemplo, 123
  bairro: Pinheiros
  cidade: São Paulo
  uf: SP
  mapa: https://maps.google.com/...      # opcional
convidada:
  profissao: Psicóloga
  nome: Nome da profissional              # só aparece se preenchido
  registro: CRP 06/000000                 # só aparece se preenchido
  foto:                                   # só aparece se preenchida
    src: ../../assets/encontros/convidada.jpg
    alt: Foto da profissional convidada
vagas: 20
inscricao: https://www.sympla.com.br/...  # sem link, o botão abre o WhatsApp
gratuito: true
fotos:                                    # galeria (opcional)
  - src: ../../assets/encontros/foto-1.jpg
    alt: Descrição da foto
publicado: true                           # false = esconde o encontro do site
---

Descrição do encontro.
```

> O site é gerado no momento do deploy. Depois que a data de um encontro passar, faça um novo deploy (ou um commit qualquer) para ele sair de "próximo encontro".

---

### Textos da página do Connect

Ficam em `src/content/connect.json`: abertura, pilares, passo a passo, galeria de fotos, perguntas frequentes e aviso.

- `propositoResumo`: o bloco "Por que o Connect existe", que aparece na Home e no `/connect` com o botão para a página do propósito.
- `proposito`: todos os textos da página **`/connect/proposito`**. Ela tem, nesta ordem:
  1. abertura com foto;
  2. "Por que criamos o Connect";
  3. objetivos (cada um com um ícone: `relogio`, `coracao`, `folha`, `pessoas`, `chama`, `brilho` ou `pessoa`);
  4. para quem é;
  5. o que o Connect é e o que não é;
  6. compromissos;
  7. "O primeiro passo da Luianza";
  8. **uma palavra da Bia**;
  9. chamada final.

> Os textos do propósito são um rascunho para a Bia revisar. A "palavra da Bia" é um espaço reservado: substitua pelo texto dela, em primeira pessoa.

Os textos do topo da Home (o Connect em destaque, o selo "O primeiro encontro é gratuito" e os botões) ficam em `src/content/site.json` → `home.hero`. A ordem dos cartões de "O que fazemos" segue a ordem de `home.frentes.itens`.
A descrição de cada encontro (o texto abaixo do `---` no arquivo do encontro) aparece logo abaixo do card do próximo encontro.
Se a convidada tiver `nome` e `bio` preenchidos, aparece também o bloco "Sobre a convidada".

> A página do Connect não mostra produtos. Mantenha o Connect separado da loja e da Espiritualidade.

---

## 6. Trocar fotos

1. Coloque a foto em `src/assets/` (por exemplo, `src/assets/produtos/`). Formatos: JPG, PNG ou WebP.
2. Aponte o caminho no arquivo do produto ou do encontro (`src: ../../assets/produtos/nome.jpg`).
3. Escreva um `alt` que descreva a foto.

O site converte as fotos sozinho para WebP/AVIF, gera tamanhos para celular e computador e carrega só quando aparecem na tela. Mande a foto em boa qualidade (de 1500 a 2500 px no lado maior).

| Uso | Proporção | Tamanho sugerido |
|---|---|---|
| Produto | 4:5 (vertical) | 1200 × 1500 |
| Encontro / ambiente | 3:2 (horizontal) | 1800 × 1200 |
| Galeria | 1:1 (quadrada) | 1200 × 1200 |
| Foto da Bia | 4:5 (vertical) | 1200 × 1500 |
| Compartilhamento (WhatsApp/Instagram) | 1,91:1 | 1200 × 630 → `public/og-default.jpg` |

**Logo:** os arquivos em `src/assets/marca/` foram recortados de um print. Quando tiver o logo em alta (SVG ou PNG com fundo transparente), substitua mantendo os mesmos nomes:
`logo-completo.png`, `logo-simbolo.png`, `logo-nome.png` e `monograma.png`. Os favicons ficam em `public/`.

---

## 7. Chaves de configuração (`src/config.ts`)

| Chave | O que faz |
|---|---|
| `SHOW_SPIRITUALITY_SECTION` | `false` esconde a seção Espiritualidade do menu, da home e da loja, e tira a página do site e do sitemap. O conteúdo continua salvo. |
| `VELAS_LUIANZA_LANCADAS` | `false` (agora): as Velas Luianza aparecem como **Em breve**, sem preço, e o botão do WhatsApp vira "Quero ser avisado(a)". Mude para `true` quando a fabricação começar e os produtos estiverem à venda. |
| `QUOTE_FORM_MODE` | `'whatsapp'` ou `'email'`: para onde vai o pedido de orçamento de empresas e escolas. |
| `ANALYTICS` | IDs do Google Analytics e do Meta Pixel. Vazio = nenhum rastreamento. Se preencher, o site mostra o aviso de cookies e só carrega a medição depois que a pessoa aceita. Atualize também a Política de privacidade. |

---

## 8. Publicar (deploy)

### Opção A: Netlify (recomendada)

1. Suba este projeto para um repositório no GitHub.
2. Em [app.netlify.com](https://app.netlify.com), clique em **Add new site → Import an existing project** e escolha o repositório.
3. As configurações já vêm do arquivo `netlify.toml` (comando `npm run build`, pasta `dist`). Clique em **Deploy**.
4. Em **Domain management**, adicione `luianza.com.br` e siga as instruções de DNS. O HTTPS é gratuito e automático.

### Opção B: Vercel

1. Suba o projeto para o GitHub.
2. Em [vercel.com/new](https://vercel.com/new), importe o repositório. O Astro é detectado sozinho.
3. Clique em **Deploy** e depois adicione o domínio em **Settings → Domains**.

> Atenção: o plano gratuito da Vercel (Hobby) é só para uso pessoal e não comercial. Para a Luianza, prefira a Netlify.

Com qualquer uma das duas, cada alteração enviada ao GitHub publica o site de novo automaticamente.

---

## 9. Pendências de conteúdo

- [ ] Logo em alta resolução (SVG ou PNG transparente)
- [ ] Confirmar o e-mail de contato (hoje: `contato@luianza.com.br`)
- [ ] Data, horário, local e vagas do 1º Luianza Connect, e o link de inscrição
- [ ] Fotos reais dos produtos, dos encontros e da Bia
- [ ] Nomes, descrições, tamanhos e preços reais dos produtos (os atuais são exemplos)
- [ ] Cores disponíveis das velas de 7 dias e palito
- [ ] Texto do Sobre, em primeira pessoa, escrito pela Bia
- [ ] Revisar os textos do propósito do Connect e escrever a "palavra da Bia" (`connect.json` → `proposito`)
- [ ] Depoimentos reais, com autorização
- [ ] Preencher o CNPJ na política de privacidade e pedir a revisão de um(a) advogado(a)
- [ ] Revisar os textos de Empresas e escolas (prazos, pedido mínimo, personalização)
- [ ] Foto real dos kits para empresas

---

## Observação técnica

O projeto usa o **Astro 7.3**, a última versão compatível com o Node 22.16. Para atualizar para o Astro 7.4 ou mais novo, é preciso o Node 22.23 ou mais novo (`npm install astro@latest`).
