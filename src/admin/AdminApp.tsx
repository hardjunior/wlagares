import React, { useEffect, useState } from 'react';
import {
  Lock,
  LogOut,
  Save,
  UploadCloud,
  ExternalLink,
  Building2,
  Image as ImageIcon,
  Briefcase,
  SearchCheck,
  Share2,
  ShieldCheck,
  Plus,
  Trash2,
  Copy,
  Check,
  Download,
  RotateCcw,
  Eye,
  AlertTriangle,
} from 'lucide-react';
import { defaultSiteConfig } from '../data/defaultSiteConfig';
import { GalleryItem, ServiceItem, SiteConfig, TestimonialItem } from '../types/site';
import {
  ADMIN_SESSION_KEY,
  clearLocalOverride,
  GITHUB_SETTINGS_KEY,
  loadPublishedSiteConfig,
  mergeWithDefaults,
  saveLocalOverride,
  sha256Hex,
} from '../utils/siteStore';
import {
  GitHubPublishSettings,
  optimizeImageFileToDataUrl,
  publishSiteConfigToGitHub,
} from '../utils/githubPublisher';
import { BrandMark } from '../components/BrandMark';

type AdminTab = 'empresa' | 'fotos' | 'servicos' | 'seo' | 'redes' | 'publicar';

