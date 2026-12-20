# Meridiano

Atlas interativo de geopolítica em português. Navegue pelo mapa, escolha um conflito e acompanhe os participantes em cenas ilustradas com Countryballs.

[Abrir o Meridiano no GitHub Pages](https://miojofrio13.github.io/meridiano/)

## Rodar no computador

Na raiz do repositório, com Python 3 instalado, execute

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Abra [localhost:8000](http://localhost:8000/). O site é estático e dispensa compilação. Para uma hospedagem estática, use a pasta `dist` como raiz. O arquivo `.openai/hosting.json` identifica o projeto original no Sites.

## Explorar

- **Conexões** mostra os vínculos entre os participantes.
- **História** organiza os marcos por data e permite comparar dois momentos quando há registros suficientes.
- **Camadas** reúne temas que aparecem em vários conflitos.
- **Desafio** traz perguntas e pistas.
- **Alianças** permite filtrar acordos de defesa e consultar países. O TIAR usa um recorte histórico de 2019.

## Arquivos

A página inicial é `dist/index.html`. Em `dist/assets` ficam os scripts, as fichas, os mapas, a fonte, os estilos e as ilustrações. Preserve os nomes dos arquivos referenciados pelo HTML, pelo CSS e pelos scripts. As referências e os créditos estão no próprio atlas.

O conteúdo é editorial e não acompanha eventos em tempo real. Para atualizar o site, publique o conteúdo de dist na raiz da branch gh-pages. Alterações em main não são publicadas automaticamente.
