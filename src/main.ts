import './styles.css';
import { ICONS } from './icons';
import { syncGlassRefractionFilters } from './glass-refraction';
import type { Lang, ScopeEntry, Theme } from './types';
import {
  DOC_PAGES,
  ORDERED_DOC_IDS,
  SCOPES,
  SIDEBAR_GROUPS,
  UI_TEXT,
  getDocPage,
} from './data';

interface SearchResult {
  kind: 'doc' | 'scope';
  pageId: string;
  sectionId?: string;
  title: string;
  meta: string;
  icon: keyof typeof ICONS;
}

class HyperChangerDocsApp {
  private lang: Lang = 'zh';
  private theme: Theme = 'light';
  private currentPageId: string = 'home';
  private drawerOpen = false;
  private searchOpen = false;
  private searchQuery = '';
  private searchSelectedIdx = 0;
  private scopeCategory: 'all' | ScopeEntry['category'] = 'all';
  private scopeQuery = '';
  private activeTocId = '';
  private observer: IntersectionObserver | null = null;

  constructor() {
    this.initPreferences();
    this.parseHash();
    this.bindGlobalEvents();
    this.render();
  }

  private initPreferences(): void {
    try {
      const savedTheme = localStorage.getItem('hc-theme');
      if (savedTheme === 'light' || savedTheme === 'dark') {
        this.theme = savedTheme;
      } else {
        this.theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      }
      const savedLang = localStorage.getItem('hc-lang');
      if (savedLang === 'zh' || savedLang === 'en') {
        this.lang = savedLang;
      }
    } catch {
      // Ignore storage failures in restricted contexts.
    }
    this.applyThemeAndLang();
  }

  private applyThemeAndLang(): void {
    document.documentElement.setAttribute('data-theme', this.theme);
    document.documentElement.setAttribute('lang', this.lang === 'zh' ? 'zh-CN' : 'en');
    const page = this.currentPageId === 'home' ? null : getDocPage(this.currentPageId);
    document.title = page
      ? `${page.title[this.lang]} · ${UI_TEXT.brand}`
      : `${UI_TEXT.brand} · ${this.lang === 'zh' ? 'HyperOS 4 技术文档' : 'HyperOS 4 Documentation'}`;
  }

  private parseHash(): void {
    const raw = window.location.hash.replace(/^#\/?/, '');
    if (!raw) {
      this.currentPageId = 'home';
      return;
    }
    const [pageId, sectionId] = raw.split('#');
    if (pageId && getDocPage(pageId)) {
      this.currentPageId = pageId;
      if (sectionId) {
        requestAnimationFrame(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        });
      }
    } else {
      this.currentPageId = 'home';
    }
  }

  private navigate(pageId: string, sectionId?: string): void {
    const targetHash = pageId === 'home' ? '#/' : sectionId ? `#/${pageId}#${sectionId}` : `#/${pageId}`;
    const pageChanged = this.currentPageId !== pageId;
    this.currentPageId = pageId;
    this.drawerOpen = false;
    this.searchOpen = false;

    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }

    if (pageChanged) {
      this.renderMainContent(true);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    } else {
      this.syncOverlays();
    }

    if (sectionId) {
      requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }

