// AI総務部: outbound affiliate click tracking for GA4.
// Fires a single GA4 event "affiliate_click" when a Rakuten link is clicked.

// "Helped" event tracking (see ai-web-taskset/kit/helped-events.md).
// window.helped(actionType) fires the action's own GA4 event plus the
// cross-site "helped_action" event (params: site, action_type).
// No personally identifiable information is sent.
window.helped = function (actionType) {
  // Tool timing: when a tool completes, also fire "tool_complete" with the
  // elapsed seconds and show the elapsed time in the tool's result area.
  var timing = window.__toolTiming;
  if (timing) {
    var sec = timing.durationSec();
    if (sec !== null) {
      if (typeof gtag === 'function') {
        gtag('event', 'tool_complete', {
          tool: timing.tool,
          duration_sec: sec,
          action_type: actionType
        });
      }
      timing.showElapsed(sec);
    }
  }
  if (typeof gtag !== 'function') {
    return;
  }
  gtag('event', actionType, {});
  gtag('event', 'helped_action', {
    site: 'ai-soumubu',
    action_type: actionType
  });
};

// Tool timing (v3 brush-up, 2026-11-27).
// On tool pages (/tools/...), the first input/interaction starts the clock
// and fires "tool_start" once per page. No input content is ever recorded
// or sent — only the tool name and elapsed seconds.
window.__toolTiming = (function () {
  var path = location.pathname;
  var tool = null;
  if (path.indexOf('/tools/bichiku') !== -1) {
    tool = 'bichiku';
  } else if (path.indexOf('/tools/ringi') !== -1) {
    tool = 'ringi';
  } else if (path.indexOf('/tools/catalog') !== -1) {
    tool = 'catalog';
  }
  if (!tool) {
    return null;
  }

  var startAt = null;
  var started = false;

  function begin() {
    if (started) {
      return;
    }
    started = true;
    startAt = Date.now();
    if (typeof gtag === 'function') {
      gtag('event', 'tool_start', { tool: tool });
    }
  }

  ['pointerdown', 'keydown', 'input', 'change', 'submit'].forEach(function (type) {
    document.addEventListener(type, begin, true);
  });

  return {
    tool: tool,
    durationSec: function () {
      if (!startAt) {
        return null;
      }
      return Math.max(0, Math.round((Date.now() - startAt) / 1000));
    },
    showElapsed: function (sec) {
      var host = document.querySelector('#stockpile-result, #registered-result');
      if (!host) {
        return;
      }
      var el = host.querySelector('.tool-timing');
      if (!el) {
        el = document.createElement('p');
        el.className = 'tool-timing muted';
        host.appendChild(el);
      }
      var minutes = Math.floor(sec / 60);
      var seconds = sec % 60;
      el.textContent = 'この作業にかかった時間：約' + sec + '秒（' + minutes + '分' + seconds + '秒）';
    }
  };
})();

(function () {
  'use strict';

  document.addEventListener('click', function (event) {
    if (typeof gtag !== 'function') {
      return;
    }

    var target = event.target;
    var link = target && typeof target.closest === 'function'
      ? target.closest('a[href]')
      : null;
    if (!link) {
      return;
    }

    var href = link.getAttribute('href') || '';
    if (href.indexOf('rakuten') === -1) {
      return;
    }

    gtag('event', 'affiliate_click', {
      link_url: href,
      page_path: location.pathname
    });
  });
})();

(function () {
  'use strict';

  // 入口別の到達を測る：data-cta を持つリンクのクリックを送る（個人情報・入力内容は含めない）
  document.addEventListener('click', function (event) {
    if (typeof gtag !== 'function') {
      return;
    }
    var target = event.target;
    var link = target && typeof target.closest === 'function'
      ? target.closest('a[data-cta]')
      : null;
    if (!link) {
      return;
    }
    gtag('event', 'cta_click', {
      cta_id: link.getAttribute('data-cta'),
      page_path: location.pathname
    });
  });
})();
