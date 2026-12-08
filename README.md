# WL Lagares — Website Institucional & `/dash-admin` (`wlagares.pt`)

Website oficial da **WL Lagares — Empresa Prestadora de Serviços** (Carregado, Distrito de Lisboa), focado em:
- Carregamento e descarregamento manual de contentores (20 e 40 pés)
- Paletização, etiquetagem e recuperação de cargas tombadas (à hora)
- Carga e descarga de camião com mota elétrica
- Apoio operacional em horário laboral e pós-laboral

## Painel Administrativo (`/dash-admin`)
Acesso reservado através de `/dash-admin/` para gerir:
- Fotos (logótipo, capa, serviços e galeria de operações)
- Dados da empresa, telefones, e-mail, morada e zonas de cobertura
- Serviços e testemunhos de clientes
- SEO (Meta Title, Description, Keywords, Google Search Console, Schema.org `LocalBusiness`), Meta/Facebook Pixel, Google Analytics 4 / Tag Manager, redes sociais e gerador de links UTM para divulgação orgânica
- Publicação direta no GitHub via REST API + alteração de utilizador e palavra-passe (SHA-256)

**Credenciais iniciais (altere após o primeiro acesso em `/dash-admin` → Publicar GitHub & Acesso):**
- **Utilizador:** `wlagares`
- **Palavra-passe inicial:** `WL@2026#Admin`

## Desenvolvimento Local
```bash
npm install
npm run dev
```

## Alojamento no GitHub Pages + Domínio `wlagares.pt`
1. Crie um repositório no GitHub (branch `main`) e envie este projeto (`git push`).
2. No GitHub: **Settings → Pages → Source: GitHub Actions**.
3. Em **Custom domain**, confirme `wlagares.pt` (o ficheiro `public/CNAME` já está incluído).
4. No painel DNS do seu domínio `wlagares.pt`, aponte os registos `A` para os IPs do GitHub Pages (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) e um `CNAME` `www` para `<seu-utilizador>.github.io`.
