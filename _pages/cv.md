---
layout: page
title: "Curriculum Vitae"
subtitle: "Industry Résumé & Academic CV"
description: "Vicky Feliren's Curriculum Vitae with dedicated Industry Résumé and Academic CV views covering production machine learning, enterprise consulting, peer-reviewed publications, issued patent, education, and awards."
permalink: /cv/
extra_css: /css/about.css
hide_title: true
---

<article class="cv-page" id="cv-root" data-cv-view="industry">
  <header class="cv-hero">
    <div>
      <h1>Vicky Feliren</h1>
      <p class="cv-role-sub">AI Engineer · Applied Scientist · Consultant</p>
      <p data-cv-summary="industry">AI engineer, applied scientist, and consultant with 5+ years of experience building and running production ML systems across banking, Fortune 500 APAC consulting, civic logistics, and satellite monitoring. Combines end-to-end engineering with calibrated uncertainty methods and peer-reviewed research.</p>
      <p data-cv-summary="academic" hidden>Applied scientist studying sequential decisions under uncertainty, conformal prediction, multilingual vision-language reliability, and multimodal remote sensing. Published in ACL, IEEE Geoscience and Remote Sensing Letters, and Remote Sensing of Environment, with 5+ years of production ML engineering and Patent IDS000010594.</p>

      <div class="cv-pathway-bar" role="group" aria-label="Select CV pathway">
        <button type="button" class="filter-pill is-active" data-cv-mode="industry" aria-pressed="true">Industry Résumé</button>
        <button type="button" class="filter-pill" data-cv-mode="academic" aria-pressed="false">Academic CV</button>
        <button type="button" class="cv-print-btn" id="cv-print-btn">Print / Save PDF</button>
      </div>
    </div>
    <aside aria-label="Contact and profile links">
      <span>Vicky Feliren</span>
      <a href="mailto:vickyfeliren@gmail.com">vickyfeliren@gmail.com</a>
      <span>Jakarta, Indonesia · International</span>
      <a href="https://www.linkedin.com/in/feliren/" target="_blank" rel="noreferrer">LinkedIn · /in/feliren ↗</a>
      <a href="https://scholar.google.com/citations?user=R2LVQ7AAAAAJ&amp;hl=en" target="_blank" rel="noreferrer">Google Scholar ↗</a>
      <a href="/career-deck/industry/">Industry walking deck →</a>
      <a href="/career-deck/research/">Research walking deck →</a>
      <a href="/career-deck/consulting/">Consulting walking deck →</a>
      <a href="/career-deck/one-page/">One-page summary →</a>
    </aside>
  </header>

  <nav class="cv-nav" aria-label="CV sections">
    <a href="#experience">Experience</a>
    <a href="#selected-systems" data-cv-only="industry">Delivered Systems</a>
    <a href="#publications">Publications</a>
    <a href="#skills">Skills</a>
    <a href="#education">Education</a>
    <a href="#research-service">Patent, Teaching &amp; Talks</a>
    <a href="#recognition">Recognition</a>
  </nav>

  <div class="cv-sections-flow" id="cv-sections-flow">
    <!-- Professional & Research Experience (First in Industry view) -->
    <section class="cv-section" id="experience" data-order-industry="1" data-order-academic="3">
      <header><h2>Professional &amp; research experience</h2></header>
      <div class="cv-list">
        {% for item in site.data.experience.work_experience %}
        <article>
          <time>{{ item.dates }}</time>
          <div>
            <h3>{{ item.title }}</h3>
            <p class="cv-location">{{ item.location }}</p>
            <p>{{ item.description }}</p>
            {% if item.outcomes %}
            <ul class="cv-outcome-bullets">
              {% for out in item.outcomes %}<li>{{ out }}</li>{% endfor %}
            </ul>
            {% endif %}
          </div>
        </article>
        {% endfor %}
      </div>
    </section>

    <!-- Selected Delivered Systems (Highlighted in Industry view) -->
    <section class="cv-section" id="selected-systems" data-cv-only="industry" data-order-industry="2" data-order-academic="7">
      <header><h2>Selected delivered systems</h2></header>
      <div class="cv-list cv-list--compact">
        {% for sys in site.data.about.selected_work %}
        <article>
          <time>{{ sys.domain | split: ' · ' | first }}</time>
          <div>
            <h3><a href="{{ sys.href }}">{{ sys.headline }} →</a></h3>
            <p class="cv-location">{{ sys.metrics | join: ' · ' }}</p>
            <p>{{ sys.summary }} {{ sys.contribution }}</p>
          </div>
        </article>
        {% endfor %}
      </div>
    </section>

    <!-- Publications (First in Academic view, concise or full) -->
    <section class="cv-section" id="publications" data-order-industry="6" data-order-academic="1">
      <header><h2>Publications &amp; preprints</h2></header>
      <div class="cv-list cv-list--compact">
        {% for pub in site.data.publications %}
        <article>
          <time>{{ pub.year }}</time>
          <div>
            <h3><a href="{{ pub.url }}" target="_blank" rel="noreferrer">{{ pub.title }} ↗</a></h3>
            <p class="cv-location">{{ pub.tag }} · {{ pub.venue }}</p>
            <p>{{ pub.description }}</p>
          </div>
        </article>
        {% endfor %}
        <a class="about-inline-cta" href="/research/">Explore interactive research map &amp; abstracts <span aria-hidden="true">→</span></a>
      </div>
    </section>

    <!-- Technical & Leadership Skills -->
    <section class="cv-section" id="skills" data-order-industry="3" data-order-academic="6">
      <header><h2>Technical &amp; leadership skills</h2></header>
      <div>
        <div class="filter-bar cv-no-print" role="group" aria-label="Filter skills by group">
          <button type="button" class="filter-pill is-active" data-filter="all">All</button>
          {% for group in site.data.skills %}<button type="button" class="filter-pill" data-filter="{{ group.id }}">{{ group.group }}</button>{% endfor %}
        </div>
        <dl class="cv-skills">
          {% for group in site.data.skills %}<div class="cv-skill-group" data-kind="{{ group.id }}"><dt>{{ group.group }}</dt><dd>{{ group.items }}</dd></div>{% endfor %}
        </dl>
      </div>
    </section>

    <!-- Education -->
    <section class="cv-section" id="education" data-order-industry="4" data-order-academic="2">
      <header><h2>Education</h2></header>
      <div class="cv-list cv-list--compact">
        {% for item in site.data.experience.education %}
        <article>
          <time>{{ item.dates }}</time>
          <div>
            <h3>{{ item.title }}</h3>
            <p class="cv-location">{{ item.location }}</p>
            {% if item.description %}<p>{{ item.description }}</p>{% endif %}
          </div>
        </article>
        {% endfor %}
      </div>
    </section>

    <!-- Patent, Teaching & Speaking -->
    <section class="cv-section" id="research-service" data-order-industry="5" data-order-academic="4">
      <header><h2>Patent, teaching, and talks</h2></header>
      <div class="cv-columns">
        <div>
          <p class="column-title">Issued patent</p>
          {% for item in site.data.experience.patents %}
          <article class="cv-mini">
            <time>{{ item.dates }}</time>
            <h3>{{ item.title }}</h3>
            <p>{{ item.location }}</p>
            {% if item.description %}<p>{{ item.description }}</p>{% endif %}
          </article>
          {% endfor %}
        </div>
        <div>
          <p class="column-title">Teaching and advising</p>
          {% for item in site.data.experience.teaching %}
          <article class="cv-mini">
            <time>{{ item.dates }}</time>
            <h3>{{ item.title }}</h3>
            <p>{{ item.location }}</p>
            {% if item.description %}<p>{{ item.description }}</p>{% endif %}
          </article>
          {% endfor %}
        </div>
        <div>
          <p class="column-title">Talks and panels</p>
          {% for item in site.data.experience.talks %}
          <article class="cv-mini">
            <time>{{ item.dates }}</time>
            <h3>{% if item.url %}<a href="{{ item.url }}" target="_blank" rel="noreferrer">{{ item.title }}</a>{% else %}{{ item.title }}{% endif %}</h3>
            <p>{{ item.location }}</p>
          </article>
          {% endfor %}
        </div>
      </div>
    </section>

    <!-- Recognition & Peer Review Service -->
    <section class="cv-section" id="recognition" data-order-industry="7" data-order-academic="5">
      <header><h2>Awards and service</h2></header>
      <div class="cv-recognition-body">
        <div class="cv-awards">
          {% for key in site.data.awards %}
          {% assign award = key[1] %}
          {% if award.category %}
          <article>
            <span>{{ award.year }}</span>
            <div>
              <h3>{% if award.url %}<a href="{{ award.url }}" target="_blank" rel="noreferrer">{{ award.title }}</a>{% else %}{{ award.title }}{% endif %}</h3>
              <small>{{ award.category }}</small>
            </div>
          </article>
          {% endif %}
          {% endfor %}
        </div>
        <div class="cv-service">
          <p class="column-title">Peer review and judging</p>
          {% for item in site.data.awards.service %}
          <article>
            <h3>{{ item.role }}</h3>
            <p>{{ item.description }}</p>
          </article>
          {% endfor %}
        </div>
      </div>
    </section>
  </div>

  <footer class="cv-footer cv-no-print">
    <p>Looking to discuss an engineering role, consulting project, or research collaboration?</p>
    <a class="btn btn-primary" href="/contact/">Discuss an opportunity</a>
    <a class="btn btn-secondary" href="/usecases/">See case studies</a>
  </footer>
