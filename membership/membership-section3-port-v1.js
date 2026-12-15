(() => {
  'use strict';

  function installSection5Styles() {
    if (document.getElementById('membership-v3-section05-style')) return;

    /* Styles are served by membership-unified.css; do not inject style tags. */
  }

  function buildSection3() {
    if (document.getElementById('mx-port-day')) return true;

    const section2 = document.getElementById('mx-moving-hotel');
    if (!section2) return false;

    installSection5Styles();

    section2.insertAdjacentHTML('afterend', `
      <section id="mx-port-day" class="mx-port-section membership-v3-booking-methods membership-story impact-section impact-light" data-membership-section="05" aria-labelledby="mx-port-title">
        <div class="mxp-inner partner-container impact-content">
          <div class="mxp-head">
            <h2 id="mx-port-title">크루즈 예약은<br><strong>이렇게 나뉩니다</strong></h2>
          </div>

          <div class="mxp-flow" aria-label="크루즈 예약 방법">
            <article class="mxp-step"><strong>여행사</strong></article>
            <article class="mxp-step"><strong>홈쇼핑</strong></article>
            <article class="mxp-step"><strong>상조 전환</strong></article>
            <article class="mxp-step"><strong>선사홈페이지</strong></article>
            <article class="mxp-step membership-v3-member-booking"><strong>회원제 예약</strong></article>
          </div>

        </div>
      </section>`);

    return true;
  }

  function init() {
    if (buildSection3()) return;

    let tries = 0;
    const timer = window.setInterval(() => {
      tries += 1;
      if (buildSection3() || tries >= 30) window.clearInterval(timer);
    }, 160);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
