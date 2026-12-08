# Especificação Reversa & Contrato Operacional — WL Lagares (`wlagares.pt`)

> Documento gerado segundo o padrão **Reversa (Reverse-Engineering-First SDD)**: extração estrutural do domínio de referência (`pavaoservicos.pt/carregamento-de-contentores/`) combinada com os dados proprietários de `assets/site wl.docx` e diretrizes de design **Impeccable**.

## 1. Identidade & Domínio
- **Marca:** WL Lagares — Empresa Prestadora de Serviços
- **Domínio Alvo:** `https://wlagares.pt` (alojamento estático via GitHub Pages + DNS custom `CNAME`)
- **Sede Operacional:** Carregado, Distrito de Lisboa, Portugal
- **Contactos Base:**
  - Telefone 1: `+351 930 421 214`
  - Telefone 2: `+351 910 202 670`
  - E-mail: `wellington.lagares.unipessoal@gmail.com`

## 2. Arquitetura de Referência (Extraída via Reversa)
Da análise estrutural ao site de referência do setor (`pavaoservicos.pt/carregamento-de-contentores/`), extraem-se os blocos funcionais esperados pelo comprador B2B em Portugal:
1. Navegação direta por secções (Início, Sobre Nós, Serviços, Operação/Galeria, Testemunhos, Contactos)
2. Abertura com proposta de valor imediata e chamada à ação para pedido de orçamento
3. Apresentação clara da mão de obra especializada (contentores, horário laboral e pós-laboral)
4. Mapa/descrição das zonas geográficas abrangidas + abertura para propostas noutras regiões
5. Pilares de confiança (4 diferenciais operacionais)
6. Secção final de conversão direta (agendamento/orçamento) + rodapé com morada, contactos, horário e conformidade RGPD/Cookies.

**Regra de Originalidade:** Zero cópia de textos, imagens ou marca do site de referência. Todo o conteúdo textual, estrutura visual e identidade são originais para a WL Lagares.

## 3. Contratos de Módulos do Sistema

### 3.1. Rota Pública (`/`)
- Consome dinamicamente `public/data/site-config.json` (com fallback embutido para resiliência offline).
- Injeta/atualiza meta tags SEO (`title`, `description`, `keywords`, `og:*`, `canonical`, `google-site-verification`), JSON-LD `LocalBusiness`, e scripts de rastreio (`Facebook Pixel`, `Google Analytics 4`, `Google Tag Manager`) quando ativos.
- Disponibiliza simulador rápido de pedido de serviço (envio direto para WhatsApp ou Email com registo de evento `Lead`/`Contact` no Pixel).

### 3.2. Rota Administrativa (`/dash-admin` -> `dash-admin/index.html`)
- Protegida por autenticação com **Utilizador e Palavra-passe** (verificação por hash SHA-256 em cliente, com opção de alteração de credenciais dentro do painel).
- Módulos de Gestão:
  1. **Dados da Empresa & Contactos**: Nome, slogan, morada, região de cobertura, telefones, WhatsApp, email, horários, NIF/informação legal.
  2. **Sobre Nós & Diferenciais**: História familiar, missão, pilares de escolha, métricas operacionais.
  3. **Serviços & Demonstração**: Edição, adição e remoção dos serviços prestados.
  4. **Galeria & Fotos**: Upload de novas imagens (upload local com compressão otimizada para web + pré-visualização imediata), troca da foto de capa/hero, logo e legendas das operações.
  5. **Testemunhos**: Gestão (criar, editar, ocultar, apagar) de depoimentos de clientes/parceiros.
  6. **SEO, Facebook Pixel & Divulgação Orgânica**:
     - SEO On-Page (Title, Description, Keywords, Canonical URL, Open Graph Image/Title/Desc, Google Search Console code)
     - Schema.org `LocalBusiness` (coordenadas, área servida, tipo de negócio)
     - Meta/Facebook Pixel ID + toggle ativo + disparo de eventos (`PageView`, `Lead`, `Contact`)
     - Google Analytics 4 (`G-XXXX`) / Tag Manager (`GTM-XXXX`)
     - Redes Sociais (WhatsApp, Facebook, Instagram, LinkedIn, Google Business Profile / Maps, TikTok)
     - Ferramentas Orgânicas: Gerador de links com parâmetros UTM + pré-visualização Google SERP & WhatsApp/Facebook Open Graph + editor `robots.txt`/`sitemap.xml`.
  7. **Publicação no GitHub & Segurança**:
     - Modo **Publicar no GitHub (GitHub Pages)**: commits diretos via GitHub REST API (`public/data/site-config.json`, imagens em `public/images/uploads/`, `CNAME`) usando Fine-Grained PAT guardado apenas no navegador do administrador.
     - Exportação/Importação JSON de backup e alteração de utilizador/palavra-passe.
