# Portfólio — José Antônio Salgado Gomides

Site estático em HTML5, CSS3 e JavaScript moderno, sem dependências de execução ou backend. Os conteúdos profissionais e pessoais foram preservados a partir do HTML original. O formulário prepara uma mensagem, mas não envia e-mails automaticamente.

## Executar localmente

Na raiz do projeto:

```bash
python3 -m http.server 8000
```

Abra `http://localhost:8000`. Também é possível usar o Live Server no VS Code. A versão modular utiliza ES modules; não abra `index.html` diretamente via `file://`.

## Estrutura

```text
index.html          Conteúdo, estrutura semântica e detalhes dos projetos
css/styles.css      Design tokens, temas, componentes, layout e responsividade
js/theme-init.js    Tema inicial antes da renderização
js/theme.js         Alternância e persistência do tema
js/navigation.js    Menu mobile e navegação ativa
js/filters.js       Filtros de trajetória e projetos
js/projects.js      Modal nativo e detalhes dos projetos
js/contact.js       Validação, prévia e ações de contato
js/ui.js            Feedback e cópia de texto
js/main.js          Inicialização dos módulos
README.md           Documentação e publicação
```

## Atualizar um repositório existente em etapas

Faça uma cópia de segurança do site anterior. Abra o terminal na raiz do repositório existente. Verifique a branch e o estado atual com `git status` e `git remote -v`. Extraia os arquivos deste pacote na raiz, sem substituir a pasta `.git` e sem copiar a versão HTML única junto com o site modular.

### Commit 1 — módulos JavaScript

```bash
git add js/theme-init.js js/theme.js js/ui.js js/navigation.js js/filters.js js/projects.js js/contact.js js/main.js
git commit -m "feat: modulariza interacoes e corrige funcionalidades do portfolio"
```

O HTML antigo permanece no repositório nesta etapa, se já existia.

### Commit 2 — HTML e apresentação

```bash
git add index.html css/styles.css
git commit -m "feat: moderniza layout e integra estrutura acessivel do portfolio"
```

O segundo commit integra os módulos com a nova estrutura HTML. Se o arquivo publicado anteriormente tiver outro nome, confirme a configuração de hospedagem antes de remover o antigo.

### Commit 3 — documentação

```bash
git add README.md
git commit -m "docs: documenta estrutura e publicacao do portfolio"
git status
git log --oneline -3
```

Depois de conferir o site localmente, publique na branch usada pelo seu repositório. Por exemplo, para uma branch `main` com remoto `origin`:

```bash
git push origin main
```

Não utilize `--force`. Se o remoto ainda não estiver configurado, crie ou vincule o repositório antes de executar o push. Se for um repositório novo, o primeiro commit apenas adiciona os módulos; publique depois do segundo commit.

## GitHub Pages

No repositório, abra Settings → Pages e selecione a branch de publicação e a pasta raiz (se for o modo de publicação por branch). O `index.html` deve estar nessa pasta. Se houver um workflow de deploy já configurado, mantenha-o e confirme a pasta de origem.

## Cuidados

- O site não armazena nem envia os dados do formulário para um servidor. O link de e-mail depende do aplicativo configurado pelo visitante; a cópia do texto funciona como alternativa. URLs de e-mail longas são omitidas em favor da cópia.
- As fontes Inter e Plus Jakarta Sans são carregadas pelo Google Fonts, com fontes alternativas do sistema. O restante do site não exige serviços de terceiros para renderizar.
- Confirme se os dados pessoais, profissionais e descrições de projetos continuam corretos antes de publicar.
- Foram testadas as duas variantes em Chromium com conteúdo carregado em memória e recursos locais interceptados, em sete dimensões de viewport, além de filtros, modal, foco, formulário, tema e fallback sem JavaScript. A persistência em armazenamento real, a área de transferência real, o envio pelo cliente de e-mail, outros navegadores e o deploy não foram verificados.
