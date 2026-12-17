/* Bàner de cookies i analítica (GA4 i Clarity), comú a tot el lloc */
(function(){var d=document.createElement('div');d.innerHTML="<div id=\"cookie-banner\" style=\"display:none;position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#222;color:#fff;padding:14px 16px;font:14px/1.4 sans-serif;\">\n  Utilitzem cookies analítiques (Google Analytics i Microsoft Clarity) per a millorar la web. <a id=\"cb-more\" href=\"#\" style=\"color:#fff\">Més informació</a>\n  <button id=\"cb-accept\" style=\"margin-left:12px;\">Accepte</button>\n  <button id=\"cb-reject\" style=\"margin-left:6px;\">Rebutge</button>\n</div>";document.body.appendChild(d.firstChild);var m=document.getElementById('cb-more');if(m)m.href=new URL('../legal.html#cookies',SITE.base).href;})();

  var GA_ID = 'G-FMGQ07N9SP';       // canvia'l pel teu ID de GA4
  var CLARITY_ID = 'zufchf7q75';    // el teu projecte de Clarity
  var analyticsLoaded = false;
  var banner = document.getElementById('cookie-banner');

  function getChoice() { try { return localStorage.getItem('consent_analytics'); } catch (e) { return null; } }
  function setChoice(v) { try { localStorage.setItem('consent_analytics', v); } catch (e) {} }

  function deleteAnalyticsCookies() {
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (n === '_ga' || n.indexOf('_ga_') === 0 || n === '_clck' || n === '_clsk') {
        var caducat = '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
        document.cookie = n + caducat;
        document.cookie = n + caducat + '; domain=' + location.hostname;
      }
    });
  }

  function loadAnalytics() {
    window['ga-disable-' + GA_ID] = false;
    if (analyticsLoaded) {
      if (window.clarity) window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
      return;
    }
    analyticsLoaded = true;
    // Google Analytics 4
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA_ID);

    // Microsoft Clarity
    (function(c,l,a,r,i,t,y){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", CLARITY_ID);
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
  }

  function revokeAnalytics() {
    window['ga-disable-' + GA_ID] = true;
    if (window.clarity) window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
    deleteAnalyticsCookies();
  }

  // Torna a mostrar el bàner sense recarregar la pàgina (així no es perden les fotos)
  function reopenCookies() {
    try { localStorage.removeItem('consent_analytics'); } catch (e) {}
    revokeAnalytics();
    banner.style.display = 'block';
  }

  var choice = getChoice();
  if (choice === 'yes') { loadAnalytics(); }
  else if (!choice) { banner.style.display = 'block'; }

  document.getElementById('cb-accept').onclick = function () {
    setChoice('yes'); banner.style.display = 'none'; loadAnalytics();
  };
  document.getElementById('cb-reject').onclick = function () {
    setChoice('no'); banner.style.display = 'none';
    if (analyticsLoaded) revokeAnalytics();
  };
