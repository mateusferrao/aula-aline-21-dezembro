// Rastreamento da aula "Caso Aberto" (antes "72 Horas Depois"; ids internos aula-72h mantidos): Meta Pixel (navegador), PostHog (eventos e funil) e
// Microsoft Clarity (gravações e heatmap). Modelo: tracking.js da Black Amar Saber, com os furos
// listados em docs/RASTREAMENTO.md fechados. Dicionário de eventos e propriedades: docs/RASTREAMENTO.md.
//
// Configuração: window.ALINE_CFG, escrito pelo layout a partir do .env.production (IDs públicos).
// ID vazio = ferramenta desligada (o script dela não carrega).
//
// O que NÃO é enviado daqui: InitiateCheckout e Purchase (a Ticto envia, navegador + API de Conversões)
// e CompraPaga / compra_paga / reembolso (o n8n envia a partir do webhook da Ticto).
(function () {
  'use strict';

  var CFG = window.ALINE_CFG || {};
  var CONFIG = {
    metaPixel: CFG.metaPixel || '',
    posthogKey: CFG.posthogKey || '',
    posthogHost: CFG.posthogHost || 'https://us.i.posthog.com',
    clarityId: CFG.clarityId || '',
    leadWebhook: CFG.leadWebhook || '',
    basePath: CFG.basePath || '',
    product: { id: 'aula-72h', name: 'Aula 72 Horas Depois', value: 67, currency: 'BRL' },
    checkoutHosts: ['payment.ticto.app', 'checkout.ticto.app'],
    // Domínio-pai: a origem fica num cookie que vale em todos os subdomínios da Aline.
    cookieDomain: /(^|\.)alinefilgueiras\.com\.br$/.test(location.hostname) ? '.alinefilgueiras.com.br' : '',
    // Voltar destes lugares não é uma origem nova (checkout da Ticto, o próprio site, testes locais).
    ignoreReferrer: /ticto\.(app|com\.br)|alinefilgueiras\.com\.br|github\.io|localhost|127\.0\.0\.1/,
    engagedSeconds: 30,
    attributionDays: 7,
    leadTimeoutMs: 8000,
    // Nomes de campanha, conjunto e anúncio da Meta por ID. Serve para os cliques do Instagram que chegam
    // com os parâmetros automáticos (utm_source=ig&utm_medium=paid e só IDs). [NEED] preencher quando os
    // anúncios subirem. Sem nome aqui, o anúncio continua identificado pelo ID.
    metaNomes: {}
  };

  // ---------- Armazenamento (pode falhar em aba anônima) ----------
  function load(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
  function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }
  function drop(key) { try { localStorage.removeItem(key); } catch (e) {} }
  function getCookie(name) {
    var m = document.cookie.match('(?:^|; )' + name + '=([^;]*)');
    return m ? decodeURIComponent(m[1]) : '';
  }
  function setCookie(name, value, days) {
    var c = name + '=' + encodeURIComponent(value) + '; path=/; max-age=' + Math.round(days * 86400) + '; SameSite=Lax';
    if (CONFIG.cookieDomain) c += '; domain=' + CONFIG.cookieDomain;
    if (location.protocol === 'https:') c += '; Secure';
    document.cookie = c;
  }
  // Origem guardada em cookie (vale entre subdomínios) com o localStorage de reserva.
  function loadShared(key) {
    var raw = getCookie(key);
    if (raw) { try { return JSON.parse(raw); } catch (e) {} }
    return load(key);
  }
  function saveShared(key, value, days) {
    save(key, value);
    try { setCookie(key, JSON.stringify(value), days); } catch (e) {}
  }

  var params = new URLSearchParams(location.search);
  var path = location.pathname.slice(CONFIG.basePath.length) || '/';
  var PAGINA = /^\/teste\/?/.test(path) ? 'teste'
    : /^\/obrigado\/?/.test(path) ? 'obrigado'
    : /^\/politica-de-privacidade\/?/.test(path) ? 'politica'
    : 'lp';

  // ---------- Origem do visitante ----------
  // Padrão das UTMs dos anúncios (UTMify): utm_source=FB, utm_campaign=nome|id, utm_medium=nome|id,
  // utm_content=nome|id, utm_term=posicionamento.
  var UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

  // "+" no lugar de espaço (URL codificada duas vezes) e macro sem substituir ({{ad.name}} na prévia
  // do anúncio) são normalizados para o mesmo criativo não virar dois.
  function splitNameId(value) {
    if (!value) return [null, null];
    var i = value.lastIndexOf('|');
    var name = (i === -1 ? value : value.slice(0, i)).replace(/\+/g, ' ').trim();
    var id = i === -1 ? null : value.slice(i + 1).trim();
    if (!name || name.indexOf('{{') !== -1) name = null;
    if (!id || id.indexOf('{{') !== -1) id = null;
    return [name, id];
  }

  function channel(source, hasFbclid, referrer) {
    var s = (source || '').toLowerCase();
    if (s) {
      if (/^teste/.test(s)) return 'teste';
      if (/^(fb|facebook|meta)$/.test(s)) return 'meta_ads';
      if (/^(ig|instagram)$/.test(s)) return 'instagram';
      if (/^(whatsapp|wpp|zap)$/.test(s)) return 'whatsapp';
      if (/^(email|e-mail)$/.test(s)) return 'email';
      return s;
    }
    if (hasFbclid) return 'meta_sem_utm';
    if (/google\.|bing\.|yahoo\.|duckduckgo\./.test(referrer)) return 'busca_organica';
    if (/instagram\.|facebook\.|fb\.|tiktok\.|youtube\.|linkedin\./.test(referrer)) return 'social_organico';
    if (referrer) return 'referencia';
    return 'direto';
  }

  function readAttribution() {
    var hasUtm = UTM_KEYS.some(function (k) { return params.get(k); });
    var hasFbclid = !!params.get('fbclid');
    var referrer = CONFIG.ignoreReferrer.test(document.referrer) ? '' : document.referrer;
    var stored = loadShared('al_origem');
    var fresh = stored && Date.now() - stored.salvo_em < CONFIG.attributionDays * 864e5;

    if (!hasUtm && !hasFbclid && !referrer && fresh) { delete stored.salvo_em; return stored; }

    var a = {};
    UTM_KEYS.forEach(function (k) { a[k] = params.get(k); });
    var campaign = splitNameId(a.utm_campaign), adset = splitNameId(a.utm_medium), ad = splitNameId(a.utm_content);
    a.campanha = campaign[0]; a.campanha_id = campaign[1];
    a.conjunto = adset[0]; a.conjunto_id = adset[1];
    a.anuncio = ad[0]; a.anuncio_id = ad[1];
    a.posicionamento = a.utm_term;
    a.tem_fbclid = hasFbclid;
    a.canal = channel(a.utm_source, hasFbclid, referrer);
    a.meta_auto_utm = false;
    a.referrer = referrer || null;
    a.landing = location.href.split('#')[0].split('?')[0];

    // Parâmetros automáticos da Meta no Instagram: campanha, conjunto e anúncio só por ID.
    if ((a.utm_source || '').toLowerCase() === 'ig' && a.utm_medium === 'paid' && /^\d+$/.test(a.utm_campaign || '')) {
      a.canal = 'meta_ads';
      a.campanha_id = a.utm_campaign; a.campanha = CONFIG.metaNomes[a.utm_campaign] || null;
      a.conjunto_id = a.utm_term || null; a.conjunto = CONFIG.metaNomes[a.utm_term] || null;
      a.anuncio_id = a.utm_content || null; a.anuncio = CONFIG.metaNomes[a.utm_content] || null;
      a.posicionamento = 'instagram_auto';
      a.meta_auto_utm = true;
    }

    // Último toque não direto: visita direta não apaga uma origem recente.
    if (a.canal === 'direto' && fresh) { delete stored.salvo_em; return stored; }
    if (a.canal !== 'direto') saveShared('al_origem', Object.assign({ salvo_em: Date.now() }, a), CONFIG.attributionDays);
    return a;
  }

  var origem = readAttribution();
  Object.keys(origem).forEach(function (k) { if (origem[k] === null || origem[k] === undefined) delete origem[k]; });

  // Primeiro toque: guardado uma vez (90 dias), nunca sobrescrito.
  var primeiro = loadShared('al_origem1');
  if (!primeiro) {
    primeiro = { canal: origem.canal, campanha: origem.campanha || null, campanha_id: origem.campanha_id || null,
      anuncio_id: origem.anuncio_id || null, em: new Date().toISOString() };
    saveShared('al_origem1', primeiro, 90);
  }

  // Tráfego de teste: robô de revisão da Meta (URL com %255B) e utm_source=teste*.
  var trafegoTeste = location.search.indexOf('%255B') !== -1 || origem.canal === 'teste';

  // ---------- Envio do lead (usado pelo formulário do teste e pela lista de espera) ----------
  // text/plain: requisição simples, sem preflight de CORS. O n8n só responde ok depois de validar.
  // Falhou duas vezes? O lead entra numa fila no aparelho e sai no próximo carregamento ou ao fechar a aba.
  // Nenhum dado pessoal vai para o PostHog em caso de falha (só o motivo).
  var FILA = 'al_fila_lead';
  function postLead(payload) {
    if (!CONFIG.leadWebhook) return Promise.reject(new Error('sem_webhook'));
    var controller = 'AbortController' in window ? new AbortController() : null;
    var timer = controller && setTimeout(function () { controller.abort(); }, CONFIG.leadTimeoutMs);
    return fetch(CONFIG.leadWebhook, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify(payload),
      keepalive: true,
      signal: controller ? controller.signal : undefined
    }).then(function (res) {
      clearTimeout(timer);
      return res.json().catch(function () { return {}; }).then(function (body) {
        if (res.status === 400 && body && body.ok === false) {
          // Recusado pelo nosso fluxo do n8n (dado inválido): não adianta tentar de novo.
          // Qualquer outro erro (404 de webhook ainda não publicado, 5xx, CORS) vai para a fila.
          var err = new Error((body && body.motivo) || ('http_' + res.status)); err.definitivo = true; throw err;
        }
        if (!res.ok) throw new Error('http_' + res.status);
        if (!body || body.ok !== true) throw new Error('resposta_invalida');
        return body;
      });
    }, function (err) {
      clearTimeout(timer);
      throw new Error(err && err.name === 'AbortError' ? 'timeout' : 'rede');
    });
  }
  function postLeadWithRetry(payload) {
    return postLead(payload).catch(function (err) {
      if (err.definitivo) throw err;
      return postLead(payload);
    });
  }
  function enqueue(payload) {
    var fila = load(FILA) || [];
    if (fila.some(function (p) { return p.event_id === payload.event_id; })) return;
    fila.push(payload);
    save(FILA, fila.slice(-5));
  }
  function flushQueueFetch() {
    var fila = load(FILA) || [];
    if (!fila.length) return;
    fila.forEach(function (p) {
      postLead(Object.assign({}, p, { reenvio: true })).then(function () {
        save(FILA, (load(FILA) || []).filter(function (q) { return q.event_id !== p.event_id; }));
      }, function (err) {
        if (err.definitivo) save(FILA, (load(FILA) || []).filter(function (q) { return q.event_id !== p.event_id; }));
      });
    });
  }
  // Ao sair da página: última tentativa com sendBeacon. O sendBeacon não devolve a resposta do n8n,
  // então o lead CONTINUA na fila e sai só quando um envio com fetch receber ok. Repetição é esperada:
  // o n8n descarta o event_id que já gravou (docs/n8n.md).
  function flushQueueBeacon() {
    var fila = load(FILA) || [];
    if (!fila.length || !navigator.sendBeacon || !CONFIG.leadWebhook) return;
    fila.forEach(function (p) {
      var blob = new Blob([JSON.stringify(Object.assign({}, p, { reenvio: true, via: 'beacon' }))], { type: 'text/plain;charset=UTF-8' });
      navigator.sendBeacon(CONFIG.leadWebhook, blob);
    });
  }
  window.addEventListener('pagehide', flushQueueBeacon);

  // ---------- Tráfego interno ----------
  // ?interno=1 silencia Meta, PostHog e Clarity neste navegador (equipe e cliente). ?interno=0 religa.
  // O lead da equipe ainda vai para a planilha, marcado como interno, e não vai para a Meta.
  if (params.get('interno') === '1') save('al_interno', true);
  if (params.get('interno') === '0') drop('al_interno');
  var interno = !!load('al_interno');

  function eventId(name) {
    return name + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  var noop = function () {};
  if (interno) {
    window.aline = {
      interno: true, pagina: PAGINA, origem: origem, primeiro: primeiro,
      capture: noop, metaTrack: noop, reachStage: noop, sessao: noop, identify: noop, leadOk: noop,
      eventId: eventId, distinctId: function () { return ''; },
      enviarLead: postLeadWithRetry, enfileirarLead: enqueue
    };
    window.__alineQ = [];
    flushQueueFetch();
    return;
  }

  // ---------- Meta Pixel ----------
  if (CONFIG.metaPixel) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('set', 'autoConfig', false, CONFIG.metaPixel); // sem eventos automáticos (SubscribedButtonClick etc.)
    fbq('init', CONFIG.metaPixel);
  }

  // ---------- Microsoft Clarity ----------
  if (CONFIG.clarityId) {
    (function(c,l,a,r,i,t,y){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", CONFIG.clarityId);
  }
  function clarityCall() { if (window.clarity) window.clarity.apply(null, arguments); }

  // ---------- PostHog ----------
  var ph = null;
  if (CONFIG.posthogKey) {
    !function(t,e){var o,n,p,r;e.__SV||(window.posthog && window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}p||((p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",p.onerror=function(){p=null},(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r));var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="Zc Kc Xc Yc ih init Rh Ah Ih Eh Lh zu Ph Nh $h Uh Wh Vh Gh Qh Zh capture getExtension Fh dr Yh calculateEventProperties Kh register register_once register_for_session unregister unregister_for_session sd Th td getFeatureFlag getFeatureFlagPayload getFeatureFlagResult getAllFeatureFlags isFeatureEnabled reloadFeatureFlags updateFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSurveysLoaded onSessionId getSurveys getActiveMatchingSurveys onActiveMatchingSurveysChanged renderSurvey displaySurvey cancelPendingSurvey canRenderSurvey canRenderSurveyAsync rd identify setPersonProperties unsetPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset od shutdown setIdentity clearIdentity get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException addExceptionStep captureLog startExceptionAutocapture stopExceptionAutocapture loadToolbar get_property getSessionProperty ed Bh createPersonProfile setInternalOrTestUser nd oh sh opt_in_capturing opt_out_capturing rh has_opted_in_capturing has_opted_out_capturing get_explicit_consent_status is_capturing clear_opt_in_out_capturing qh debug Hu Os getPageViewId captureTraceFeedback captureTraceMetric wh".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
    ph = window.posthog;
    ph.init(CONFIG.posthogKey, {
      api_host: CONFIG.posthogHost,
      defaults: '2026-05-30',
      person_profiles: 'identified_only',
      cross_subdomain_cookie: true,
      persistence: 'localStorage+cookie',
      // Plano grátis: 1 milhão de eventos por mês. Gravação, heatmap e cliques ficam no Clarity;
      // o PostHog recebe só os eventos lp_* e $pageview / $pageleave.
      disable_session_recording: true,
      autocapture: false,
      rageclick: false,
      capture_heatmaps: false,
      capture_dead_clicks: false,
      capture_performance: false,
      loaded: function (p) {
        // Mesmo visitante nas duas ferramentas: no Clarity, "Custom user ID" = distinct_id do PostHog.
        clarityCall('identify', p.get_distinct_id(), p.get_session_id());
      }
    });
  }

  // Propriedades que vão em todo evento do PostHog e viram tag no Clarity.
  var superProps = Object.assign({}, origem, { pagina: PAGINA, trafego_teste: trafegoTeste });
  if (ph) {
    // Não herda campo de uma origem anterior que agora não existe.
    UTM_KEYS.concat(['campanha', 'campanha_id', 'conjunto', 'conjunto_id', 'anuncio', 'anuncio_id', 'posicionamento', 'referrer'])
      .forEach(function (k) { if (!(k in superProps)) ph.unregister(k); });
    ph.register(superProps);
    ph.register_once({ primeiro_canal: primeiro.canal, primeira_campanha: primeiro.campanha,
      primeira_campanha_id: primeiro.campanha_id, primeiro_anuncio_id: primeiro.anuncio_id, primeiro_toque_em: primeiro.em });
  }
  Object.keys(superProps).forEach(function (k) { clarityCall('set', k, String(superProps[k])); });

  // ---------- Envio dos eventos ----------
  var startedAt = Date.now();
  function secondsOnPage() { return Math.round((Date.now() - startedAt) / 1000); }

  // Meta: eventID em todo evento (deduplica se o mesmo evento também chegar pelo servidor).
  function metaTrack(name, p, custom, id) {
    if (!window.fbq || !CONFIG.metaPixel) return;
    fbq(custom ? 'trackCustom' : 'track', name, p || {}, { eventID: id || eventId(name) });
  }
  function capture(name, props, options) {
    if (ph) ph.capture(name, props || {}, options);
    clarityCall('event', name);
  }
  // Propriedades da sessão (ex.: teste_etapa): vão em todos os eventos seguintes, inclusive $pageleave.
  function sessao(props) {
    if (ph) ph.register_for_session(props);
    Object.keys(props).forEach(function (k) { clarityCall('set', k, String(props[k])); });
  }

  // Tag "etapa_max" no Clarity: até onde a pessoa chegou (filtra gravações).
  var STAGES = {
    lp: ['engajou', 'viu_oferta', 'virou_lead', 'clicou_checkout'],
    teste: ['iniciou_teste', 'metade_teste', 'virou_lead', 'viu_resultado', 'viu_oferta', 'clicou_checkout'],
    obrigado: ['comprou', 'clicou_grupo'],
    politica: []
  }[PAGINA];
  var stageReached = -1;
  function reachStage(stage) {
    var i = STAGES.indexOf(stage);
    if (i === -1 || i <= stageReached) return;
    stageReached = i;
    clarityCall('set', 'etapa_max', stage);
    clarityCall('upgrade', stage); // garante a gravação dessa sessão mesmo com amostragem
  }

  var productParams = {
    content_name: CONFIG.product.name,
    content_ids: [CONFIG.product.id],
    content_type: 'product',
    value: CONFIG.product.value,
    currency: CONFIG.product.currency
  };

  function distinctId() { return (ph && ph.get_distinct_id && ph.get_distinct_id()) || ''; }

  // Lead confirmado pelo n8n: Lead no navegador com o MESMO event_id do servidor (a Meta deduplica)
  // e advanced matching (a Meta faz o hash no navegador). Repetido (mesmo WhatsApp neste aparelho) não conta.
  function leadOk(info) {
    var enviados = load('al_leads') || [];
    var repetido = enviados.indexOf(info.whatsapp) !== -1;
    if (!repetido) {
      if (window.fbq && CONFIG.metaPixel) {
        var userData = { ph: '55' + info.whatsapp, fn: (info.nome || '').split(' ')[0].toLowerCase(), country: 'br' };
        var did = distinctId();
        if (did) userData.external_id = did;
        fbq('init', CONFIG.metaPixel, userData);
      }
      metaTrack('Lead', { content_name: info.origem === 'espera' ? 'Lista de espera aula 72h' : 'Teste aula 72h',
        content_category: info.perfil || info.origem }, false, info.event_id);
      enviados.push(info.whatsapp);
      save('al_leads', enviados);
    }
    // Mesma pessoa no PostHog nas duas entradas (teste e lista de espera) e na compra (n8n usa o mesmo id).
    if (ph) ph.identify('wa_55' + info.whatsapp, { perfil_teste: info.perfil || null });
    capture('lp_lead', { perfil: info.perfil || null, repetido: repetido, origem: info.origem, etapa: 'conversao' }, { send_instantly: true });
    reachStage('virou_lead');
    return repetido;
  }

  window.aline = {
    interno: false, pagina: PAGINA, origem: origem, primeiro: primeiro,
    capture: capture, metaTrack: metaTrack, reachStage: reachStage, sessao: sessao, leadOk: leadOk,
    eventId: eventId, distinctId: distinctId, productParams: productParams,
    enviarLead: postLeadWithRetry, enfileirarLead: enqueue
  };

  // ---------- PageView ----------
  metaTrack('PageView');
  flushQueueFetch();

  // Chamadas dos componentes feitas antes deste script carregar (lib/aline.ts).
  var pendentes = window.__alineQ || [];
  window.__alineQ = [];
  pendentes.forEach(function (c) { var fn = window.aline[c[0]]; if (fn) fn.apply(null, c[1]); });

  // ---------- Daqui para baixo, o que depende da página montada ----------
  function onReady(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  onReady(function () {
    // Seções vistas: 1 s no meio da tela. Seções que aparecem depois (resultado do teste) também contam.
    // Um conjunto por observador: #oferta também é uma seção e precisa entrar nos dois.
    var seen = new WeakSet(), seenOffer = new WeakSet(), seenTimer = new WeakSet();
    var order = 0;
    var dwell = new Map();
    var sectionObserver = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var s = entry.target;
        if (!entry.isIntersecting) { clearTimeout(dwell.get(s)); return; }
        dwell.set(s, setTimeout(function () {
          sectionObserver.unobserve(s);
          capture('lp_secao_vista', { secao: s.getAttribute('data-secao'), ordem: ++order, etapa: 'engajamento' });
        }, 1000));
      });
    }, { rootMargin: '-50% 0px -50% 0px' }) : null;

    // ViewContent: 30% da oferta na tela (uma vez por página). No celular a oferta é mais alta que a tela,
    // então vale o que vier primeiro: 30% da oferta visível ou a oferta ocupando 30% da tela.
    var offerDone = false;
    function offerHit(e) {
      if (!e.isIntersecting) return false;
      var visivel = e.intersectionRect.height;
      return visivel >= 0.3 * e.boundingClientRect.height || visivel >= 0.3 * window.innerHeight;
    }
    var offerObserver = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
      if (offerDone || !entries.some(offerHit)) return;
      offerDone = true;
      offerObserver.disconnect();
      metaTrack('ViewContent', productParams);
      capture('lp_oferta_vista', { valor: CONFIG.product.value, segundos_ate_oferta: secondsOnPage(), etapa: 'intencao' });
      reachStage('viu_oferta');
    }, { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5] }) : null;

    // Contador visto (mede se a urgência chega a ser vista).
    var timerDone = false;
    var timerObserver = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
      var hit = entries.filter(function (e) { return e.isIntersecting; })[0];
      if (timerDone || !hit) return;
      timerDone = true;
      timerObserver.disconnect();
      var alvo = Date.parse(hit.target.getAttribute('data-alvo') || '');
      capture('lp_contador_visto', { fase: hit.target.getAttribute('data-fase') || null,
        horas_restantes: alvo ? Math.max(0, Math.round((alvo - Date.now()) / 36e5)) : null, etapa: 'engajamento' });
    }, { threshold: 0.6 }) : null;

    function scan() {
      document.querySelectorAll('section[data-secao]').forEach(function (s) {
        if (seen.has(s) || !sectionObserver) return;
        seen.add(s); sectionObserver.observe(s);
      });
      if (!offerDone && offerObserver) document.querySelectorAll('#oferta').forEach(function (o) {
        if (seenOffer.has(o)) return; seenOffer.add(o); offerObserver.observe(o);
      });
      if (!timerDone && timerObserver) document.querySelectorAll('[data-contador]').forEach(function (c) {
        if (seenTimer.has(c)) return; seenTimer.add(c); timerObserver.observe(c);
      });
    }
    scan();
    if ('MutationObserver' in window) {
      var pending = false;
      new MutationObserver(function () {
        if (pending) return; pending = true;
        setTimeout(function () { pending = false; scan(); }, 300);
      }).observe(document.body, { childList: true, subtree: true });
    }

    // Compra confirmada (/obrigado/, redirect da Ticto). Só os NOMES dos parâmetros: nada de dado pessoal.
    if (PAGINA === 'obrigado') {
      var keys = []; params.forEach(function (_, k) { keys.push(k); });
      capture('lp_compra_confirmada', { parametros: keys.join(',') || null, etapa: 'conversao' });
      reachStage('comprou');
    }
  });

  // ---------- Visita engajada: 30 s com a aba visível ----------
  var visibleSeconds = 0;
  var engagedTimer = setInterval(function () {
    if (document.visibilityState !== 'visible') return;
    if (++visibleSeconds < CONFIG.engagedSeconds) return;
    clearInterval(engagedTimer);
    metaTrack('EngagedVisit', {}, true);
    capture('lp_engajado', { segundos: CONFIG.engagedSeconds, etapa: 'engajamento' });
    reachStage('engajou');
  }, 1000);

  // ---------- Cliques: checkout, grupo, WhatsApp e CTAs que rolam até a oferta ----------
  document.addEventListener('click', function (e) {
    var link = e.target && e.target.closest ? e.target.closest('a') : null;
    if (!link) return;
    var href = link.getAttribute('href') || '';
    var posicao = link.getAttribute('data-cta') || null;

    if (link.hasAttribute('data-checkout') || CONFIG.checkoutHosts.some(function (h) { return href.indexOf(h) !== -1; })) {
      metaTrack('ClickCheckout', productParams, true);
      // send_instantly: a página vai sair para o checkout.
      capture('lp_checkout', { valor: CONFIG.product.value, posicao: posicao, segundos_na_pagina: secondsOnPage(), etapa: 'intencao' }, { send_instantly: true });
      reachStage('clicou_checkout');
    } else if (link.hasAttribute('data-grupo')) {
      metaTrack('GroupClick', {}, true);
      capture('lp_grupo_clique', { etapa: 'conversao' }, { send_instantly: true });
      reachStage('clicou_grupo');
    } else if (href.indexOf('wa.me') !== -1 || href.indexOf('whatsapp') !== -1) {
      metaTrack('Contact');
      capture('whatsapp_clique', { posicao: posicao, etapa: 'intencao' }, { send_instantly: true });
    } else if (posicao) {
      capture('lp_cta_clique', { posicao: posicao, etapa: 'intencao' });
    }
  });

  // ---------- FAQ aberto ----------
  // "toggle" não sobe pelo DOM: escuta na fase de captura.
  document.addEventListener('toggle', function (e) {
    var d = e.target;
    if (!d || d.tagName !== 'DETAILS' || !d.open || !d.closest('[data-faq]')) return;
    var s = d.querySelector('summary');
    capture('lp_faq_aberto', { pergunta: s ? s.textContent.trim().slice(0, 120) : null, etapa: 'engajamento' });
  }, true);
})();
