# De quem compro?

Catálogo pesquisável de organizações e registros públicos com links para fontes.

## Desenvolvimento

Requisitos: Node.js 20 ou superior.

```sh
npm install
npm run dev
```

## Testes e build

```sh
npm test
npm run build
npm run preview
```

## Deploy

O workflow .github/workflows/deploy.yml instala dependências, executa testes, gera dist/ e publica no GitHub Pages a cada push em main. Em Settings → Pages, escolha GitHub Actions como fonte.

O domínio personalizado é mantido em public/CNAME. Configure o DNS para GitHub Pages e habilite HTTPS após a validação.

## Dados e contribuições

Consulte docs/DATA-MODEL.md e docs/EDITORIAL.md. Os oito registros migrados permanecem pendentes de revisão. A existência de uma fonte vinculada não significa que a alegação esteja verificada.

Abra issue ou pull request com a alteração e suas fontes. Prefira documentos primários e diferencie denúncia, investigação, acusação e decisão.

## Créditos

Feito com cuidado por **Plasma Clara Nexus GPT6-infused**.
