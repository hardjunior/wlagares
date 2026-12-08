import { SiteConfig } from '../types/site';

export interface GitHubPublishSettings {
  ownerRepo: string; // e.g. "wlagares/wlagares"
  branch: string; // e.g. "main"
  token: string;
}

export async function optimizeImageFileToDataUrl(
  file: File,
  maxWidth = 1440,
  quality = 0.84,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Não foi possível ler o ficheiro de imagem.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Formato de imagem inválido.'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const isPng = file.type === 'image/png';
        const mime = isPng ? 'image/png' : 'image/jpeg';
        resolve(canvas.toDataURL(mime, quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function utf8ToBase64(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

async function getExistingFileSha(
  ownerRepo: string,
  path: string,
  branch: string,
  token: string,
): Promise<string | undefined> {
  const res = await fetch(
    `https://api.github.com/repos/${ownerRepo}/contents/${path}?ref=${encodeURIComponent(branch)}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
      },
    },
  );
  if (res.status === 404) return undefined;
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Erro ao verificar ${path}: ${res.status} ${errText}`);
  }
  const data = (await res.json()) as { sha?: string };
  return data.sha;
}

async function putGitHubFile(
  ownerRepo: string,
  path: string,
  branch: string,
  token: string,
  base64Content: string,
  message: string,
): Promise<void> {
  const sha = await getExistingFileSha(ownerRepo, path, branch, token);
  const res = await fetch(`https://api.github.com/repos/${ownerRepo}/contents/${path}`, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message,
      content: base64Content,
      branch,
      ...(sha ? { sha } : {}),
    }),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Falha ao publicar ${path} (${res.status}): ${errText}`);
  }
}

export async function publishSiteConfigToGitHub(
  rawConfig: SiteConfig,
  settings: GitHubPublishSettings,
  onProgress?: (msg: string) => void,
): Promise<{ publishedConfig: SiteConfig; uploadedImages: number }> {
  const ownerRepo = settings.ownerRepo.trim();
  const branch = settings.branch.trim() || 'main';
  const token = settings.token.trim();

  if (!ownerRepo.includes('/') || !token) {
    throw new Error('Preencha o repositório (utilizador/repositorio) e o Token do GitHub.');
  }

  const config: SiteConfig = JSON.parse(JSON.stringify(rawConfig)) as SiteConfig;
  config.updatedAt = new Date().toISOString();

  let uploadedImages = 0;

  const uploadIfDataUrl = async (value: string, slug: string): Promise<string> => {
    if (!value || !value.startsWith('data:image/')) return value;
    const match = value.match(/^data:image\/(png|jpeg|jpg|webp);base64,(.+)$/);
    if (!match) return value;
    const ext = match[1] === 'png' ? 'png' : 'jpg';
    const fileName = `${slug}-${Date.now()}.${ext}`;
    const repoPath = `public/images/uploads/${fileName}`;
    onProgress?.(`A enviar imagem ${fileName} para o GitHub...`);
    await putGitHubFile(
      ownerRepo,
      repoPath,
      branch,
      token,
      match[2],
      `chore(media): upload ${fileName} via /dash-admin`,
    );
    uploadedImages += 1;
    return `/images/uploads/${fileName}`;
  };

  config.brand.logoUrl = await uploadIfDataUrl(config.brand.logoUrl, 'logo');
  config.brand.faviconUrl = config.brand.logoUrl;
  config.brand.heroImage = await uploadIfDataUrl(config.brand.heroImage, 'hero');
  config.seo.ogImage = await uploadIfDataUrl(config.seo.ogImage, 'og-share');

  for (let i = 0; i < config.services.length; i += 1) {
    config.services[i].image = await uploadIfDataUrl(
      config.services[i].image,
      `service-${config.services[i].id || i}`,
    );
  }

  for (let i = 0; i < config.gallery.length; i += 1) {
    config.gallery[i].image = await uploadIfDataUrl(
      config.gallery[i].image,
      `gallery-${config.gallery[i].id || i}`,
    );
  }

  onProgress?.('A guardar site-config.json e iniciar publicação no GitHub Pages...');
  const jsonContent = JSON.stringify(config, null, 2);
  await putGitHubFile(
    ownerRepo,
    'public/data/site-config.json',
    branch,
    token,
    utf8ToBase64(jsonContent),
    `chore(cms): atualizar conteúdos e SEO via /dash-admin (${config.updatedAt})`,
  );

  return { publishedConfig: config, uploadedImages };
}