  private toggleTheme(): void {
    this.theme = this.theme === 'light' ? 'dark' : 'light';
    try {
      localStorage.setItem('hc-theme', this.theme);
    } catch {
      // Ignore storage error
    }
    this.applyThemeAndLang();
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) {
      btn.innerHTML = this.theme === 'light' ? ICONS.darkMode : ICONS.lightMode;
      btn.setAttribute(
        'aria-label',
        this.theme === 'light'
          ? this.lang === 'zh'
            ? '切换到深色模式'
            : 'Switch to dark mode'
          : this.lang === 'zh'
          ? '切换到浅色模式'
          : 'Switch to light mode',
      );
    }
  }

  private toggleLang(): void {
    this.lang = this.lang === 'zh' ? 'en' : 'zh';
    try {
      localStorage.setItem('hc-lang', this.lang);
    } catch {
      // Ignore storage error
    }
    this.applyThemeAndLang();
    this.render();
  }

  private bindGlobalEvents(): void {
    window.addEventListener('hashchange', () => {
      this.parseHash();
      this.renderMainContent(true);
    });

    window.addEventListener(
      'scroll',
      () => {
        const topbar = document.querySelector('.topbar');
        if (topbar) {
          topbar.classList.toggle('is-scrolled', window.scrollY > 12);
        }
      },
      { passive: true },
    );

    // Keyboard shortcuts for Search Overlay
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.openSearch();
        return;
      }
      if (e.key === 'Escape') {
        if (this.searchOpen) {
          this.searchOpen = false;
          this.syncOverlays();
        } else if (this.drawerOpen) {
          this.drawerOpen = false;
          this.syncOverlays();
        }
        return;
      }
      if (this.searchOpen) {
        const results = this.getSearchResults();
        if (e.key === 'ArrowDown' && results.length) {
          e.preventDefault();
          this.searchSelectedIdx = (this.searchSelectedIdx + 1) % results.length;
          this.renderSearchResults();
        } else if (e.key === 'ArrowUp' && results.length) {
          e.preventDefault();
          this.searchSelectedIdx = (this.searchSelectedIdx - 1 + results.length) % results.length;
          this.renderSearchResults();
        } else if (e.key === 'Enter' && results[this.searchSelectedIdx]) {
          e.preventDefault();
          const chosen = results[this.searchSelectedIdx];
          this.navigate(chosen.pageId, chosen.sectionId);
        }
      }
    });

    // HyperOS 4 Soft Light Glass Touch Press Radial Diffusion
    document.addEventListener('pointerdown', (e) => {
      const target = (e.target as HTMLElement | null)?.closest('.glass-press') as HTMLElement | null;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      target.style.setProperty('--px', `${x}px`);
      target.style.setProperty('--py', `${y}px`);
      target.classList.remove('press-ripple');
      void target.offsetWidth;
      target.classList.add('is-pressing', 'press-ripple');
    });

    const releasePress = () => {
      document.querySelectorAll('.glass-press.is-pressing').forEach((el) => {
        el.classList.remove('is-pressing');
      });
    };
    document.addEventListener('pointerup', releasePress);
    document.addEventListener('pointercancel', releasePress);

    // Delegated click handlers
    document.addEventListener('click', (e) => {
      const el = e.target as HTMLElement | null;
      if (!el) return;

      const navBtn = el.closest('[data-nav-page]') as HTMLElement | null;
      if (navBtn) {
        e.preventDefault();
        const pageId = navBtn.getAttribute('data-nav-page') || 'home';
        const secId = navBtn.getAttribute('data-nav-section') || undefined;
        this.navigate(pageId, secId);
        return;
      }

      if (el.closest('#theme-toggle-btn')) {
        this.toggleTheme();
        return;
      }

      if (el.closest('#lang-toggle-btn')) {
        this.toggleLang();
        return;
      }

      if (el.closest('#search-open-btn')) {
        this.openSearch();
        return;
      }

      if (el.closest('#search-close-btn') || el.id === 'search-overlay') {
        this.searchOpen = false;
        this.syncOverlays();
        return;
      }

      if (el.closest('#mobile-menu-btn')) {
        this.drawerOpen = true;
        this.syncOverlays();
        return;
      }

      if (el.closest('#drawer-close-btn') || el.id === 'drawer-overlay') {
        this.drawerOpen = false;
        this.syncOverlays();
        return;
      }

      const copyBtn = el.closest('[data-copy-target]') as HTMLButtonElement | null;
      if (copyBtn) {
        const pre = copyBtn.closest('.code-block')?.querySelector('pre');
        if (pre) {
          navigator.clipboard?.writeText(pre.textContent || '').then(() => {
            copyBtn.innerHTML = `${ICONS.check} ${UI_TEXT.copy.done[this.lang]}`;
            window.setTimeout(() => {
              copyBtn.innerHTML = `${ICONS.copy} ${UI_TEXT.copy.idle[this.lang]}`;
            }, 1600);
          });
        }
        return;
      }

      const segBtn = el.closest('[data-scope-cat]') as HTMLElement | null;
      if (segBtn) {
        this.scopeCategory = (segBtn.getAttribute('data-scope-cat') || 'all') as
          | 'all'
          | ScopeEntry['category'];
        this.renderScopeExplorer();
      }
    });
  }

  private openSearch(): void {
    this.searchOpen = true;
    this.searchSelectedIdx = 0;
    this.syncOverlays();
    requestAnimationFrame(() => {
      const input = document.getElementById('search-input') as HTMLInputElement | null;
      input?.focus();
      input?.select();
    });
  }

  private syncOverlays(): void {
    document.getElementById('drawer-overlay')?.classList.toggle('is-open', this.drawerOpen);
    document.getElementById('mobile-drawer')?.classList.toggle('is-open', this.drawerOpen);
    document.getElementById('search-overlay')?.classList.toggle('is-open', this.searchOpen);
  }

  private getSearchResults(): SearchResult[] {
    const q = this.searchQuery.trim().toLowerCase();
    const results: SearchResult[] = [];

    for (const page of DOC_PAGES) {
      const title = page.title[this.lang];
      const desc = page.description[this.lang];
      if (!q || title.toLowerCase().includes(q) || desc.toLowerCase().includes(q)) {
        results.push({
          kind: 'doc',
          pageId: page.id,
          title,
          meta: desc,
          icon: page.icon,
        });
      }
      if (q) {
        for (const sec of page.sections) {
          const secTitle = sec.title[this.lang];
          const plain = sec.html[this.lang].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
          if (secTitle.toLowerCase().includes(q) || plain.toLowerCase().includes(q)) {
            results.push({
              kind: 'doc',
              pageId: page.id,
              sectionId: sec.id,
              title: `${title} · ${secTitle}`,
              meta: plain.slice(0, 110).trim(),
              icon: page.icon,
            });
          }
        }
      }
    }

    if (q) {
      for (const sc of SCOPES) {
        if (
          sc.pkg.toLowerCase().includes(q) ||
          sc.name.zh.toLowerCase().includes(q) ||
          sc.name.en.toLowerCase().includes(q) ||
          sc.summary[this.lang].toLowerCase().includes(q)
        ) {
          results.push({
            kind: 'scope',
            pageId: 'scopes',
            sectionId: 'scope-explorer',
            title: `${sc.name[this.lang]} (${sc.pkg})`,
            meta: `${UI_TEXT.search.scopeTag[this.lang]} · ${sc.summary[this.lang]}`,
            icon: 'layers',
          });
        }
      }
    }

    return results.slice(0, 14);
  }

  private renderSearchResults(): void {
    const container = document.getElementById('search-results');
    if (!container) return;
    const results = this.getSearchResults();
    if (this.searchSelectedIdx >= results.length) this.searchSelectedIdx = 0;

    if (!results.length) {
      container.innerHTML = `<div class="search-empty">${UI_TEXT.search.empty[this.lang]}</div>`;
      return;
    }

    container.innerHTML = results
      .map(
        (r, idx) => `
        <button class="search-item glass-press ${idx === this.searchSelectedIdx ? 'is-selected' : ''}"
          data-nav-page="${r.pageId}" ${r.sectionId ? `data-nav-section="${r.sectionId}"` : ''}>
          <span class="search-item-icon">${ICONS[r.icon]}</span>
          <span>
            <div class="search-item-title">${this.escapeHtml(r.title)}</div>
            <div class="search-item-meta">${this.escapeHtml(r.meta)}</div>
          </span>
        </button>
      `,
      )
      .join('');
  }

  private renderScopeExplorer(): void {
    const mount = document.getElementById('scope-explorer-mount');
    if (!mount) return;

    const cats: Array<{ id: 'all' | ScopeEntry['category']; label: string }> = [
      { id: 'all', label: UI_TEXT.scopeFilter.all[this.lang] },
      { id: 'core', label: UI_TEXT.scopeFilter.core[this.lang] },
      { id: 'appearance', label: UI_TEXT.scopeFilter.appearance[this.lang] },
      { id: 'system_app', label: UI_TEXT.scopeFilter.system_app[this.lang] },
      { id: 'media', label: UI_TEXT.scopeFilter.media[this.lang] },
      { id: 'nav_app', label: UI_TEXT.scopeFilter.nav_app[this.lang] },
      { id: 'experimental', label: UI_TEXT.scopeFilter.experimental[this.lang] },
    ];

    const q = this.scopeQuery.trim().toLowerCase();
    const filtered = SCOPES.filter((sc) => {
      if (this.scopeCategory !== 'all' && sc.category !== this.scopeCategory) return false;
      if (!q) return true;
      return (
        sc.pkg.toLowerCase().includes(q) ||
        sc.name.zh.toLowerCase().includes(q) ||
        sc.name.en.toLowerCase().includes(q) ||
        sc.summary[this.lang].toLowerCase().includes(q)
      );
    });

    const rows = filtered
      .map(
        (sc) => `
        <tr>
          <td><strong>${this.escapeHtml(sc.name[this.lang])}</strong></td>
          <td><code>${this.escapeHtml(sc.pkg)}</code></td>
          <td>${this.escapeHtml(sc.summary[this.lang])}</td>
        </tr>
      `,
      )
      .join('');

    mount.innerHTML = `
      <div class="scope-controls">
        <div class="segmented" role="tablist">
          ${cats
            .map(
              (c) => `
            <button type="button" class="segmented-btn ${this.scopeCategory === c.id ? 'is-active' : ''}" data-scope-cat="${c.id}">
              ${c.label}
            </button>
          `,
            )
            .join('')}
        </div>
        <input
          id="scope-filter-input"
          class="scope-filter-input"
          type="search"
          value="${this.escapeHtml(this.scopeQuery)}"
          placeholder="${UI_TEXT.scopeFilter.placeholder[this.lang]}"
        />
      </div>
      <div class="table-wrap">
        <table class="doc-table">
          <thead>
            <tr>
              <th>${UI_TEXT.scopeFilter.colName[this.lang]}</th>
              <th>${UI_TEXT.scopeFilter.colPkg[this.lang]}</th>
              <th>${UI_TEXT.scopeFilter.colDesc[this.lang]}</th>
            </tr>
          </thead>
          <tbody>
            ${
              rows ||
              `<tr><td colspan="3" style="text-align:center;color:var(--text-muted);">${UI_TEXT.search.empty[this.lang]}</td></tr>`
            }
          </tbody>
        </table>
      </div>
    `;

    const input = document.getElementById('scope-filter-input') as HTMLInputElement | null;
    if (input) {
      input.addEventListener('input', () => {
        this.scopeQuery = input.value;
        const caret = input.selectionStart ?? input.value.length;
        this.renderScopeExplorer();
        const nextInput = document.getElementById('scope-filter-input') as HTMLInputElement | null;
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(caret, caret);
        }
      });
    }
  }

  private renderSidebarHtml(): string {
    return SIDEBAR_GROUPS.map((group) => {
      const items = group.pageIds
        .map((id) => {
          const p = getDocPage(id);
          if (!p) return '';
          return `
            <button class="sidebar-item glass-press ${this.currentPageId === p.id ? 'is-active' : ''}" data-nav-page="${p.id}">
              ${ICONS[p.icon]}
              <span>${p.title[this.lang]}</span>
            </button>
          `;
        })
        .join('');
      return `
        <div class="sidebar-group">
          <div class="sidebar-group-title">${group.title[this.lang]}</div>
          ${items}
        </div>
      `;
    }).join('');
  }

  private renderHomeView(): string {
    const quickTiles: Array<{ pageId: string; icon: keyof typeof ICONS; title: string; sub: string }> = [
      {
        pageId: 'features-systemui',
        icon: 'controlCenter',
        title: this.lang === 'zh' ? '系统界面与锁屏' : 'System UI & Lock Screen',
        sub: 'com.android.systemui',
      },
      {
        pageId: 'features-launcher',
        icon: 'homeScreen',
        title: this.lang === 'zh' ? 'Rust 桌面与 Dock' : 'Rust Launcher & Dock',
        sub: 'com.miui.home',
      },
      {
        pageId: 'features-settings',
        icon: 'settings',
        title: this.lang === 'zh' ? '系统设置与背屏' : 'Settings & Rear Screen',
        sub: 'com.android.settings',
      },
      {
        pageId: 'features-navigation',
        icon: 'widget',
        title: this.lang === 'zh' ? '22 款应用底部导航' : '22-App Bottom Navigation',
        sub: 'GlassNavigationBar',
      },
    ];

    const hubCards: Array<{ pageId: string; icon: keyof typeof ICONS; title: string; desc: string }> = [
      {
        pageId: 'quick-start',
        icon: 'book',
        title: this.lang === 'zh' ? '快速开始' : 'Quick Start',
        desc:
          this.lang === 'zh'
            ? 'HyperOS 4 (Android 17) 环境要求、Vector / LSPosed 激活流程与安全启动须知。'
            : 'HyperOS 4 (Android 17) requirements, Vector / LSPosed setup, and safe activation steps.',
      },
      {
        pageId: 'scopes',
        icon: 'layers',
        title: this.lang === 'zh' ? '58 个作用域速查' : '58-Scope Directory',
        desc:
          this.lang === 'zh'
            ? '按核心系统、外观、媒体、底部导航与实验性分类检索全部 scope.list 包名。'
            : 'Filter and search every scope.list package across core, appearance, media, and navigation.',
      },
      {
        pageId: 'tutorials',
        icon: 'tune',
        title: this.lang === 'zh' ? '使用教程与预设' : 'Tutorials & Presets',
        desc:
          this.lang === 'zh'
            ? '柔光玻璃与清透磨砂预设二维码分享、自定义时钟字体、本地 OCR 与日志导出。'
            : 'Soft Glass & Clear Frost QR presets, custom clock fonts, local OCR, and log exports.',
      },
      {
        pageId: 'build',
        icon: 'update',
        title: this.lang === 'zh' ? '从源码构建' : 'Build from Source',
        desc:
          this.lang === 'zh'
            ? 'JDK 21、Android SDK 37、NDK r30 路径映射与 Debug / Release 签名编译命令。'
            : 'JDK 21, Android SDK 37, NDK r30 linking, and Debug / Release signing commands.',
      },
      {
        pageId: 'user-agreement',
        icon: 'security',
        title: this.lang === 'zh' ? '协议、隐私与开源' : 'Agreements & AGPL-3.0',
        desc:
          this.lang === 'zh'
            ? '完整用户协议、隐私政策、免责声明以及 GNU AGPL-3.0 组合分发与上游致谢。'
            : 'User Agreement, Privacy Policy, Disclaimer, GNU AGPL-3.0 terms, and upstream credits.',
      },
      {
        pageId: 'faq',
        icon: 'help',
        title: this.lang === 'zh' ? '常见问题 Q&A' : 'FAQ & Troubleshooting',
        desc:
          this.lang === 'zh'
            ? 'Dock 不显示、热重载状态、iOS 通知中心壁纸、SystemUI 崩溃恢复与反馈规范。'
            : 'Dock setup, hot reload status, iOS shade wallpaper, crash recovery, and issue guidelines.',
      },
    ];

    return `
      <div class="home-view">
        <header class="home-header">
          <img class="home-logo" src="./ic_hyperchanger.png" alt="HyperChanger" width="76" height="76" />
          <h1 class="home-title">${UI_TEXT.brand}</h1>
          <p class="home-subtitle">${UI_TEXT.home.subtitle[this.lang]}</p>
          <div class="home-actions">
            <button class="btn-primary glass-press" data-nav-page="quick-start">
              ${ICONS.book}
              <span>${UI_TEXT.home.primaryCta[this.lang]}</span>
            </button>
            <a class="btn-glass glass-panel glass-press" href="https://github.com/ColdP/HyperChanger/releases" target="_blank" rel="noopener">
              ${ICONS.download}
              <span>${UI_TEXT.home.secondaryCta[this.lang]}</span>
            </a>
          </div>
        </header>

        <section class="glass-showcase" aria-label="Soft Light Glass Scope Hub">
          <div class="glass-tile glass-panel glass-press">
            <h2>${UI_TEXT.home.showcaseTitle[this.lang]}</h2>
            <p>${UI_TEXT.home.showcaseDesc[this.lang]}</p>
            <button class="btn-glass glass-press" data-nav-page="scopes">
              ${ICONS.layers}
              <span>${this.lang === 'zh' ? '打开 58 个作用域速查表' : 'Open 58-Scope Directory'}</span>
            </button>
          </div>
          <div class="glass-demo-grid">
            ${quickTiles
              .map(
                (t) => `
              <button class="glass-demo-btn glass-panel glass-press" data-nav-page="${t.pageId}">
                <span class="glass-demo-icon">${ICONS[t.icon]}</span>
                <span>
                  <div class="glass-demo-label">${t.title}</div>
                  <div class="glass-demo-sub">${t.sub}</div>
                </span>
              </button>
            `,
              )
              .join('')}
          </div>
        </section>

        <section class="home-grid" aria-label="Documentation Sections">
          ${hubCards
            .map(
              (c) => `
            <button class="home-card glass-panel glass-press" data-nav-page="${c.pageId}">
              <span class="home-card-icon">${ICONS[c.icon]}</span>
              <h3>${c.title}</h3>
              <p>${c.desc}</p>
            </button>
          `,
            )
            .join('')}
        </section>
      </div>
    `;
  }

  private renderDocArticleAndToc(): { articleHtml: string; tocHtml: string } {
    const page = getDocPage(this.currentPageId) || DOC_PAGES[0];
    const idx = ORDERED_DOC_IDS.indexOf(page.id);
    const prevPage = idx > 0 ? getDocPage(ORDERED_DOC_IDS[idx - 1]) : null;
    const nextPage = idx >= 0 && idx < ORDERED_DOC_IDS.length - 1 ? getDocPage(ORDERED_DOC_IDS[idx + 1]) : null;

    const sectionsHtml = page.sections
      .map(
        (sec) => `
        <section id="${sec.id}">
          <h2>${sec.title[this.lang]}</h2>
          ${sec.html[this.lang]}
        </section>
      `,
      )
      .join('');

    const tocItemsHtml = page.sections
      .map(
        (sec, i) => `
        <a class="toc-link ${i === 0 ? 'is-active' : ''}" href="#/${page.id}#${sec.id}" data-toc-id="${sec.id}" data-nav-page="${page.id}" data-nav-section="${sec.id}">
          ${sec.title[this.lang]}
        </a>
      `,
      )
      .join('');

    const articleHtml = `
      <header class="doc-header">
        <h1 class="doc-title">${page.title[this.lang]}</h1>
        <p class="doc-desc">${page.description[this.lang]}</p>
      </header>

      <div class="doc-body">
        ${sectionsHtml}
      </div>

      <nav class="doc-pager" aria-label="Pagination">
        ${
          prevPage
            ? `<button class="pager-link glass-press" data-nav-page="${prevPage.id}">
                <span class="pager-label">${ICONS.chevronLeft} ${UI_TEXT.pager.prev[this.lang]}</span>
                <span class="pager-title">${prevPage.title[this.lang]}</span>
              </button>`
            : '<div></div>'
        }
        ${
          nextPage
            ? `<button class="pager-link pager-link--next glass-press" data-nav-page="${nextPage.id}">
                <span class="pager-label">${UI_TEXT.pager.next[this.lang]} ${ICONS.chevronRight}</span>
                <span class="pager-title">${nextPage.title[this.lang]}</span>
              </button>`
            : '<div></div>'
        }
      </nav>
    `;

    const tocHtml = `
      <div class="toc-title">${UI_TEXT.toc.title[this.lang]}</div>
      ${tocItemsHtml}
    `;

    return { articleHtml, tocHtml };
  }

  private renderDocView(): string {
    const { articleHtml, tocHtml } = this.renderDocArticleAndToc();

    return `
      <div class="docs-layout">
        <aside class="sidebar" aria-label="Documentation Sidebar">
          ${this.renderSidebarHtml()}
        </aside>

        <article class="doc-sheet">
          ${articleHtml}
        </article>

        <aside class="toc" aria-label="Table of Contents">
          ${tocHtml}
        </aside>
      </div>
    `;
  }

  private setupScrollSpy(): void {
    this.observer?.disconnect();
    const sections = document.querySelectorAll('.doc-body section[id]');
    if (!sections.length) return;

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.activeTocId = entry.target.id;
            document.querySelectorAll('.toc-link').forEach((a) => {
              a.classList.toggle('is-active', a.getAttribute('data-toc-id') === this.activeTocId);
            });
          }
        }
      },
      { rootMargin: '-84px 0px -65% 0px', threshold: 0 },
    );

    sections.forEach((s) => this.observer?.observe(s));
  }

  private enhanceRenderedBlocks(): void {
    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.innerHTML = `${ICONS.copy} ${UI_TEXT.copy.idle[this.lang]}`;
    });
    document.querySelectorAll('.faq-item summary').forEach((sum) => {
      if (!sum.querySelector('.icon')) {
        sum.insertAdjacentHTML('beforeend', ICONS.arrowDown);
      }
    });
    document.querySelectorAll('.callout').forEach((callout) => {
      if (!callout.querySelector('.callout-icon')) {
        const isWarn = callout.classList.contains('callout--warn');
        const inner = callout.innerHTML;
        callout.innerHTML = `<span class="callout-icon">${isWarn ? ICONS.warning : ICONS.info}</span><div>${inner}</div>`;
      }
    });
  }

  private escapeHtml(str: string): string {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  private renderMainContent(animate = false): void {
    const main = document.querySelector('.app-main') as HTMLElement | null;
    if (!main) {
      this.render();
      return;
    }

    this.applyThemeAndLang();
    this.syncOverlays();

    // Update topbar active nav link without re-mounting the glass topbar
    const currentGroup = this.currentPageId === 'home' ? '' : getDocPage(this.currentPageId)?.groupId || '';
    document.querySelectorAll('.topbar-nav .nav-link').forEach((link) => {
      const groupMatch = link.getAttribute('data-group-match') || '';
      link.classList.toggle('is-active', currentGroup === groupMatch);
    });

    // Update mobile drawer sidebar active state without resetting its scroll position
    const drawerBody = document.querySelector('#mobile-drawer .drawer-body') as HTMLElement | null;
    if (drawerBody) {
      drawerBody.querySelectorAll('.sidebar-item').forEach((btn) => {
        btn.classList.toggle('is-active', btn.getAttribute('data-nav-page') === this.currentPageId);
      });
    }

    const existingDocsLayout = main.querySelector('.docs-layout');
    if (this.currentPageId !== 'home' && existingDocsLayout) {
      // Keep desktop .sidebar mounted so its scrollTop is never reset!
      existingDocsLayout.querySelectorAll('.sidebar .sidebar-item').forEach((btn) => {
        btn.classList.toggle('is-active', btn.getAttribute('data-nav-page') === this.currentPageId);
      });

      const { articleHtml, tocHtml } = this.renderDocArticleAndToc();
      const docSheet = existingDocsLayout.querySelector('.doc-sheet') as HTMLElement | null;
      const tocEl = existingDocsLayout.querySelector('.toc') as HTMLElement | null;
      if (docSheet) {
        docSheet.innerHTML = articleHtml;
        if (animate) {
          docSheet.classList.remove('page-transition-enter');
          void docSheet.offsetWidth;
          docSheet.classList.add('page-transition-enter');
        }
      }
      if (tocEl) {
        tocEl.innerHTML = tocHtml;
      }
    } else {
      main.innerHTML = this.currentPageId === 'home' ? this.renderHomeView() : this.renderDocView();
      if (animate) {
        main.classList.remove('page-transition-enter');
        void main.offsetWidth;
        main.classList.add('page-transition-enter');
      }
    }

    this.enhanceRenderedBlocks();
    if (this.currentPageId === 'scopes') {
      this.renderScopeExplorer();
    }
    this.setupScrollSpy();
  }

  private render(): void {
    this.applyThemeAndLang();
    const app = document.getElementById('app');
    if (!app) return;

    const topNavItems: Array<{ pageId: string; groupMatch: string; label: string }> = [
      { pageId: 'quick-start', groupMatch: 'guide', label: UI_TEXT.nav.guide[this.lang] },
      { pageId: 'features-systemui', groupMatch: 'features', label: UI_TEXT.nav.features[this.lang] },
      { pageId: 'tutorials', groupMatch: 'tutorials', label: UI_TEXT.nav.tutorials[this.lang] },
      { pageId: 'build', groupMatch: 'development', label: UI_TEXT.nav.build[this.lang] },
      { pageId: 'user-agreement', groupMatch: 'legal', label: UI_TEXT.nav.legal[this.lang] },
      { pageId: 'faq', groupMatch: 'support', label: UI_TEXT.nav.faq[this.lang] },
    ];

    const currentGroup = this.currentPageId === 'home' ? '' : getDocPage(this.currentPageId)?.groupId || '';

    app.innerHTML = `
      <div class="topbar-wrap">
        <header class="topbar glass-panel ${window.scrollY > 12 ? 'is-scrolled' : ''}">
          <div class="topbar-left">
            <button id="mobile-menu-btn" class="icon-btn mobile-menu-btn glass-press" aria-label="Menu">
              ${ICONS.menu}
            </button>
            <a class="brand-link glass-press" href="#/" data-nav-page="home">
              <img class="brand-icon" src="./ic_hyperchanger.png" alt="" width="30" height="30" />
              <span>${UI_TEXT.brand}</span>
            </a>
            <nav class="topbar-nav" aria-label="Primary Navigation">
              ${topNavItems
                .map(
                  (item) => `
                <a class="nav-link glass-press ${currentGroup === item.groupMatch ? 'is-active' : ''}"
                  href="#/${item.pageId}" data-nav-page="${item.pageId}" data-group-match="${item.groupMatch}">
                  ${item.label}
                </a>
              `,
                )
                .join('')}
            </nav>
          </div>

          <div class="topbar-right">
            <button id="search-open-btn" class="search-trigger glass-press" aria-label="${UI_TEXT.search.trigger[this.lang]}">
              ${ICONS.search}
              <span class="search-trigger-label">${UI_TEXT.search.trigger[this.lang]}</span>
              <span class="search-kbd">Ctrl K</span>
            </button>
            <button id="lang-toggle-btn" class="icon-btn glass-press" aria-label="Switch language">
              ${ICONS.translate}
              <span>${this.lang === 'zh' ? 'EN' : '中文'}</span>
            </button>
            <button id="theme-toggle-btn" class="icon-btn glass-press" aria-label="${
              this.theme === 'light'
                ? this.lang === 'zh'
                  ? '切换到深色模式'
                  : 'Switch to dark mode'
                : this.lang === 'zh'
                ? '切换到浅色模式'
                : 'Switch to light mode'
            }">
              ${this.theme === 'light' ? ICONS.darkMode : ICONS.lightMode}
            </button>
            <a class="icon-btn topbar-github-btn glass-press" href="https://github.com/ColdP/HyperChanger" target="_blank" rel="noopener" aria-label="GitHub">
              ${ICONS.github}
            </a>
          </div>
        </header>
      </div>

      <main class="app-main">
        ${this.currentPageId === 'home' ? this.renderHomeView() : this.renderDocView()}
      </main>

      <footer class="site-footer">
        <div>${UI_TEXT.footer.license[this.lang]}</div>
        <div class="footer-links">
          <a href="#/user-agreement" data-nav-page="user-agreement">${UI_TEXT.nav.legal[this.lang]}</a>
          <a href="#/open-source" data-nav-page="open-source">${this.lang === 'zh' ? '开源致谢' : 'Open Source'}</a>
          <a href="https://github.com/ColdP/HyperChanger" target="_blank" rel="noopener">GitHub</a>
          <a href="https://t.me/HyperChanger" target="_blank" rel="noopener">Telegram</a>
        </div>
      </footer>

      <div id="drawer-overlay" class="drawer-overlay ${this.drawerOpen ? 'is-open' : ''}"></div>
      <aside id="mobile-drawer" class="glass-drawer glass-panel ${this.drawerOpen ? 'is-open' : ''}" aria-label="Mobile Navigation Drawer">
        <div class="drawer-header">
          <span class="brand-link" style="padding:0;">
            <img class="brand-icon" src="./ic_hyperchanger.png" alt="" width="26" height="26" />
            <span>${UI_TEXT.brand}</span>
          </span>
          <button id="drawer-close-btn" class="icon-btn glass-press" aria-label="Close">
            ${ICONS.close}
          </button>
        </div>
        <div class="drawer-body">
          ${this.renderSidebarHtml()}
        </div>
      </aside>

      <div id="search-overlay" class="search-overlay ${this.searchOpen ? 'is-open' : ''}" role="dialog" aria-modal="true" aria-label="Search">
        <div class="glass-search-dialog glass-panel">
          <div class="search-input-row">
            ${ICONS.search}
            <input
              id="search-input"
              class="search-input"
              type="search"
              value="${this.escapeHtml(this.searchQuery)}"
              placeholder="${UI_TEXT.search.placeholder[this.lang]}"
              autocomplete="off"
            />
            <button id="search-close-btn" class="icon-btn glass-press" aria-label="Close search">
              ${ICONS.close}
            </button>
          </div>
          <div id="search-results" class="search-results"></div>
          <div class="search-footer">
            <span>${UI_TEXT.search.hintNav[this.lang]}</span>
            <span>HyperChanger v1.2.3</span>
          </div>
        </div>
      </div>
    `;

    const searchInput = document.getElementById('search-input') as HTMLInputElement | null;
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        this.searchQuery = searchInput.value;
        this.searchSelectedIdx = 0;
        this.renderSearchResults();
      });
    }

    this.renderSearchResults();
    this.enhanceRenderedBlocks();
    if (this.currentPageId === 'scopes') {
      this.renderScopeExplorer();
    }
    this.setupScrollSpy();
    requestAnimationFrame(() => syncGlassRefractionFilters());
  }
}

new HyperChangerDocsApp();