</article>

<script>
(function () {
  /* 1. Skills filter */
  var pills = Array.prototype.slice.call(document.querySelectorAll('#skills .filter-pill'));
  var groups = Array.prototype.slice.call(document.querySelectorAll('#skills .cv-skill-group'));
  pills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      var want = pill.getAttribute('data-filter') || 'all';
      pills.forEach(function (p) { p.classList.toggle('is-active', p === pill); });
      groups.forEach(function (g) {
        g.classList.toggle('is-hidden', want !== 'all' && g.getAttribute('data-kind') !== want);
      });
    });
  });

  /* 2. Industry Résumé vs Academic CV pathway switcher */
  var root = document.getElementById('cv-root');
  var flow = document.getElementById('cv-sections-flow');
  var modeBtns = Array.prototype.slice.call(document.querySelectorAll('[data-cv-mode]'));
  var summaries = Array.prototype.slice.call(document.querySelectorAll('[data-cv-summary]'));
  var industryOnly = Array.prototype.slice.call(document.querySelectorAll('[data-cv-only="industry"]'));

  function setMode(mode, pushUrl) {
    var clean = mode === 'academic' ? 'academic' : 'industry';
    if (root) root.setAttribute('data-cv-view', clean);
    modeBtns.forEach(function (btn) {
      var on = btn.getAttribute('data-cv-mode') === clean;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    summaries.forEach(function (p) {
      p.hidden = p.getAttribute('data-cv-summary') !== clean;
    });
    industryOnly.forEach(function (el) {
      el.hidden = clean === 'academic';
    });
    if (flow) {
      var attr = clean === 'academic' ? 'data-order-academic' : 'data-order-industry';
      var secs = Array.prototype.slice.call(flow.querySelectorAll('.cv-section'));
      secs.sort(function (a, b) {
        return Number(a.getAttribute(attr) || 99) - Number(b.getAttribute(attr) || 99);
      });
      secs.forEach(function (s) { flow.appendChild(s); });
    }
    if (pushUrl && window.history && window.history.replaceState) {
      var url = new URL(window.location.href);
      url.searchParams.set('view', clean);
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    }
    if (pushUrl && typeof window.vfTrackSignal === 'function') {
      window.vfTrackSignal('cv_pathway_switch', { cv_view: clean });
    }
  }

  modeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setMode(btn.getAttribute('data-cv-mode'), true);
    });
  });

  try {
    var initial = new URLSearchParams(window.location.search).get('view');
    if (initial === 'academic' || window.location.hash === '#academic') {
      setMode('academic', false);
    } else {
      setMode('industry', false);
    }
  } catch (e) {}

  /* 3. Print / Save PDF action */
  var printBtn = document.getElementById('cv-print-btn');
  if (printBtn) {
    printBtn.addEventListener('click', function () {
      groups.forEach(function (g) { g.classList.remove('is-hidden'); });
      if (typeof window.vfTrackSignal === 'function') {
        window.vfTrackSignal('cv_print_pdf', { cv_view: root ? root.getAttribute('data-cv-view') : 'industry' });
      }
      window.print();
    });
  }
}());
</script>
