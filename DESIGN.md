# Design System — WL Lagares (Impeccable Standard)

## Direção Estética
- **Conceito:** *Industrial Editorial & Precisão Logística*. Baseado no emblema oficial `W | L` (preto obsidiana, filete vertical dourado metálico e tipografia serifada de autoridade) combinado com a realidade operacional de contentores marítimos, paletização e cais de carga no Carregado.
- **Modo:** *Persuade* — A primeira dobra apresenta a oferta de valor com clareza imediata, prova real fotográfica e uma ferramenta interativa funcional (Simulador de Pedido de Carga/Equipa) em vez de botões genéricos.

## Paleta de Tokens
- `--bg-obsidian`: `#0B0B0C` (Header, Hero, Rodapé, secções de autoridade)
- `--bg-charcoal`: `#151518` (Superfícies escuras elevadas)
- `--bg-alabaster`: `#F6F4EE` (Fundo claro principal para leitura confortável)
- `--bg-paper`: `#FFFFFF` (Cartões de serviço e formulários)
- `--accent-gold`: `#C59B27` (Filete de marca, destaques ativos, CTAs primários)
- `--accent-gold-hover`: `#D8B042`
- `--ink-primary`: `#121214` / `--ink-secondary`: `#4E4E56`
- `--ink-on-dark`: `#F6F4EE` / `--ink-muted-dark`: `#A5A29A`
- `--status-ready`: `#1E7E4E` (Indicador de disponibilidade laboral e pós-laboral)
- `--border-subtle`: `#E2DDD2` / `--border-dark`: `#27272C`

## Tipografia
- **Display / Marca (`font-serif`):** `Cormorant Garamond` — Para o monograma `W | L` e acentos editoriais.
- **Títulos Operacionais (`font-display`):** `Space Grotesk` — Geométrica, forte, industrial, tracking firme.
- **Corpo & Dados (`font-sans`):** `Plus Jakarta Sans` — Legibilidade elevada em português com `font-variant-numeric: tabular-nums` para medidas de contentores e horários.

## Regras Anti-Slop (Impeccable)
1. Zero gradientes roxo/azul genéricos.
2. Zero grelhas simétricas repetitivas de "3 cartões iguais com ícone quadrado arredondado no topo".
3. Contraste mínimo WCAG AA em todos os botões, inputs e textos sobre fotografia (uso de scrims/gradientes escuros controlados).
4. Fotografias reais das operações WL Lagares tratadas com enquadramento rigoroso (`object-cover`, `aspect-ratio` consistente, zero distorção).
5. Respeito total por mobile-first (`375px`+), navegação acessível por teclado e estados de foco visíveis.
