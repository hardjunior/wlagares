# Arquitetura de URLs e Sitemap — `https://wlagares.pt`

Gerado segundo a especificação `seo-sitemap` (`AgriciDaniel/claude-seo` v2.7.1).

## URLs Indexáveis no `sitemap.xml`

| URL Canónica | Finalidade | Estado HTTP | Indexável | Imagens Associadas |
| :--- | :--- | :---: | :---: | :--- |
| `https://wlagares.pt/` | Página principal institucional, público-alvo (*Para Quem É*), demonstração interativa de serviços, galeria de operações, sobre nós, testemunhos e contactos | `200 OK` | Sim | Capa + 7 fotos reais operacionais |
| `https://wlagares.pt/servicos/` | Página dedicada de Ofertas, Modelos de Contratação (por contentor 20'/40', à hora, mota elétrica) e FAQ B2B | `200 OK` | Sim | Fotos dos 4 serviços principais |

## URLs Excluídas Propositadamente

| URL | Motivo | Mecanismo |
| :--- | :--- | :--- |
| `https://wlagares.pt/dash-admin/` | Painel administrativo privado | `noindex, nofollow` + `Disallow: /dash-admin/` em `robots.txt` + excluído do `sitemap.xml` |
| `https://wlagares.pt/404.html` | Página de redirecionamento de fallback | Excluída do `sitemap.xml` |

## Conformidade XML (`sitemap.xml`)
- Protocolo padrão `http://www.sitemaps.org/schemas/sitemap/0.9` + extensão de imagem `http://www.google.com/schemas/sitemap-image/1.1`
- Apenas tags válidas (`<url>`, `<loc>`, `<lastmod>` em formato **W3C Datetime**, `<image:image>`, `<image:loc>`)
- Tags obsoletas removidas (`<priority>`, `<changefreq>`, `<image:caption>`, `<image:title>`, `<image:license>`)
- Apenas URLs canónicas HTTPS, sem duplicados, sem parâmetros de sessão e abaixo dos limites de 50.000 URLs / 50 MB
- Referenciado em `https://wlagares.pt/robots.txt` através de `Sitemap: https://wlagares.pt/sitemap.xml`
- Regenerado automaticamente em cada build (`scripts/postbuild-seo.mjs`) e publicado via GitHub Actions
