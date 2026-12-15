/**
 * 官网交互脚本（无依赖，直接以 file:// 或静态服务器打开都能运行）。
 * 负责：顶栏滚动状态、导航高亮、入场动画、Hero 控制台轻微倾斜、
 *       以及 product.html 详情页的数据渲染。
 */
(function () {
  'use strict';

  var EMAIL = '1215402223@qq.com';

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pad2(n) { return n < 10 ? '0' + n : String(n); }

  /* ---------------- 顶栏滚动状态 ---------------- */
  function initHeader() {
    var header = $('.site-header');
    if (!header) { return; }
    var update = function () {
      if (window.scrollY > 12) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  /* ---------------- 入场动画 ---------------- */
  function initReveal() {
    var items = $all('.reveal');
    if (!items.length) { return; }
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- 首页导航高亮 ---------------- */
  function initNavActive() {
    var links = $all('.nav a[data-nav]');
    if (!links.length) { return; }
    var sections = links.map(function (a) {
      return { id: a.getAttribute('data-nav'), el: document.getElementById(a.getAttribute('data-nav')) };
    }).filter(function (item) { return !!item.el; });
    if (!sections.length) { return; }

    var ticking = false;
    var update = function () {
      ticking = false;
      var pos = window.scrollY + 160;
      var current = '';
      sections.forEach(function (item) {
        if (item.el.offsetTop <= pos) { current = item.id; }
      });
      links.forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('data-nav') === current);
      });
    };
    var onScroll = function () {
      if (ticking) { return; }
      ticking = true;
      window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------------- Hero 控制台轻微 3D 倾斜 ---------------- */
  function initConsoleTilt() {
    var consoleEl = $('.console');
    var wrap = $('.hero-visual');
    if (!consoleEl || !wrap) { return; }
    var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduce) { return; }

    wrap.addEventListener('mousemove', function (e) {
      var r = wrap.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      consoleEl.style.transition = 'transform 0.12s ease-out';
      consoleEl.style.transform =
        'perspective(900px) rotateY(' + (x * 7).toFixed(2) + 'deg) rotateX(' + (-y * 7).toFixed(2) + 'deg)';
    });
    wrap.addEventListener('mouseleave', function () {
      consoleEl.style.transition = 'transform 0.5s cubic-bezier(0.22, 0.7, 0.3, 1)';
      consoleEl.style.transform = '';
    });
  }

  /* ---------------- 年份 ---------------- */
  function initYear() {
    var year = String(new Date().getFullYear());
    $all('[data-year]').forEach(function (el) { el.textContent = year; });
  }

  /* ---------------- 二维码放大（微信 / 公众号） ---------------- */
  function initQrZoom() {
    var box = $('#qr-lightbox');
    if (!box) { return; }
    var closeBtn = $('[data-qr-close]', box);
    var imgEl = $('img', box);
    var capEl = $('[data-qr-caption]', box);
    var defSrc = imgEl ? imgEl.getAttribute('src') : '';
    var defAlt = imgEl ? imgEl.getAttribute('alt') : '';
    var defCap = capEl ? capEl.textContent : '';
    var lastFocus = null;
    function open(trigger, e) {
      if (e && e.preventDefault) { e.preventDefault(); }
      if (imgEl) {
        imgEl.setAttribute('src', trigger.getAttribute('data-qr-src') || defSrc);
        imgEl.setAttribute('alt', trigger.getAttribute('data-qr-alt') || defAlt);
      }
      if (capEl) { capEl.textContent = trigger.getAttribute('data-qr-caption') || defCap; }
      lastFocus = document.activeElement;
      box.hidden = false;
      document.body.style.overflow = 'hidden';
      if (closeBtn && closeBtn.focus) { closeBtn.focus(); }
    }
    function close() {
      if (box.hidden) { return; }
      box.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus && lastFocus.focus) { lastFocus.focus(); }
    }
    document.addEventListener('click', function (e) {
      var target = e.target;
      var trigger = target && target.closest ? target.closest('[data-qr-zoom]') : null;
      if (trigger) { open(trigger, e); return; }
      if (target === box || (target && target.closest && target.closest('[data-qr-close]'))) { close(); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' || e.keyCode === 27) { close(); }
    });
  }

  /* ---------------- 产品详情页 ---------------- */
  function renderMissing(rootEl) {
    document.title = '未找到作品 · 快上山';
    rootEl.innerHTML =
      '<div class="container"><div class="detail-missing">' +
        '<span class="code">404 · PRODUCT NOT FOUND</span>' +
        '<h1>没有找到这款作品</h1>' +
        '<p>链接可能已失效，或产品地址有误。<br>回到首页看看全部作品吧。</p>' +
        '<a class="btn btn-primary" href="index.html#products">返回产品矩阵</a>' +
      '</div></div>';
  }

  function galleryItemHtml(p, shot, index, single) {
    var alt = p.name + ' - ' + (shot.title || '界面预览');
    var delay = single ? 0 : (index % 4) * 70;
    if (shot.kind === 'concept') {
      return '<figure class="gallery-item reveal" style="--delay:' + delay + 'ms">' +
        '<div class="gallery-concept"><img src="' + esc(shot.src) + '" alt="' + esc(alt) + '" loading="lazy"></div>' +
        '<figcaption><strong>' + esc(shot.title) + '</strong><span>' + esc(shot.desc) + '</span></figcaption>' +
      '</figure>';
    }
    return '<figure class="gallery-item reveal" style="--delay:' + delay + 'ms">' +
      '<div class="gallery-phone"><div class="phone"><img src="' + esc(shot.src) + '" alt="' + esc(alt) + '" loading="lazy"></div></div>' +
      '<figcaption><strong>' + esc(shot.title) + '</strong><span>' + esc(shot.desc) + '</span></figcaption>' +
    '</figure>';
  }

  function detailHtml(p) {
    var statusPill = '<span class="pill pill-accent pill-dot">' + esc(p.statusText) + '</span>';
    var platformPills = (p.platforms || []).map(function (item) {
      return '<span class="pill">' + esc(item) + '</span>';
    }).join('');
    var metaRows = (p.meta || []).map(function (row) {
      return '<li><span>' + esc(row.k) + '</span><strong>' + esc(row.v) + '</strong></li>';
    }).join('');
    var shots = p.screenshots || [];
    var single = shots.length === 1;
    var galleryHtml = shots.map(function (shot, i) {
      return galleryItemHtml(p, shot, i, single);
    }).join('');
    var galleryDesc = p.galleryNote
      ? p.galleryNote
      : (p.status === 'planned'
        ? '概念预览图，具体界面与功能以上线版本为准。'
        : '以下为应用内实际界面截图，呈现核心功能的真实样子。');
    var galleryTitle = p.galleryTitle || '界面预览';
    var galleryCta = p.galleryCta || '查看界面预览';
    var featureCards = (p.highlights || []).map(function (item, i) {
      return '<article class="feature-card reveal" style="--delay:' + ((i % 3) * 70) + 'ms">' +
        '<span class="feature-no">' + pad2(i + 1) + '</span>' +
        '<h3>' + esc(item.title) + '</h3>' +
        '<p>' + esc(item.desc) + '</p>' +
      '</article>';
    }).join('');
    var sceneTags = (p.scenes || []).map(function (scene) {
      return '<span class="pill">' + esc(scene) + '</span>';
    }).join('');
    var metaFoot = p.status === 'planned'
      ? '持续打磨中，欢迎来信交流你的需求'
      : '如需了解更多或反馈建议，欢迎来信交流';
    var sceneLead = p.status === 'planned'
      ? '这款作品将面向以下场景展开，也欢迎你补充更多真实需求。'
      : (p.status === 'delivered'
        ? '这个项目面向以下场景，也欢迎交流你的定制需求。'
        : '这款工具适合以下场景，也欢迎你把它用在更多需要的地方。');
    var ctaTitle = p.status === 'delivered'
      ? '对这个项目有兴趣，或也有类似需求？'
      : '对这款工具有兴趣或建议？';
    var ctaDesc = p.status === 'delivered'
      ? '扫码加微信，或写信告诉我你的业务场景和想法，也欢迎交流定制方案。'
      : '扫码加微信，或写信告诉我你的使用场景和想法，我会认真阅读每一条反馈。';
    var hasDownload = !!(p.download && p.download.url);
    var downloadBtn = hasDownload
      ? '<a class="btn btn-accent" href="' + esc(p.download.url) + '" download>' + esc(p.download.label || '下载安装包') +
        '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v10M4 9l4 4 4-4"/></svg>' +
        '</a>'
      : '';
    var downloadNote = hasDownload && p.download.note
      ? '<p class="detail-download-note">' + esc(p.download.note) + '</p>'
      : '';
    var miniQr = '';
    if (p.miniProgram && p.miniProgram.url) {
      var mp = p.miniProgram;
      var mpAlt = p.name + ' 小程序码';
      var mpCap = mp.caption || ('微信扫一扫打开「' + p.name + '」小程序 · 点击空白处或 Esc 关闭');
      miniQr =
        '<div class="wechat-card detail-qr-card reveal">' +
          '<button class="wechat-qr" type="button" data-qr-zoom data-qr-src="' + esc(mp.url) + '" data-qr-alt="' + esc(mpAlt) + '" data-qr-caption="' + esc(mpCap) + '" aria-label="查看' + esc(mpAlt) + '大图">' +
            '<img src="' + esc(mp.url) + '" alt="' + esc(mpAlt) + '" width="158" height="158" loading="lazy">' +
          '</button>' +
          '<div class="wechat-copy">' +
            '<span class="eyebrow">MINI PROGRAM · 微信小程序</span>' +
            '<h3>' + esc(mp.title || ('扫码打开「' + p.name + '」小程序')) + '</h3>' +
            (mp.desc ? '<p>' + esc(mp.desc) + '</p>' : '') +
          '</div>' +
          '<div class="wechat-actions">' +
            '<button class="btn btn-primary" type="button" data-qr-zoom data-qr-src="' + esc(mp.url) + '" data-qr-alt="' + esc(mpAlt) + '" data-qr-caption="' + esc(mpCap) + '">放大二维码</button>' +
          '</div>' +
        '</div>';
    }

    return '' +
      '<section class="detail-hero">' +
        '<div class="container">' +
          '<nav class="breadcrumb" aria-label="面包屑导航">' +
            '<a href="index.html">首页</a><span class="sep">/</span>' +
            '<a href="index.html#products">产品矩阵</a><span class="sep">/</span>' +
            '<span class="current">' + esc(p.name) + '</span>' +
          '</nav>' +
          '<div class="detail-hero-grid">' +
            '<div class="detail-intro reveal">' +
              '<div class="detail-badge-row">' +
                '<img class="detail-icon" src="' + esc(p.icon) + '" alt="' + esc(p.name) + ' 图标">' +
                statusPill +
                '<span class="detail-en">' + esc(p.en) + ' · ' + esc(p.code) + '</span>' +
              '</div>' +
              '<h1>' + esc(p.name) + '</h1>' +
              '<p class="detail-tagline">' + esc(p.tagline) + '</p>' +
              '<p class="detail-summary">' + esc(p.summary) + '</p>' +
              '<div class="product-tags">' + platformPills + '</div>' +
              '<div class="detail-actions">' +
                downloadBtn +
                '<a class="btn ' + (hasDownload ? 'btn-ghost' : 'btn-accent') + '" href="#gallery">' + esc(galleryCta) +
                  '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v10M4 9l4 4 4-4"/></svg>' +
                '</a>' +
                '<a class="btn btn-ghost" href="index.html#products">返回产品矩阵</a>' +
              '</div>' +
              downloadNote +
            '</div>' +
            '<aside class="detail-meta-card reveal" style="--delay:120ms">' +
              '<h2>产品信息</h2>' +
              '<ul class="detail-meta-list">' + metaRows + '</ul>' +
              '<div class="detail-meta-foot">' + esc(metaFoot) + '</div>' +
            '</aside>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section detail-gallery-section" id="gallery">' +
        '<div class="container">' +
          '<div class="section-head reveal">' +
            '<span class="eyebrow">SCREENSHOTS</span>' +
            '<h2>' + esc(galleryTitle) + '</h2>' +
            '<p>' + esc(galleryDesc) + '</p>' +
          '</div>' +
          '<div class="gallery' + (single ? ' gallery-single' : '') + '">' + galleryHtml + '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section detail-features-section">' +
        '<div class="container">' +
          '<div class="section-head reveal">' +
            '<span class="eyebrow">FEATURES</span>' +
            '<h2>功能亮点</h2>' +
            '<p>每一处细节，都围绕真实使用场景打磨。</p>' +
          '</div>' +
          '<div class="feature-grid">' + featureCards + '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section detail-extra-section">' +
        '<div class="container">' +
          '<div class="detail-extra-grid">' +
            '<div class="scene-card reveal">' +
              '<h3>适合场景</h3>' +
              '<p>' + esc(sceneLead) + '</p>' +
              '<div class="scene-tags">' + sceneTags + '</div>' +
            '</div>' +
            '<div class="note-card reveal" style="--delay:100ms">' +
              '<h3>' + esc(p.noteTitle || '使用说明') + '</h3>' +
              '<p>' + esc(p.note) + '</p>' +
            '</div>' +
          '</div>' +
          miniQr +
          '<div class="detail-cta reveal">' +
            '<div>' +
              '<h3>' + ctaTitle + '</h3>' +
              '<p>' + ctaDesc + '</p>' +
            '</div>' +
            '<div class="detail-cta-side">' +
              '<button class="cta-wechat" type="button" data-qr-zoom data-qr-src="assets/img/wechat-qr.jpg" data-qr-alt="快上山 微信二维码" data-qr-caption="微信扫一扫添加好友 · 点击空白处或 Esc 关闭" aria-label="查看微信二维码大图">' +
                '<img src="assets/img/wechat-qr.jpg" alt="快上山 微信二维码" width="54" height="54" loading="lazy">' +
                '<span><strong>加我微信</strong><em>点击放大二维码</em></span>' +
              '</button>' +
              '<a class="btn btn-primary" href="mailto:' + EMAIL + '">来信交流</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  function renderDetail() {
    var rootEl = $('#product-detail');
    if (!rootEl) { return; }
    var products = Array.isArray(window.SITE_PRODUCTS) ? window.SITE_PRODUCTS : [];
    var id = '';
    try {
      id = new URLSearchParams(window.location.search).get('id') || '';
    } catch (err) {
      id = '';
    }
    var product = null;
    for (var i = 0; i < products.length; i++) {
      if (products[i].id === id) { product = products[i]; break; }
    }
    if (!product) {
      renderMissing(rootEl);
      return;
    }
    rootEl.style.setProperty('--accent', product.accent);
    rootEl.style.setProperty('--accent-rgb', product.accentRgb);
    document.title = product.name + ' · ' + product.tagline + ' | 快上山';
    var desc = document.querySelector('meta[name="description"]');
    if (desc) { desc.setAttribute('content', product.summary); }
    rootEl.innerHTML = detailHtml(product);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeader();
    renderDetail();
    initReveal();
    initNavActive();
    initConsoleTilt();
    initYear();
    initQrZoom();
  });
})();
