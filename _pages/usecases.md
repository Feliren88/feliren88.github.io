---
layout: page
title: "Selected Work & Case Studies"
subtitle: "Production machine learning, enterprise AI consulting, geospatial intelligence, and applied research"
description: "Case studies by Vicky Feliren covering production banking ML, Fortune 500 APAC forecasting, real-time fraud detection, satellite flood and mining intelligence, and multilingual AI reliability."
permalink: /usecases/
redirect_from:
  - /selected-work/
hide_title: true
extra_css: /css/portfolio-modern.css
---
<article class="modern-portfolio usecases-modern">
  <header class="mp-hero uc-modern-hero">
    <div>
      <h1>Case studies from production systems, consulting, and research.</h1>
      <p class="mp-lead">They include production banking services, Fortune 500 forecasting, a patented satellite pipeline, and peer-reviewed studies. Each label says what kind of work it was, from production system to prototype.</p>
      <div class="mp-actions">
        <a class="btn btn-primary" href="#featured-cases">Featured cases</a>
        <a class="btn btn-secondary" href="#case-index">Browse all {{ site.data.usecases.usecases | size }} cases</a>
        <a class="mp-text-link" href="/solutions/">See what I offer →</a>
      </div>
    </div>
    <aside class="uc-hero-proof" aria-label="Case study structure">
      <strong>Each case study covers</strong>
      <ul>
        <li>The problem and what was at stake</li>
        <li>My role and what I owned</li>
        <li>Architecture, trade-offs, and deployment</li>
        <li>Measured results and known limits</li>
      </ul>
    </aside>
  </header>

  <section class="mp-section" id="featured-cases" aria-labelledby="uc-featured-title">
    <header class="mp-section-head">
      <div><h2 id="uc-featured-title">Featured cases</h2></div>
      <p>These 7 cover banking call-centre AI agents, Tier-1 banking face e-KYC, PayLater alternative credit scoring, APAC media forecasting, payment fraud, flood mapping, and multilingual AI safety.</p>
    </header>
    <div class="uc-feature-list">
      {% assign featured_ids = 'banking-call-center-agentic-ai,biometric-authentication-ekyc,alternative-credit-scoring-paylater,share-of-voice-forecasting,fraud-detection-pipeline,procaenet-flood-segmentation,multilingual-vlm-crossmodal-conflict' | split:',' %}
      {% for featured_id in featured_ids %}
      {% assign uc = site.data.usecases.usecases | where:'id',featured_id | first %}
      {% assign banner = site.data.uc_banners[uc.id] %}
      {% assign preview = site.data.usecases.featured_summaries[uc.id] %}
      <article class="uc-feature uc-entry{% unless banner %} uc-feature--text{% endunless %}" data-category="{{ uc.category }}" data-domains="{{ uc.domains | join: ' ' }}" data-index="{{ forloop.index }}">
        {% if banner %}
        <div class="uc-feature-visual">
          <a href="/usecases/{{ uc.id }}/">
            <img class="uc-flow-img" src="/assets/img/usecases/{{ uc.id }}.webp" data-src-dark="/assets/img/usecases/{{ uc.id }}.webp" data-src-light="/assets/img/usecases/{{ uc.id }}-light.webp" alt="{{ banner.alt }}" width="1320" height="600" loading="{% if forloop.first %}eager{% else %}lazy{% endif %}" decoding="async">
          </a>
        </div>
        {% endif %}
        <div class="uc-feature-copy">
          <h3><a href="/usecases/{{ uc.id }}/">{{ uc.title }}</a></h3>
          <div class="uc-feature-meta">
            <span>{{ uc.work_type | default: uc.category }}</span>
            <span>·</span>
            <span>{{ uc.role }}</span>
          </div>
          <p class="uc-feature-hook">{{ preview.hook }}</p>
          <dl>
            <div><dt>Problem</dt><dd>{{ preview.problem }}</dd></div>
            <div><dt>Approach</dt><dd>{{ preview.method }}</dd></div>
            <div><dt>Outcomes</dt><dd>{{ preview.evidence }}</dd></div>
            <div><dt>Scope and status</dt><dd>{{ preview.limit }}</dd></div>
          </dl>
          <div class="uc-feature-footer">
            <div class="uc-tags">{% for tag in uc.tags limit:4 %}<span class="uc-tag">{{ tag }}</span>{% endfor %}</div>
            <a href="/usecases/{{ uc.id }}/">Read the full case →</a>
          </div>
        </div>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="mp-section uc-index" id="case-index" aria-labelledby="uc-all-title">
    <header class="mp-section-head">
      <div><h2 id="uc-all-title">All case studies</h2></div>
      <p>{{ site.data.usecases.wip_notice }}</p>
    </header>

    {% assign all_count = site.data.usecases.usecases | size %}
    <div class="mp-filter-rail">
      <div class="filter-bar" role="group" aria-label="Filter case studies by domain or capability">
        <button type="button" class="filter-pill is-active" data-filter="all">All <span>{{ all_count }}</span></button>
        {% for dom in site.data.usecases.filter_domains %}
          {% assign dom_count = 0 %}
          {% for u in site.data.usecases.usecases %}{% if u.domains contains dom.id %}{% assign dom_count = dom_count | plus: 1 %}{% endif %}{% endfor %}
          <button type="button" class="filter-pill" data-filter="{{ dom.id }}">{{ dom.label }} <span>{{ dom_count }}</span></button>
        {% endfor %}
      </div>
      <p class="uc-result-count" id="uc-result-count" role="status" aria-live="polite"></p>
    </div>

    <div class="uc-index-list" id="uc-grid">
      {% for uc in site.data.usecases.usecases %}
      {% assign ext_link = nil %}
      {% if uc.link contains '://' %}{% assign ext_link = uc.link %}{% endif %}
      {% assign ext_link = ext_link | default: uc.arxiv %}
      {% unless ext_link %}{% if uc.doi %}{% assign ext_link = 'https://doi.org/' | append: uc.doi %}{% endif %}{% endunless %}
      {% assign banner = site.data.uc_banners[uc.id] %}
      <article class="uc-index-row uc-entry{% unless banner %} uc-index-row--text{% endunless %}" data-category="{{ uc.category }}" data-domains="{{ uc.domains | join: ' ' }}" data-index="{{ forloop.index }}">
        {% if banner %}
        <a class="uc-index-image" href="/usecases/{{ uc.id }}/">
          <img class="uc-flow-img" src="/assets/img/usecases/{{ uc.id }}.webp" data-src-dark="/assets/img/usecases/{{ uc.id }}.webp" data-src-light="/assets/img/usecases/{{ uc.id }}-light.webp" alt="{{ banner.alt }}" width="1320" height="600" loading="lazy" decoding="async">
        </a>
        {% endif %}
        <div class="uc-index-copy">
          <div>
            <span class="uc-category">{{ uc.work_type | default: uc.category }}</span>
            <span class="uc-venue-name">{% if uc.venue contains 'Scientist' or uc.venue contains 'Engineer' %}{{ uc.venue }}{% else %}{{ uc.venue }} · {{ uc.role }}{% endif %}</span>
          </div>
          <h3><a href="/usecases/{{ uc.id }}/">{{ uc.title }}</a></h3>
          <p>{{ uc.hook | default: uc.situation | strip_html | truncatewords: 30 }}</p>
          <div class="uc-tags">
            {% for tag in uc.tags limit:3 %}<span class="uc-tag">{{ tag }}</span>{% endfor %}
            {% if uc.tags.size > 3 %}<span class="uc-tag uc-tag--more">+{{ uc.tags.size | minus:3 }}</span>{% endif %}
          </div>
        </div>
        <div class="uc-index-actions">
          {% if ext_link %}<a href="{{ ext_link }}" target="_blank" rel="noreferrer" aria-label="View external publication or repository for {{ uc.title }}">Source ↗</a>{% endif %}
          <a class="uc-case-link" href="/usecases/{{ uc.id }}/">Read case →</a>
        </div>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="mp-section sol-closing" aria-labelledby="uc-cta-title">
    <header class="mp-section-head">
      <div><h2 id="uc-cta-title">Working on a similar problem?</h2></div>
      <p>I can apply these methods as a consultant or as a full-time engineer.</p>
    </header>
    <div class="mp-actions">
      <a class="btn btn-primary" href="/contact/#enquiry-composer" data-track="usecases_bottom_cta">Discuss an opportunity →</a>
      <a class="btn btn-secondary" href="/solutions/">See what I offer</a>
    </div>
  </section>
</article>

<script>
(function () {
  var btns = document.querySelectorAll('.usecases-modern .filter-pill');
  var entries = document.querySelectorAll('#uc-grid .uc-entry');
  var count = document.getElementById('uc-result-count');

  function apply(filter) {
    var visible = 0;
    entries.forEach(function (entry) {
      var doms = (entry.getAttribute('data-domains') || '').split(/\s+/);
      var cat = entry.getAttribute('data-category') || '';
      var show = filter === 'all' || doms.indexOf(filter) !== -1 || cat === filter;
      entry.hidden = !show;
      if (show) visible++;
    });
    if (count) count.textContent = visible + (visible === 1 ? ' case study' : ' case studies');
  }

  btns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      btns.forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      apply(btn.getAttribute('data-filter') || 'all');
    });
  });

  try {
    var q = new URLSearchParams(window.location.search).get('domain');
    if (q) {
      var targetBtn = document.querySelector('.usecases-modern .filter-pill[data-filter="' + q.replace(/[^a-z0-9_-]/gi, '') + '"]');
      if (targetBtn) { targetBtn.click(); return; }
    }
  } catch (e) {}

  apply('all');
})();
</script>