export function AdminApp() {
  const [config, setConfig] = useState<SiteConfig>(defaultSiteConfig);
  const [sourceState, setSourceState] = useState<'remote' | 'local-draft' | 'default'>('default');
  const [authenticated, setAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'authenticated';
    } catch {
      return false;
    }
  });

  // Login form
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');

  // Tabs & Feedback
  const [activeTab, setActiveTab] = useState<AdminTab>('empresa');
  const [toast, setToast] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [publishing, setPublishing] = useState(false);
  const [publishLog, setPublishLog] = useState('');

  // GitHub settings (browser local only)
  const [ghSettings, setGhSettings] = useState<GitHubPublishSettings>(() => {
    try {
      const saved = localStorage.getItem(GITHUB_SETTINGS_KEY);
      if (saved) return JSON.parse(saved) as GitHubPublishSettings;
    } catch {
      // ignore
    }
    return { ownerRepo: 'hardjunior/wlagares', branch: 'main', token: '' };
  });

  // Password change fields
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Organic UTM Generator
  const [utmSource, setUtmSource] = useState('facebook');
  const [utmMedium, setUtmMedium] = useState('organic_post');
  const [utmCampaign, setUtmCampaign] = useState('contentores_carregado');
  const [copiedUtm, setCopiedUtm] = useState(false);

  useEffect(() => {
    loadPublishedSiteConfig().then(({ config: loaded, source }) => {
      setConfig(loaded);
      setSourceState(source);
      setNewUsername(loaded.security.username);
    });
  }, []);

  const notify = (type: 'ok' | 'err', text: string) => {
    setToast({ type, text });
    window.setTimeout(() => setToast(null), 5000);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const enteredHash = await sha256Hex(loginPass);
    const validUser = loginUser.trim().toLowerCase() === config.security.username.trim().toLowerCase();
    const validPass = enteredHash === config.security.passwordHash;
    if (validUser && validPass) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, 'authenticated');
      setAuthenticated(true);
      setLoginPass('');
    } else {
      setLoginError('Utilizador ou palavra-passe incorretos.');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setAuthenticated(false);
  };

  const handleSaveLocal = () => {
    const saved = saveLocalOverride(config);
    setConfig(saved);
    setSourceState('local-draft');
    notify('ok', 'Alterações guardadas localmente. Clique em "Ver Site Público" para testar ou publique no GitHub.');
  };

  const handleImagePick = async (
    file: File | undefined,
    onDone: (dataUrl: string) => void,
    maxWidth = 1440,
  ) => {
    if (!file) return;
    try {
      const dataUrl = await optimizeImageFileToDataUrl(file, maxWidth, 0.85);
      onDone(dataUrl);
      notify('ok', 'Imagem otimizada e carregada. Guarde ou publique para aplicar.');
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Erro ao processar imagem.');
    }
  };

  const handlePublishGitHub = async () => {
    setPublishing(true);
    setPublishLog('A preparar ficheiros...');
    try {
      localStorage.setItem(GITHUB_SETTINGS_KEY, JSON.stringify(ghSettings));
      const { publishedConfig, uploadedImages } = await publishSiteConfigToGitHub(
        config,
        ghSettings,
        (msg) => setPublishLog(msg),
      );
      setConfig(publishedConfig);
      saveLocalOverride(publishedConfig);
      setSourceState('remote');
      setPublishLog('');
      notify(
        'ok',
        `Publicado no GitHub com sucesso (${uploadedImages} imagem(ns) enviada(s)). O site wlagares.pt será atualizado em ~1 minuto.`,
      );
    } catch (err) {
      setPublishLog('');
      notify('err', err instanceof Error ? err.message : 'Erro ao publicar no GitHub.');
    } finally {
      setPublishing(false);
    }
  };

  const handleUpdateCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUsername.trim()) {
      notify('err', 'O nome de utilizador não pode ficar vazio.');
      return;
    }
    if (newPassword && newPassword.length < 6) {
      notify('err', 'A nova palavra-passe deve ter pelo menos 6 caracteres.');
      return;
    }
    if (newPassword !== confirmPassword) {
      notify('err', 'As palavras-passe não coincidem.');
      return;
    }
    const nextHash = newPassword ? await sha256Hex(newPassword) : config.security.passwordHash;
    const updated: SiteConfig = {
      ...config,
      security: {
        username: newUsername.trim(),
        passwordHash: nextHash,
      },
    };
    const saved = saveLocalOverride(updated);
    setConfig(saved);
    setNewPassword('');
    setConfirmPassword('');
    notify('ok', 'Credenciais atualizadas! Publique no GitHub para manter o novo acesso no servidor.');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'site-config.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = mergeWithDefaults(JSON.parse(String(reader.result)) as Partial<SiteConfig>);
        const saved = saveLocalOverride(parsed);
        setConfig(saved);
        setSourceState('local-draft');
        notify('ok', 'Configuração importada com sucesso.');
      } catch {
        notify('err', 'Ficheiro JSON inválido.');
      }
    };
    reader.readAsText(file);
  };

  const generatedUtmUrl = `${(config.seo.siteUrl || 'https://wlagares.pt').replace(/\/$/, '')}/?utm_source=${encodeURIComponent(utmSource)}&utm_medium=${encodeURIComponent(utmMedium)}&utm_campaign=${encodeURIComponent(utmCampaign)}`;

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-obsidian text-alabaster flex flex-col items-center justify-center p-5">
        <div className="w-full max-w-md rounded-sm border border-gold/30 bg-charcoal p-7 sm:p-8 shadow-2xl">
          <div className="mb-6 flex justify-center">
            <BrandMark
              logoUrl={config.brand.logoUrl}
              name="WL LAGARES"
              subtitle="DASHBOARD ADMINISTRATIVO"
              light
            />
          </div>

          <div className="text-center mb-6">
            <h1 className="font-display text-2xl font-bold text-alabaster">Acesso Reservado</h1>
            <p className="mt-1 text-xs text-alabaster/65">
              Gerir fotos, contactos, dados pessoais, SEO, Pixel e divulgação orgânica.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-user" className="block text-xs font-medium text-alabaster/80 mb-1.5">
                Utilizador
              </label>
              <input
                id="admin-user"
                type="text"
                autoComplete="username"
                required
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                placeholder="wlagares"
                className="w-full rounded-sm border border-white/15 bg-obsidian px-3.5 py-2.5 text-sm text-alabaster focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="admin-pass" className="block text-xs font-medium text-alabaster/80 mb-1.5">
                Palavra-passe
              </label>
              <input
                id="admin-pass"
                type="password"
                autoComplete="current-password"
                required
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-sm border border-white/15 bg-obsidian px-3.5 py-2.5 text-sm text-alabaster focus:border-gold focus:outline-none"
              />
            </div>

            {loginError && (
              <div className="rounded-sm border border-red-500/40 bg-red-950/50 px-3 py-2 text-xs text-red-200">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-4 py-3 text-sm font-bold text-obsidian transition hover:bg-gold-light cursor-pointer"
            >
              <Lock className="h-4 w-4" />
              Entrar no /dash-admin
            </button>
          </form>

          <div className="mt-6 border-t border-white/10 pt-4 text-center">
            <a href="/" className="text-xs text-alabaster/60 hover:text-gold">
              ← Voltar ao site público (wlagares.pt)
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian text-alabaster flex flex-col">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-charcoal/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <BrandMark
              logoUrl={config.brand.logoUrl}
              name="WL LAGARES"
              subtitle="DASH-ADMIN"
              light
            />
            <span
              className={`hidden sm:inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                sourceState === 'local-draft'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
              }`}
            >
              {sourceState === 'local-draft' ? 'Rascunho Local' : 'Sincronizado'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSaveLocal}
              className="inline-flex items-center gap-1.5 rounded-sm border border-gold/50 bg-gold/15 px-3 py-2 text-xs font-semibold text-gold-light hover:bg-gold hover:text-obsidian transition cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Guardar Rascunho</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('publicar')}
              className="inline-flex items-center gap-1.5 rounded-sm bg-gold px-3 py-2 text-xs font-bold text-obsidian hover:bg-gold-light transition cursor-pointer"
            >
              <UploadCloud className="h-3.5 w-3.5" />
              <span>Publicar</span>
            </button>

            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 px-3 py-2 text-xs text-alabaster/80 hover:border-gold"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Ver Site</span>
            </a>

            <button
              type="button"
              onClick={handleLogout}
              title="Terminar sessão"
              className="inline-flex items-center gap-1 rounded-sm border border-white/15 px-2.5 py-2 text-xs text-alabaster/70 hover:text-red-300 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex overflow-x-auto gap-1 border-t border-white/5">
          {(
            [
              { id: 'empresa', label: 'Dados & Contactos', icon: Building2 },
              { id: 'fotos', label: 'Fotos & Galeria', icon: ImageIcon },
              { id: 'servicos', label: 'Serviços & Testemunhos', icon: Briefcase },
              { id: 'seo', label: 'SEO, Pixel & Orgânico', icon: SearchCheck },
              { id: 'redes', label: 'Redes Sociais', icon: Share2 },
              { id: 'publicar', label: 'Publicar GitHub & Acesso', icon: ShieldCheck },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 whitespace-nowrap px-4 py-3 text-xs font-semibold border-b-2 transition cursor-pointer ${
                  active
                    ? 'border-gold text-gold-light'
                    : 'border-transparent text-alabaster/65 hover:text-alabaster'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-md rounded-sm border px-4 py-3 text-xs font-medium shadow-2xl backdrop-blur-md bg-charcoal text-alabaster border-gold/50">
          <div className="flex items-start gap-2.5">
            {toast.type === 'ok' ? (
              <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
            )}
            <span>{toast.text}</span>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="mx-auto max-w-7xl w-full px-4 sm:px-6 py-8 flex-1 space-y-6">
        {/* TAB 1: EMPRESA & CONTACTOS */}
        {activeTab === 'empresa' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="rounded-sm border border-white/10 bg-charcoal p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-gold-light">
                Identidade & Texto Principal (Hero)
              </h2>

              <Field
                label="Nome da Marca"
                value={config.brand.name}
                onChange={(v) => setConfig({ ...config, brand: { ...config.brand, name: v } })}
              />
              <Field
                label="Nome Legal / Completo"
                value={config.brand.legalName}
                onChange={(v) => setConfig({ ...config, brand: { ...config.brand, legalName: v } })}
              />
              <Field
                label="Etiqueta Superior (Localização / Disponibilidade)"
                value={config.brand.heroBadge}
                onChange={(v) => setConfig({ ...config, brand: { ...config.brand, heroBadge: v } })}
              />
              <Field
                label="Título Principal (Hero)"
                value={config.brand.heroHeadline}
                onChange={(v) =>
                  setConfig({ ...config, brand: { ...config.brand, heroHeadline: v } })
                }
              />
              <TextAreaField
                label="Subtítulo / Apresentação Inicial"
                rows={3}
                value={config.brand.heroSubheadline}
                onChange={(v) =>
                  setConfig({ ...config, brand: { ...config.brand, heroSubheadline: v } })
                }
              />
            </section>

            <section className="rounded-sm border border-white/10 bg-charcoal p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-gold-light">
                Dados Pessoais, Contactos & Localização
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field
                  label="Telefone Principal"
                  value={config.contact.phonePrimary}
                  onChange={(v) =>
                    setConfig({ ...config, contact: { ...config.contact, phonePrimary: v } })
                  }
                />
                <Field
                  label="Telefone Secundário"
                  value={config.contact.phoneSecondary}
                  onChange={(v) =>
                    setConfig({ ...config, contact: { ...config.contact, phoneSecondary: v } })
                  }
                />
              </div>

              <Field
                label="E-mail de Contacto"
                value={config.contact.email}
                onChange={(v) => setConfig({ ...config, contact: { ...config.contact, email: v } })}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field
                  label="Localização Curta"
                  value={config.contact.locationShort}
                  onChange={(v) =>
                    setConfig({ ...config, contact: { ...config.contact, locationShort: v } })
                  }
                />
                <Field
                  label="Responsável / Direção"
                  value={config.about.founderName}
                  onChange={(v) =>
                    setConfig({ ...config, about: { ...config.about, founderName: v } })
                  }
                />
              </div>

              <Field
                label="Morada Completa"
                value={config.contact.addressFull}
                onChange={(v) =>
                  setConfig({ ...config, contact: { ...config.contact, addressFull: v } })
                }
              />

              <Field
                label="Zonas de Cobertura (separadas por vírgula)"
                value={config.contact.coverageAreas.join(', ')}
                onChange={(v) =>
                  setConfig({
                    ...config,
                    contact: {
                      ...config.contact,
                      coverageAreas: v
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    },
                  })
                }
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field
                  label="Horário Dias Úteis"
                  value={config.contact.hoursWeekday}
                  onChange={(v) =>
                    setConfig({ ...config, contact: { ...config.contact, hoursWeekday: v } })
                  }
                />
                <Field
                  label="Horário Pós-Laboral / FDS"
                  value={config.contact.hoursAfterHours}
                  onChange={(v) =>
                    setConfig({ ...config, contact: { ...config.contact, hoursAfterHours: v } })
                  }
                />
              </div>
            </section>

            <section className="lg:col-span-2 rounded-sm border border-white/10 bg-charcoal p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-gold-light">Sobre a Empresa</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field
                  label="Título Sobre Nós"
                  value={config.about.title}
                  onChange={(v) => setConfig({ ...config, about: { ...config.about, title: v } })}
                />
                <Field
                  label="Frase de Destaque"
                  value={config.about.lead}
                  onChange={(v) => setConfig({ ...config, about: { ...config.about, lead: v } })}
                />
              </div>
              <TextAreaField
                label="Texto Institucional (um parágrafo por linha)"
                rows={4}
                value={config.about.paragraphs.join('\n\n')}
                onChange={(v) =>
                  setConfig({
                    ...config,
                    about: {
                      ...config.about,
                      paragraphs: v
                        .split(/\n{2,}/)
                        .map((p) => p.trim())
                        .filter(Boolean),
                    },
                  })
                }
              />
              <Field
                label="Nota da Direção (Citação)"
                value={config.about.founderNote}
                onChange={(v) =>
                  setConfig({ ...config, about: { ...config.about, founderNote: v } })
                }
              />
            </section>
          </div>
        )}

        {/* TAB 2: FOTOS & GALERIA */}
        {activeTab === 'fotos' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ImageUploaderCard
                title="Logótipo Oficial"
                subtitle="Exibido no cabeçalho, rodapé e separador do browser"
                imageUrl={config.brand.logoUrl}
                onUpload={(file) =>
                  handleImagePick(
                    file,
                    (dataUrl) =>
                      setConfig({
                        ...config,
                        brand: { ...config.brand, logoUrl: dataUrl, faviconUrl: dataUrl },
                      }),
                    600,
                  )
                }
              />
              <ImageUploaderCard
                title="Imagem de Fundo do Topo (Hero)"
                subtitle="Primeira impressão ao abrir wlagares.pt"
                imageUrl={config.brand.heroImage}
                onUpload={(file) =>
                  handleImagePick(file, (dataUrl) =>
                    setConfig({ ...config, brand: { ...config.brand, heroImage: dataUrl } }),
                  )
                }
              />
              <ImageUploaderCard
                title="Imagem de Partilha Social (Open Graph)"
                subtitle="Miniatura exibida no WhatsApp, Facebook e LinkedIn"
                imageUrl={config.seo.ogImage}
                onUpload={(file) =>
                  handleImagePick(file, (dataUrl) =>
                    setConfig({ ...config, seo: { ...config.seo, ogImage: dataUrl } }),
                  )
                }
              />
            </div>

            <section className="rounded-sm border border-white/10 bg-charcoal p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-gold-light">
                    Galeria de Operações Reais ({config.gallery.length} fotos)
                  </h2>
                  <p className="text-xs text-alabaster/65">
                    Carregue novas fotografias do seu telemóvel ou computador — são automaticamente comprimidas para carregamento rápido.
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 rounded-sm bg-gold px-4 py-2 text-xs font-bold text-obsidian hover:bg-gold-light cursor-pointer">
                  <Plus className="h-4 w-4" />
                  Adicionar Nova Foto
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      handleImagePick(file, (dataUrl) => {
                        const newItem: GalleryItem = {
                          id: `gal-${Date.now()}`,
                          title: 'Nova Operação WL Lagares',
                          category: 'contentores',
                          caption: 'Registo operacional em cais de carga.',
                          metricBadge: 'Operação Real',
                          image: dataUrl,
                        };
                        setConfig({ ...config, gallery: [newItem, ...config.gallery] });
                      });
                    }}
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {config.gallery.map((item, idx) => (
                  <div
                    key={item.id}
                    className="rounded-sm border border-white/10 bg-obsidian p-4 flex flex-col sm:flex-row gap-4"
                  >
                    <div className="w-full sm:w-40 shrink-0 space-y-2">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-32 w-full object-cover rounded-sm border border-white/10"
                      />
                      <label className="block text-center rounded-sm border border-white/20 px-2 py-1.5 text-[11px] font-medium text-alabaster hover:border-gold cursor-pointer">
                        Trocar Foto
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            handleImagePick(file, (dataUrl) => {
                              const next = [...config.gallery];
                              next[idx] = { ...next[idx], image: dataUrl };
                              setConfig({ ...config, gallery: next });
                            });
                          }}
                        />
                      </label>
                    </div>

                    <div className="flex-1 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <select
                          value={item.category}
                          onChange={(e) => {
                            const next = [...config.gallery];
                            next[idx] = {
                              ...next[idx],
                              category: e.target.value as GalleryItem['category'],
                            };
                            setConfig({ ...config, gallery: next });
                          }}
                          className="rounded-sm border border-white/15 bg-charcoal px-2.5 py-1 text-xs text-alabaster"
                        >
                          <option value="contentores">Contentores</option>
                          <option value="paletizacao">Paletização & Etiquetas</option>
                          <option value="equipa">Equipa em Cais</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => {
                            setConfig({
                              ...config,
                              gallery: config.gallery.filter((g) => g.id !== item.id),
                            });
                          }}
                          className="text-xs text-red-400 hover:text-red-300 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remover
                        </button>
                      </div>

                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) => {
                          const next = [...config.gallery];
                          next[idx] = { ...next[idx], title: e.target.value };
                          setConfig({ ...config, gallery: next });
                        }}
                        placeholder="Título"
                        className="w-full rounded-sm border border-white/15 bg-charcoal px-3 py-1.5 text-xs text-alabaster"
                      />
                      <input
                        type="text"
                        value={item.metricBadge}
                        onChange={(e) => {
                          const next = [...config.gallery];
                          next[idx] = { ...next[idx], metricBadge: e.target.value };
                          setConfig({ ...config, gallery: next });
                        }}
                        placeholder="Etiqueta (ex: Contentor 40')"
                        className="w-full rounded-sm border border-white/15 bg-charcoal px-3 py-1.5 text-xs text-gold-light"
                      />
                      <textarea
                        rows={2}
                        value={item.caption}
                        onChange={(e) => {
                          const next = [...config.gallery];
                          next[idx] = { ...next[idx], caption: e.target.value };
                          setConfig({ ...config, gallery: next });
                        }}
                        className="w-full rounded-sm border border-white/15 bg-charcoal px-3 py-1.5 text-xs text-alabaster/85"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* TAB 3: SERVIÇOS & TESTEMUNHOS */}
        {activeTab === 'servicos' && (
          <div className="space-y-8">
            <section className="rounded-sm border border-white/10 bg-charcoal p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-gold-light">
                  Serviços Apresentados
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    const code = String(config.services.length + 1).padStart(2, '0');
                    const item: ServiceItem = {
                      id: `srv-${Date.now()}`,
                      code,
                      shortTitle: 'Novo Serviço',
                      title: 'Novo Serviço Operacional',
                      summary: 'Resumo rápido do serviço.',
                      description: 'Descrição detalhada da operação.',
                      highlights: ['Equipa especializada', 'Horário flexível'],
                      billingModel: 'Sob consulta',
                      image: '/images/ops/contentor-cheio-estiva.jpg',
                      imageAlt: 'Operação WL Lagares',
                    };
                    setConfig({ ...config, services: [...config.services, item] });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-sm bg-gold px-3 py-2 text-xs font-bold text-obsidian cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Adicionar Serviço
                </button>
              </div>

              <div className="space-y-5">
                {config.services.map((srv, idx) => (
                  <div
                    key={srv.id}
                    className="rounded-sm border border-white/10 bg-obsidian p-5 grid grid-cols-1 lg:grid-cols-12 gap-5"
                  >
                    <div className="lg:col-span-3 space-y-2">
                      <img
                        src={srv.image}
                        alt={srv.title}
                        className="h-36 w-full object-cover rounded-sm border border-white/10"
                      />
                      <label className="block text-center rounded-sm border border-white/20 px-3 py-1.5 text-xs hover:border-gold cursor-pointer">
                        Alterar Foto do Serviço
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            handleImagePick(file, (dataUrl) => {
                              const next = [...config.services];
                              next[idx] = { ...next[idx], image: dataUrl };
                              setConfig({ ...config, services: next });
                            });
                          }}
                        />
                      </label>
                    </div>

                    <div className="lg:col-span-9 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-gold-light">
                          Serviço {srv.code}
                        </span>
                        {config.services.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setConfig({
                                ...config,
                                services: config.services.filter((s) => s.id !== srv.id),
                              })
                            }
                            className="text-xs text-red-400 hover:text-red-300 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Apagar
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <Field
                          label="Nome Curto (Menu)"
                          value={srv.shortTitle}
                          onChange={(v) => {
                            const next = [...config.services];
                            next[idx] = { ...next[idx], shortTitle: v };
                            setConfig({ ...config, services: next });
                          }}
                        />
                        <Field
                          label="Modelo de Contratação"
                          value={srv.billingModel}
                          onChange={(v) => {
                            const next = [...config.services];
                            next[idx] = { ...next[idx], billingModel: v };
                            setConfig({ ...config, services: next });
                          }}
                        />
                        <Field
                          label="Código"
                          value={srv.code}
                          onChange={(v) => {
                            const next = [...config.services];
                            next[idx] = { ...next[idx], code: v };
                            setConfig({ ...config, services: next });
                          }}
                        />
                      </div>

                      <Field
                        label="Título Completo"
                        value={srv.title}
                        onChange={(v) => {
                          const next = [...config.services];
                          next[idx] = { ...next[idx], title: v };
                          setConfig({ ...config, services: next });
                        }}
                      />

                      <TextAreaField
                        label="Resumo"
                        rows={2}
                        value={srv.summary}
                        onChange={(v) => {
                          const next = [...config.services];
                          next[idx] = { ...next[idx], summary: v };
                          setConfig({ ...config, services: next });
                        }}
                      />

                      <TextAreaField
                        label="Descrição Completa"
                        rows={2}
                        value={srv.description}
                        onChange={(v) => {
                          const next = [...config.services];
                          next[idx] = { ...next[idx], description: v };
                          setConfig({ ...config, services: next });
                        }}
                      />

                      <TextAreaField
                        label="Pontos Incluídos (1 por linha)"
                        rows={3}
                        value={srv.highlights.join('\n')}
                        onChange={(v) => {
                          const next = [...config.services];
                          next[idx] = {
                            ...next[idx],
                            highlights: v
                              .split('\n')
                              .map((l) => l.trim())
                              .filter(Boolean),
                          };
                          setConfig({ ...config, services: next });
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* TESTEMUNHOS */}
            <section className="rounded-sm border border-white/10 bg-charcoal p-6 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-lg font-bold text-gold-light">
                    Testemunhos de Clientes
                  </h2>
                  <p className="text-xs text-alabaster/65">
                    Personalize com depoimentos reais autorizados pelos seus clientes e parceiros.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const t: TestimonialItem = {
                      id: `test-${Date.now()}`,
                      quote: 'Serviço rápido e equipa muito organizada na descarga.',
                      author: 'Nome do Cliente',
                      role: 'Responsável de Logística',
                      company: 'Empresa Parceira',
                      location: 'Carregado',
                      serviceTag: 'Contentores',
                    };
                    setConfig({ ...config, testimonials: [...config.testimonials, t] });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-sm bg-gold px-3 py-2 text-xs font-bold text-obsidian cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Adicionar Testemunho
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {config.testimonials.map((t, idx) => (
                  <div key={t.id} className="rounded-sm border border-white/10 bg-obsidian p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-semibold text-gold-light">
                        Testemunho #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setConfig({
                            ...config,
                            testimonials: config.testimonials.filter((x) => x.id !== t.id),
                          })
                        }
                        className="text-xs text-red-400 hover:text-red-300 cursor-pointer"
                      >
                        Remover
                      </button>
                    </div>
                    <TextAreaField
                      label="Depoimento"
                      rows={3}
                      value={t.quote}
                      onChange={(v) => {
                        const next = [...config.testimonials];
                        next[idx] = { ...next[idx], quote: v };
                        setConfig({ ...config, testimonials: next });
                      }}
                    />
                    <div className="grid grid-cols-2 gap-2.5">
                      <Field
                        label="Autor"
                        value={t.author}
                        onChange={(v) => {
                          const next = [...config.testimonials];
                          next[idx] = { ...next[idx], author: v };
                          setConfig({ ...config, testimonials: next });
                        }}
                      />
                      <Field
                        label="Cargo"
                        value={t.role}
                        onChange={(v) => {
                          const next = [...config.testimonials];
                          next[idx] = { ...next[idx], role: v };
                          setConfig({ ...config, testimonials: next });
                        }}
                      />
                      <Field
                        label="Empresa / Setor"
                        value={t.company}
                        onChange={(v) => {
                          const next = [...config.testimonials];
                          next[idx] = { ...next[idx], company: v };
                          setConfig({ ...config, testimonials: next });
                        }}
                      />
                      <Field
                        label="Localidade"
                        value={t.location}
                        onChange={(v) => {
                          const next = [...config.testimonials];
                          next[idx] = { ...next[idx], location: v };
                          setConfig({ ...config, testimonials: next });
                        }}
                      />
                    </div>
                    <Field
                      label="Etiqueta de Serviço"
                      value={t.serviceTag}
                      onChange={(v) => {
                        const next = [...config.testimonials];
                        next[idx] = { ...next[idx], serviceTag: v };
                        setConfig({ ...config, testimonials: next });
                      }}
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* TAB 4: SEO, FACEBOOK PIXEL & DIVULGAÇÃO ORGÂNICA */}
        {activeTab === 'seo' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <section className="lg:col-span-7 rounded-sm border border-white/10 bg-charcoal p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-gold-light">
                SEO On-Page & Indexação Google (wlagares.pt)
              </h2>

              <Field
                label="URL Canónico Principal"
                value={config.seo.siteUrl}
                onChange={(v) => setConfig({ ...config, seo: { ...config.seo, siteUrl: v } })}
              />

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-alabaster/80 font-medium">Meta Title (Recomendado: 50–65 caracteres)</span>
                  <span
                    className={
                      config.seo.metaTitle.length > 65 ? 'text-amber-400' : 'text-emerald-400'
                    }
                  >
                    {config.seo.metaTitle.length} caracteres
                  </span>
                </div>
                <input
                  type="text"
                  value={config.seo.metaTitle}
                  onChange={(e) =>
                    setConfig({ ...config, seo: { ...config.seo, metaTitle: e.target.value } })
                  }
                  className="w-full rounded-sm border border-white/15 bg-obsidian px-3.5 py-2 text-sm text-alabaster focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-alabaster/80 font-medium">
                    Meta Description (Recomendado: 120–160 caracteres)
                  </span>
                  <span
                    className={
                      config.seo.metaDescription.length > 165 ? 'text-amber-400' : 'text-emerald-400'
                    }
                  >
                    {config.seo.metaDescription.length} caracteres
                  </span>
                </div>
                <textarea
                  rows={3}
                  value={config.seo.metaDescription}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      seo: { ...config.seo, metaDescription: e.target.value },
                    })
                  }
                  className="w-full rounded-sm border border-white/15 bg-obsidian px-3.5 py-2 text-sm text-alabaster focus:border-gold focus:outline-none"
                />
              </div>

              <TextAreaField
                label="Palavras-chave SEO (separadas por vírgula)"
                rows={2}
                value={config.seo.metaKeywords}
                onChange={(v) => setConfig({ ...config, seo: { ...config.seo, metaKeywords: v } })}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field
                  label="Título Partilha Social (OG Title)"
                  value={config.seo.ogTitle}
                  onChange={(v) => setConfig({ ...config, seo: { ...config.seo, ogTitle: v } })}
                />
                <Field
                  label="Google Search Console Verification"
                  placeholder="Código meta content=..."
                  value={config.seo.googleSiteVerification}
                  onChange={(v) =>
                    setConfig({ ...config, seo: { ...config.seo, googleSiteVerification: v } })
                  }
                />
              </div>

              <TextAreaField
                label="Descrição Partilha Social (OG Description)"
                rows={2}
                value={config.seo.ogDescription}
                onChange={(v) =>
                  setConfig({ ...config, seo: { ...config.seo, ogDescription: v } })
                }
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field
                  label="Schema.org Tipo de Negócio"
                  value={config.seo.businessTypeSchema}
                  onChange={(v) =>
                    setConfig({ ...config, seo: { ...config.seo, businessTypeSchema: v } })
                  }
                />
                <Field
                  label="Schema.org Área Servida"
                  value={config.seo.serviceAreaSchema}
                  onChange={(v) =>
                    setConfig({ ...config, seo: { ...config.seo, serviceAreaSchema: v } })
                  }
                />
              </div>

              <label className="flex items-center gap-2.5 text-xs text-alabaster pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.seo.robotsIndex}
                  onChange={(e) =>
                    setConfig({ ...config, seo: { ...config.seo, robotsIndex: e.target.checked } })
                  }
                  className="accent-gold h-4 w-4"
                />
                Permitir indexação no Google e motores de pesquisa (`index, follow`)
              </label>
            </section>

            {/* Right Column: Facebook Pixel + GA4 + Live Preview + UTM */}
            <div className="lg:col-span-5 space-y-6">
              <section className="rounded-sm border border-gold/30 bg-charcoal p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-gold-light">
                  Facebook Pixel & Métricas (GA4 / GTM)
                </h2>
                <p className="text-xs text-alabaster/70 leading-relaxed">
                  Quando ativo, o site dispara automaticamente <code>PageView</code> ao carregar e
                  eventos <code>Lead</code> / <code>Contact</code> nos cliques em WhatsApp, Telefone
                  e Simulador.
                </p>

                <Field
                  label="Facebook / Meta Pixel ID (apenas números)"
                  placeholder="Ex.: 123456789012345"
                  value={config.seo.facebookPixelId}
                  onChange={(v) =>
                    setConfig({ ...config, seo: { ...config.seo, facebookPixelId: v } })
                  }
                />

                <label className="flex items-center gap-2.5 text-xs font-medium text-alabaster cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.seo.facebookPixelEnabled}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        seo: { ...config.seo, facebookPixelEnabled: e.target.checked },
                      })
                    }
                    className="accent-gold h-4 w-4"
                  />
                  Ativar Meta / Facebook Pixel no site público
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/10">
                  <Field
                    label="Google Analytics 4 (G-...)"
                    placeholder="G-XXXXXXXXXX"
                    value={config.seo.googleAnalyticsId}
                    onChange={(v) =>
                      setConfig({ ...config, seo: { ...config.seo, googleAnalyticsId: v } })
                    }
                  />
                  <Field
                    label="Google Tag Manager (GTM-...)"
                    placeholder="GTM-XXXXXXX"
                    value={config.seo.googleTagManagerId}
                    onChange={(v) =>
                      setConfig({ ...config, seo: { ...config.seo, googleTagManagerId: v } })
                    }
                  />
                </div>
              </section>

              {/* Google SERP Preview */}
              <section className="rounded-sm border border-white/10 bg-white text-ink p-5 space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
                  <Eye className="h-3.5 w-3.5" />
                  Pré-visualização no Google (Orgânico)
                </p>
                <p className="text-xs text-emerald-800 truncate">{config.seo.siteUrl}</p>
                <p className="text-base font-semibold text-blue-800 leading-snug">
                  {config.seo.metaTitle}
                </p>
                <p className="text-xs text-stone-600 line-clamp-2">{config.seo.metaDescription}</p>
              </section>

              {/* UTM Builder */}
              <section className="rounded-sm border border-white/10 bg-charcoal p-5 space-y-3">
                <h3 className="font-display text-sm font-bold text-gold-light">
                  Gerador de Links UTM (Divulgação Orgânica)
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  <Field label="Origem" value={utmSource} onChange={setUtmSource} />
                  <Field label="Meio" value={utmMedium} onChange={setUtmMedium} />
                  <Field label="Campanha" value={utmCampaign} onChange={setUtmCampaign} />
                </div>
                <div className="flex items-center gap-2 rounded-sm border border-white/15 bg-obsidian p-2.5 text-[11px] text-alabaster/80 break-all">
                  <span className="flex-1">{generatedUtmUrl}</span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(generatedUtmUrl);
                      setCopiedUtm(true);
                      setTimeout(() => setCopiedUtm(false), 2000);
                    }}
                    className="shrink-0 rounded-sm bg-gold px-2.5 py-1.5 font-bold text-obsidian cursor-pointer"
                  >
                    {copiedUtm ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </section>
            </div>
          </div>
        )}

        {/* TAB 5: REDES SOCIAIS */}
        {activeTab === 'redes' && (
          <section className="max-w-3xl rounded-sm border border-white/10 bg-charcoal p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-gold-light">
              Redes Sociais & Canais de Divulgação Orgânica
            </h2>
            <p className="text-xs text-alabaster/70">
              Preencha os endereços completos (https://...) dos perfis ativos. Os ícones aparecem automaticamente no rodapé do site e no Schema.org do Google.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field
                label="Número WhatsApp Business (com código 351)"
                value={config.social.whatsappNumber}
                onChange={(v) =>
                  setConfig({ ...config, social: { ...config.social, whatsappNumber: v } })
                }
              />
              <Field
                label="Ficha Google Business Profile / Maps"
                placeholder="https://maps.google.com/..."
                value={config.social.googleBusinessUrl}
                onChange={(v) =>
                  setConfig({ ...config, social: { ...config.social, googleBusinessUrl: v } })
                }
              />
            </div>

            <TextAreaField
              label="Mensagem Automática do Botão WhatsApp"
              rows={2}
              value={config.social.whatsappDefaultMessage}
              onChange={(v) =>
                setConfig({ ...config, social: { ...config.social, whatsappDefaultMessage: v } })
              }
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field
                label="Página Facebook"
                placeholder="https://facebook.com/wlagares"
                value={config.social.facebookUrl}
                onChange={(v) =>
                  setConfig({ ...config, social: { ...config.social, facebookUrl: v } })
                }
              />
              <Field
                label="Perfil Instagram"
                placeholder="https://instagram.com/wlagares"
                value={config.social.instagramUrl}
                onChange={(v) =>
                  setConfig({ ...config, social: { ...config.social, instagramUrl: v } })
                }
              />
              <Field
                label="Página LinkedIn (B2B)"
                placeholder="https://linkedin.com/company/wlagares"
                value={config.social.linkedinUrl}
                onChange={(v) =>
                  setConfig({ ...config, social: { ...config.social, linkedinUrl: v } })
                }
              />
              <Field
                label="TikTok"
                placeholder="https://tiktok.com/@wlagares"
                value={config.social.tiktokUrl}
                onChange={(v) =>
                  setConfig({ ...config, social: { ...config.social, tiktokUrl: v } })
                }
              />
            </div>
          </section>
        )}

        {/* TAB 6: PUBLICAR NO GITHUB & SEGURANÇA */}
        {activeTab === 'publicar' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="rounded-sm border border-gold/35 bg-charcoal p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-gold-light">
                Publicação Direta no GitHub Pages (wlagares.pt)
              </h2>
              <p className="text-xs text-alabaster/75 leading-relaxed">
                Como o alojamento é no GitHub, ao clicar em <strong>Publicar Agora</strong> este
                painel envia as novas fotos e o ficheiro <code>public/data/site-config.json</code>{' '}
                diretamente para o seu repositório GitHub, atualizando automaticamente o site para
                todos os visitantes. O token fica guardado apenas no seu navegador.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <Field
                    label="Repositório GitHub (utilizador/repositorio)"
                    placeholder="ex.: wlagares/wlagares"
                    value={ghSettings.ownerRepo}
                    onChange={(v) => setGhSettings({ ...ghSettings, ownerRepo: v })}
                  />
                </div>
                <Field
                  label="Branch"
                  placeholder="main"
                  value={ghSettings.branch}
                  onChange={(v) => setGhSettings({ ...ghSettings, branch: v })}
                />
              </div>

              <Field
                label="GitHub Personal Access Token (Contents: Read & Write)"
                type="password"
                placeholder="github_pat_..."
                value={ghSettings.token}
                onChange={(v) => setGhSettings({ ...ghSettings, token: v })}
              />

              {publishLog && (
                <div className="rounded-sm border border-gold/30 bg-obsidian px-3.5 py-2.5 text-xs text-gold-light">
                  {publishLog}
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  disabled={publishing}
                  onClick={handlePublishGitHub}
                  className="inline-flex items-center gap-2 rounded-sm bg-gold px-5 py-3 text-xs font-bold uppercase tracking-wider text-obsidian hover:bg-gold-light disabled:opacity-50 cursor-pointer"
                >
                  <UploadCloud className="h-4 w-4" />
                  {publishing ? 'A publicar...' : 'Publicar Agora no GitHub'}
                </button>
              </div>

              <div className="border-t border-white/10 pt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-white/20 px-3 py-2 text-xs hover:border-gold cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5 text-gold" />
                  Exportar Backup JSON
                </button>

                <label className="inline-flex items-center gap-1.5 rounded-sm border border-white/20 px-3 py-2 text-xs hover:border-gold cursor-pointer">
                  Importar JSON
                  <input
                    type="file"
                    accept="application/json"
                    className="hidden"
                    onChange={(e) => handleImportJson(e.target.files?.[0])}
                  />
                </label>

                <button
                  type="button"
                  onClick={() => {
                    clearLocalOverride();
                    loadPublishedSiteConfig().then(({ config: c, source }) => {
                      setConfig(c);
                      setSourceState(source);
                    });
                    notify('ok', 'Rascunho local descartado.');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-red-500/30 px-3 py-2 text-xs text-red-300 hover:bg-red-950/40 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Descartar Rascunho Local
                </button>
              </div>
            </section>

            {/* Credenciais User & Pass */}
            <section className="rounded-sm border border-white/10 bg-charcoal p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-gold-light">
                Alterar Utilizador & Palavra-passe (/dash-admin)
              </h2>
              <p className="text-xs text-alabaster/70">
                A palavra-passe é protegida por hash criptográfico SHA-256 antes de ser guardada.
                Após alterar aqui, publique no GitHub para manter a nova palavra-passe no site.
              </p>

              <form onSubmit={handleUpdateCredentials} className="space-y-4">
                <Field
                  label="Utilizador de Acesso"
                  value={newUsername}
                  onChange={setNewUsername}
                />
                <Field
                  label="Nova Palavra-passe (deixe vazio para manter a atual)"
                  type="password"
                  value={newPassword}
                  onChange={setNewPassword}
                />
                <Field
                  label="Confirmar Nova Palavra-passe"
                  type="password"
                  value={confirmPassword}
                  onChange={setConfirmPassword}
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-sm border border-gold bg-gold/15 px-4 py-2.5 text-xs font-bold text-gold-light hover:bg-gold hover:text-obsidian transition cursor-pointer"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Atualizar Credenciais
                </button>
              </form>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

interface FieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}

function Field({ label, value, onChange, placeholder, type = 'text' }: FieldProps) {
  return (
    <div>
      <label className="block text-xs font-medium text-alabaster/80 mb-1">{label}</label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-sm border border-white/15 bg-obsidian px-3 py-2 text-sm text-alabaster placeholder:text-white/30 focus:border-gold focus:outline-none"
      />
    </div>
  );
}

interface TextAreaFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
}

function TextAreaField({ label, value, onChange, rows = 3 }: TextAreaFieldProps) {
  return (
    <div>
      <label className="block text-xs font-medium text-alabaster/80 mb-1">{label}</label>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-sm border border-white/15 bg-obsidian px-3 py-2 text-sm text-alabaster focus:border-gold focus:outline-none"
      />
    </div>
  );
}

interface ImageUploaderCardProps {
  title: string;
  subtitle: string;
  imageUrl: string;
  onUpload: (file: File | undefined) => void;
}

function ImageUploaderCard({ title, subtitle, imageUrl, onUpload }: ImageUploaderCardProps) {
  return (
    <div className="rounded-sm border border-white/10 bg-charcoal p-5 space-y-3">
      <div>
        <h3 className="font-display text-sm font-bold text-gold-light">{title}</h3>
        <p className="text-[11px] text-alabaster/60 mt-0.5">{subtitle}</p>
      </div>
      <div className="h-36 w-full rounded-sm border border-white/10 bg-obsidian overflow-hidden flex items-center justify-center">
        <img src={imageUrl} alt={title} className="h-full w-full object-contain" />
      </div>
      <label className="block text-center rounded-sm border border-gold/40 bg-gold/10 px-3 py-2 text-xs font-semibold text-gold-light hover:bg-gold hover:text-obsidian transition cursor-pointer">
        Carregar Nova Imagem
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => onUpload(e.target.files?.[0])}
        />
      </label>
    </div>
  );
}

export default AdminApp;
