# Desafio 28 Dias — Landing Page

Landing page do produto **Desafio 28 Dias**: treinos de calistenia guiados para
fazer em casa, sem academia e sem equipamento.

## Estrutura do projeto

```
desafio-28-dias/
├── index.html        # marcação e conteúdo da página
├── css/
│   └── styles.css     # todo o estilo (tokens de cor, tipografia, layout)
├── js/
│   └── main.js         # script do tracker de 28 dias no hero
├── package.json
├── .gitignore
└── README.md
```

Site 100% estático — não precisa de build nem de backend.

## Rodar localmente

**Opção 1 — Live Server (VSCode)**
1. Abra a pasta no VSCode (`File > Open Folder...`).
2. Instale a extensão **Live Server** (Ritwick Dey).
3. Clique com o botão direito em `index.html` → **Open with Live Server**.

**Opção 2 — via terminal**
```bash
npm run dev
```
Isso sobe um servidor local com `npx serve` e abre a página no navegador.

**Opção 3 — direto no navegador**
Só abrir o arquivo `index.html` com dois cliques (algumas fontes/estilos podem
variar levemente sem servidor local, mas a página funciona).

## Publicar (GitHub Pages)

1. Crie o repositório no GitHub (veja passo a passo abaixo).
2. Depois do push, vá em **Settings → Pages**.
3. Em "Source", selecione a branch `main` e a pasta `/ (root)`.
4. Salve — em alguns minutos a página fica no ar em
   `https://SEU_USUARIO.github.io/NOME_DO_REPO/`.

## Subir para o GitHub (passo a passo)

Dentro da pasta do projeto, no terminal do VSCode:

```bash
git init
git add .
git commit -m "Landing page inicial — Desafio 28 Dias"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/NOME_DO_REPO.git
git push -u origin main
```

> Crie antes o repositório vazio em github.com/new (sem README, sem
> .gitignore — já temos os nossos) e copie a URL que ele te dá pra usar no
> `git remote add origin`.

## Editar conteúdo

- **Textos e seções** → `index.html`
- **Cores, fontes, espaçamentos** → `css/styles.css` (tokens no topo, em `:root`)
- **Preço** → procure por `R$ 67` em `index.html` (aparece no hero e na seção
  de oferta)
- **Tracker de 28 dias** (grade animada no hero) → `js/main.js`

## Paleta de cores

| Token         | Hex       | Uso                              |
|---------------|-----------|-----------------------------------|
| `--bg`        | `#17140F` | fundo principal                   |
| `--bg-alt`    | `#1F1B14` | fundo de seções alternadas        |
| `--panel`     | `#23201A` | cards e caixas                    |
| `--line`      | `#39352C` | bordas e divisores                |
| `--text`      | `#F5F1E8` | texto principal                   |
| `--text-muted`| `#B4AB99` | texto secundário                  |
| `--amber`     | `#F2A93B` | destaque / progresso               |
| `--rust`      | `#E8541F` | botões de ação (CTA)              |
| `--olive`     | `#7C8A56` | rótulos discretos                 |
