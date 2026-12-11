---
layout: page
title: "Insights & Writings"
subtitle: "AI engineering, decision intelligence, reliability, and regional technology practice"
description: "Articles, essays, press commentary, and research notes by Vicky Feliren on production AI reliability, conformal prediction, technology risk, and Southeast Asian AI."
permalink: /writings/
redirect_from:
  - /insights/
layout-class: page writings-page
---

<nav class="writings-index" aria-label="On this page">
  <a href="#featured-essays">Featured essay</a>
  <a href="#press-coverage">Press commentary</a>
  <a href="#medium-articles">Articles</a>
  <a href="#research-notes">Research notes</a>
  <a href="#editorial-roadmap">Editorial roadmap</a>
  <a href="#field-guides">Personal philosophy &amp; field guides</a>
</nav>

<section class="writings-lead" id="featured-essays" aria-labelledby="writings-essays-title">
  <h2 id="writings-essays-title">Featured interactive essay</h2>
  <p class="section-note">I write about how technical decisions meet real operating environments, covering model reliability, calibrated stopping rules, infrastructure risk, and regional AI across Southeast Asia.</p>
  <div class="essay-feature-block essay-feature-block--single">
    <a class="essay-feature" href="/essays/knowing-when-you-dont-know/">
      <span class="essay-feature-title">Knowing when you don't know is the core safety property</span>
      <span class="essay-feature-desc">An interactive visual essay on why trustworthy AI deployment depends on recognising weak support, stopping error cascades early, and routing consequential choices to human review.</span>
      <span class="read-more">Read the interactive essay →</span>
    </a>
  </div>
</section>

{% if site.data.features %}
<section class="features-section" id="press-coverage" aria-labelledby="writings-press-title">
  <h2 id="writings-press-title">Press commentary</h2>
  <p class="section-note">Featured perspective in regional business and technology press on AI governance, compliance duties, and operational risk across Southeast Asia.</p>
  <div class="features-grid" style="margin-top:0.9rem">
    {% for feature in site.data.features %}
    <div class="feature-card{% if feature.image %} feature-card--has-img{% endif %}">
      {% if feature.image %}<img class="feature-card-img" src="{{ feature.image }}" alt="{{ feature.title }}" loading="lazy">{% endif %}
      <div class="feature-card-body">
        <div class="feature-card-top">
          {% if feature.sources %}
          <span class="feature-publication">{% for source in feature.sources %}{{ source.publication }}{% unless forloop.last %} · {% endunless %}{% endfor %}</span>
          {% else %}
          <span class="feature-publication">{{ feature.publication }}</span>
          {% endif %}
          <span class="feature-date">{{ feature.date }}</span>
        </div>
        <h3>{{ feature.title }}</h3>
        <p>{{ feature.description }}</p>
        {% if feature.sources %}
        <div class="feature-source-buttons">
          {% for source in feature.sources %}
          <a class="feature-source-btn{% if source.paywalled %} feature-source-btn--paywalled{% endif %}" href="{{ source.url }}" target="_blank" rel="noreferrer">
            Read on {{ source.publication }}{% if source.paywalled %}&thinsp;<span class="paywall-badge">Paywalled</span>{% endif %} →
          </a>
          {% endfor %}
        </div>
        {% else %}
        <a class="feature-read" href="{{ feature.url }}" target="_blank" rel="noreferrer">Read on {{ feature.publication }} →</a>
        {% endif %}
      </div>
    </div>
    {% endfor %}
  </div>
</section>
{% endif %}

<div class="writings-divider"></div>

<section aria-labelledby="medium-articles">
  <h2 id="medium-articles">Published articles
    <a href="https://medium.com/@feliren" target="_blank" rel="noreferrer" style="text-decoration:none">
      <img src="/assets/img/medium-svgrepo-com.webp" alt="Medium" style="width:22px;height:22px;vertical-align:middle;margin:0 0.25rem 0 0.45rem" loading="lazy">
      <span class="medium-badge" style="margin-left:0">@feliren</span>
    </a>
  </h2>
  <p class="section-note">Published articles spanning production AI engineering, decision intelligence, technology resilience, and personal reflections.</p>

  <div class="filter-bar" role="group" aria-label="Filter articles by category" style="margin-top:0.9rem">
    <button type="button" class="filter-pill is-active" data-filter="professional">Engineering &amp; Research</button>
    <button type="button" class="filter-pill" data-filter="Engineering">AI Engineering</button>
    <button type="button" class="filter-pill" data-filter="Research">Applied Research</button>
    <button type="button" class="filter-pill" data-filter="Personal">Personal Reflections</button>
    <button type="button" class="filter-pill" data-filter="all">All Articles</button>
  </div>
  <p class="th-count" id="thought-count" role="status" aria-live="polite" aria-atomic="true"></p>

  <div id="thoughts-container" class="thoughts-grid">
    {% for thought in site.data.thoughts %}
    <a class="thought-card{% if thought.image %} thought-card--has-img{% endif %}" href="{{ thought.url }}" target="_blank" rel="noreferrer" data-tag="{{ thought.tag }}">
      {% if thought.image %}<img class="thought-card-img" src="{{ thought.image }}" alt="" loading="lazy">{% endif %}
      <div class="thought-body">
        <div class="thought-meta">
          {% if thought.tag %}<span class="thought-tag-pill thought-tag-{{ thought.tag | downcase }}">{{ thought.topic | default: thought.tag }}</span>{% endif %}
          {% if thought.date %}<span class="thought-date">{{ thought.date }}</span>{% endif %}
        </div>
        <h3>{{ thought.title }}</h3>
        <p>{{ thought.description }}</p>
        <span class="read-more">Read article →</span>
      </div>
    </a>
    {% endfor %}
  </div>
</section>

{% if site.data.notes %}
<div class="writings-divider"></div>

<section id="research-notes" aria-labelledby="writings-notes-title">
  <h2 id="writings-notes-title">Technical reading notes</h2>
  <p class="section-note">Short critical distillations of foundational papers on statistical guarantees and internal model monitoring, examining where their assumptions hold in deployment.</p>
  <div class="notes-grid">
    {% for note in site.data.notes %}
    <article class="card--feature note-card">
      <div class="thought-meta">
        <span class="feature-publication">{{ note.venue }} {{ note.year }}</span>
        <span class="thought-date">{{ note.date }}</span>
      </div>
      <h3>{{ note.title }}</h3>
      <p class="note-paper">On <a href="{{ note.link }}" target="_blank" rel="noreferrer">{{ note.paper }} ↗</a> ({{ note.authors }})</p>
      <p class="note-take">{{ note.take }}</p>
    </article>
    {% endfor %}
  </div>
</section>
{% endif %}

<div class="writings-divider"></div>

<section id="editorial-roadmap" aria-labelledby="writings-roadmap-title">
  <h2 id="writings-roadmap-title">Upcoming editorial roadmap</h2>
  <div class="note-block" role="note" style="margin-top:0.85rem;margin-bottom:1.1rem">
    <span class="note-badge">Planned Topics</span>
    <p>Working topics in preparation across enterprise AI engineering, decision intelligence, and regional deployment. Listed transparently as forthcoming themes rather than published articles.</p>
  </div>
  <div class="roadmap-grid">
    <article class="card--mini">
      <h3>Production &amp; AI economics</h3>
      <p>Why promising AI prototypes stall before production, when simpler tabular or CPU-optimised models outperform larger models, and how to evaluate inference unit economics.</p>
    </article>
    <article class="card--mini">
      <h3>Decision intelligence for leaders</h3>
      <p>Why accuracy alone misleads commercial planners, how calibrated uncertainty intervals change budget conversations, and what executives should inspect in an AI proof of concept.</p>
    </article>
    <article class="card--mini">
      <h3>AI in Southeast Asian markets</h3>
      <p>Why global multimodal models fail silently on local languages, code-switched web text, and regional contexts, and practical ways product teams can measure localisation gaps.</p>
    </article>
  </div>
</section>

<div class="writings-divider"></div>

<section class="writings-guides" id="field-guides" aria-labelledby="writings-guides-title">
  <h2 id="writings-guides-title">Personal philosophy &amp; interactive field guides</h2>
  <p class="section-note">Interactive visual notebooks on judgement, communication, game theory, metacognition, and personal operating principles.</p>
  <div class="writings-guides-grid">
    <a class="essay-feature" href="/metacognition/">
      <span class="essay-feature-title">Metacognition</span>
      <span class="essay-feature-desc">Check what you understand when you use AI. Practise judging confidence, verifying claims, and choosing which tasks to own yourself.</span>
      <span class="read-more">Open the field guide →</span>
    </a>
    <a class="essay-feature" href="/game-theory/">
      <span class="essay-feature-title">Game Theory of Life</span>
      <span class="essay-feature-desc">Solve eight payoff matrices, inspect how repeated interaction supports cooperation, and run a risk-and-ruin simulation.</span>
      <span class="read-more">Open the interactive manual →</span>
    </a>
    <a class="essay-feature" href="/taufiq/">
      <span class="essay-feature-title">Taufiq</span>
      <span class="essay-feature-desc">Lessons from a mentor on fundamental research, specialist depth before breadth, research taste, and technical leadership.</span>
      <span class="read-more">Open the field note →</span>
    </a>
    <a class="essay-feature" href="/communication/">
      <span class="essay-feature-title">Communication 101</span>
      <span class="essay-feature-desc">Nine visual exercises on making complex explanations easy to receive for busy decision-makers and cross-functional teams.</span>
      <span class="read-more">Open the manual →</span>
    </a>
    <a class="essay-feature" href="/principles/">
      <span class="essay-feature-title">The Life Operating Principle</span>
      <span class="essay-feature-desc">A structured decision manual for high-pressure choices, built around reversibility and protecting future options.</span>
      <span class="read-more">Open the note →</span>
    </a>
    <a class="essay-feature" href="/high-agency/">
      <span class="essay-feature-title">High Agency</span>
      <span class="essay-feature-desc">An interactive visual reading of George Mack’s essay, with diagnostic exercises for examining agency in difficult decisions.</span>
      <span class="read-more">Open the note →</span>
    </a>
    <a class="essay-feature" href="/curious/">
      <span class="essay-feature-title">Stay Curious</span>
      <span class="essay-feature-desc">Notice anomalies, test competing explanations, and update when evidence earns it.</span>
      <span class="read-more">Open the field guide →</span>
    </a>
    <a class="essay-feature" href="/success-failure/">
      <span class="essay-feature-title">Success &amp; Failure</span>
      <span class="essay-feature-desc">Treat outcomes as diagnostic evidence rather than identity, separating repeatable craft from variance.</span>
      <span class="read-more">Open the manual →</span>
    </a>
    <a class="essay-feature" href="/uncertainty-and-emotions/">
      <span class="essay-feature-title">The Uncertainty Operating System</span>
      <span class="essay-feature-desc">Separate resolvable uncertainty from irreducible doubt, set an information budget, and act steadily without false guarantees.</span>
      <span class="read-more">Open the manual →</span>
    </a>
    <a class="essay-feature" href="/read-people/">
      <span class="essay-feature-title">How to Read People</span>
      <span class="essay-feature-desc">Observe baseline shifts, form competing hypotheses, and test what each predicts without pretending to read minds.</span>
      <span class="read-more">Open the field manual →</span>
    </a>
    <a class="essay-feature" href="/small-talk/">
      <span class="essay-feature-title">Small Talk as Calibration</span>
      <span class="essay-feature-desc">A practical guide to starting conversations across cultural contexts and moving naturally toward substantive discussion.</span>
      <span class="read-more">Open the manual →</span>
    </a>
    <a class="essay-feature" href="/stoic/">
      <span class="essay-feature-title">Stoic</span>
      <span class="essay-feature-desc">Marcus Aurelius and Epictetus as a searchable working manual with verbatim verified passages.</span>
      <span class="read-more">Open the note →</span>
    </a>
    <a class="essay-feature" href="/life-challenges/">
      <span class="essay-feature-title">The Silver Lining of a Difficult Life</span>
      <span class="essay-feature-desc">Examining when difficulty builds judgement and agency, and how to diagnose what a hard problem requires.</span>
      <span class="read-more">Open the field guide →</span>
    </a>
    <a class="essay-feature" href="/self-love/">
      <span class="essay-feature-title">Self-Love as Risk Control</span>
      <span class="essay-feature-desc">On sustainable capacity, governing high-endurance habits, and protecting long-term judgement.</span>
      <span class="read-more">Open the visual essay →</span>
    </a>
    <a class="essay-feature" href="/story/">
      <span class="essay-feature-title">A Method for What Breaks</span>
      <span class="essay-feature-desc">A twenty-one-part narrative essay on apprenticeship, ownership, and deciding what ability is for.</span>
      <span class="read-more">Read the narrative →</span>
    </a>
  </div>
</section>

<section class="writings-cta writings-cta-wrap" aria-labelledby="writings-cta-title">
  <div class="writings-cta-top">
    <div>
      <h2 id="writings-cta-title">Invite me to speak, run a workshop, or advise your team</h2>
      <p>I deliver conference talks, executive briefings, and technical workshops on AI reliability, decision intelligence, and production ML across Southeast Asia and internationally.</p>
    </div>
    <a class="btn btn-primary" href="/contact/?type=speaking#enquiry-composer" data-track="insights_speaking_cta">Enquire about speaking or training →</a>
  </div>
  {% include speaking-gallery.html compact=true heading_level="h3" %}
  <div class="writings-cta-foot">
    <span>Selected posters from recent talks and international hackathon recognition.</span>
    <a href="/solutions/#speaking-evidence">View all {{ site.data.speaking_gallery | size }} speaking &amp; award posters →</a>
  </div>
</section>

<script>
(function () {
  var filters = document.querySelectorAll('.writings-page .filter-pill');
  var cards = document.querySelectorAll('.thought-card');
  var countEl = document.getElementById('thought-count');

  function applyFilter(kind) {
    var visible = 0;
    cards.forEach(function (card) {
      var tag = card.getAttribute('data-tag') || '';
      var match = kind === 'all' ||
        (kind === 'professional' && (tag === 'Engineering' || tag === 'Research')) ||
        tag === kind;
      card.style.display = match ? '' : 'none';
      if (match) visible++;
    });
    if (countEl) countEl.textContent = 'Showing ' + visible + (visible === 1 ? ' article' : ' articles');
  }

  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filters.forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      applyFilter(btn.getAttribute('data-filter') || 'all');
    });
  });

  applyFilter('professional');
})();
</script>

<style>
  .writings-index {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem 1.25rem;
    margin: 0 0 2rem;
    padding: 0.9rem 0;
    border-block: 1px solid var(--line);
  }
  .writings-index a { color: var(--muted); font-size: 0.84rem; font-weight: 600; text-decoration: none; }
  .writings-index a:hover, .writings-index a:focus-visible { color: var(--accent); text-decoration: underline; }
  .writings-page section[id], .writings-page h2[id] { scroll-margin-top: 6rem; }
  .writings-lead { margin-bottom: 2rem; }
  .essay-feature-block--single { grid-template-columns: 1fr !important; margin-bottom: 1rem !important; }
  .essay-feature-block--single .essay-feature-title { max-width: 36ch; }
  .essay-feature-block--single .essay-feature-desc { max-width: 70ch; }
  .writings-guides-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem 2rem; margin-top: 1rem; }
  .writings-guides-grid .essay-feature { padding: 1.35rem 0; }
  .writings-guides-grid .essay-feature-title { font-size: clamp(1.2rem, 1.7vw, 1.5rem); }

  .notes-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.25rem; margin-top: 1rem; }
  .note-card h3 { font-size: 1.12rem; line-height: 1.35; margin: 0.25rem 0 0.45rem; color: var(--text); }
  .note-paper { margin: 0 0 0.65rem; font-size: 0.84rem; color: var(--muted); }
  .note-paper a { color: var(--text); text-decoration-color: var(--accent); text-underline-offset: 3px; }
  .note-take { margin: 0; font-size: 0.9rem; line-height: 1.65; color: var(--muted); }

  .roadmap-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; }
  .roadmap-grid h3 { font-size: 1rem; margin: 0 0 0.45rem; color: var(--text); }
  .roadmap-grid p { margin: 0; font-size: 0.88rem; line-height: 1.6; color: var(--muted); }

  .writings-cta {
    margin-top: 2.5rem;
    padding: 1.75rem;
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-lg);
    background: var(--surface);
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 1.25rem;
  }
  .writings-cta h2 { font-size: 1.25rem; margin: 0 0 0.4rem; }
  .writings-cta-top p { margin: 0; color: var(--muted); font-size: 0.92rem; line-height: 1.6; max-width: 56ch; }

  .features-section { margin-bottom: 0.5rem; }
  .features-grid { display: grid; gap: 1rem; }
  .feature-card {
    display: block;
    text-decoration: none;
    padding: var(--card-pad-lg);
    border: 1px solid var(--border-ui);
    border-radius: var(--radius-md);
    background: var(--surface);
    transition: border-color 0.2s;
    overflow: hidden;
  }
  .feature-card--has-img { padding-top: 0; }
  .feature-card-img {
    display: block;
    width: calc(100% + 2 * var(--card-pad-lg));
    margin: 0 calc(-1 * var(--card-pad-lg)) var(--card-pad-lg);
    height: 220px;
    object-fit: cover;
  }
  .feature-card-body { display: flex; flex-direction: column; }
  .feature-card:hover { border-color: var(--accent); }
  .feature-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    margin-bottom: 0.55rem;
  }
  .feature-publication {
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--accent);
  }
  .feature-date {
    font-size: 0.72rem;
    color: var(--muted);
    font-family: var(--font-mono, ui-monospace, monospace);
  }
  .feature-card h3 {
    margin: 0 0 0.4rem;
    font-size: 1.12rem;
    line-height: 1.3;
    color: var(--text);
  }
  .feature-card p {
    margin: 0;
    color: var(--muted);
    font-size: 0.88rem;
    line-height: 1.55;
  }
  .feature-read {
    display: inline-block;
    margin-top: 0.65rem;
    color: var(--accent);
    font-size: 0.78rem;
    font-weight: 700;
  }
  .feature-source-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 0.75rem;
  }
  .feature-source-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    min-height: 36px;
    padding: 0.32rem 0.8rem;
    border: 1px solid var(--border-ui);
    border-radius: 999px;
    color: var(--text);
    font-size: 0.78rem;
    font-weight: 700;
    text-decoration: none;
    transition: border-color 0.2s, background 0.2s;
  }
  .feature-source-btn:hover {
    border-color: var(--accent);
    background: color-mix(in srgb, var(--accent) 10%, transparent);
  }
  .paywall-badge {
    font-size: 0.66rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    padding: 0.1rem 0.35rem;
    border-radius: 4px;
    background: color-mix(in srgb, var(--muted) 18%, transparent);
    color: var(--muted);
  }
  .writings-divider {
    margin: 2rem 0 1.75rem;
    border-top: 1px solid var(--line);
  }

  .essay-feature-block {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2rem;
    margin: 1rem 0 2rem;
  }
  .essay-feature {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    min-width: 0;
    padding: 1.5rem 0;
    border-top: 1px solid var(--line);
    color: var(--text);
    text-decoration: none;
  }
  .essay-feature:hover .essay-feature-title {
    text-decoration: underline;
    text-decoration-color: var(--accent);
    text-underline-offset: .18em;
  }
  .essay-feature-title {
    display: block;
    max-width: 28ch;
    margin-bottom: .65rem;
    font-family: "Space Grotesk", sans-serif;
    font-size: clamp(1.35rem, 2.4vw, 1.9rem);
    font-weight: 650;
    line-height: 1.28;
    letter-spacing: -.025em;
    color: var(--text);
  }
  .essay-feature-desc { display: block; max-width: 58ch; color: var(--muted); font-size: 0.96rem; line-height: 1.68; }
  .essay-feature .read-more { display: inline-block; margin-top: 0.9rem; color: var(--accent); font-size: var(--fs-sm); font-weight: 650; }

  .th-count {
    margin: 0 0 0.75rem;
    color: var(--muted);
    font-size: 0.8rem;
  }
  .thoughts-grid {
    margin-top: 0.1rem;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.25rem;
  }
  .thought-card {
    display: block;
    text-decoration: none;
    padding: var(--card-pad-sm);
    border: 1px solid var(--line);
    border-radius: var(--radius-lg);
    background: var(--surface);
    transition: border-color 0.2s ease;
    overflow: hidden;
  }
  .thought-card--has-img { padding-top: 0; }
  .thought-card-img {
    display: block;
    width: calc(100% + 2rem);
    margin: 0 -1rem 0.85rem;
    height: 160px;
    object-fit: cover;
  }
  .thought-body { padding: 0; }
  .thought-card:hover { border-color: var(--border-ui); }
  .thought-meta {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.45rem;
  }
  .thought-tag-pill {
    font-size: 0.68rem;
    font-weight: 700;
    padding: 0.15rem 0.5rem;
    border-radius: 999px;
    letter-spacing: 0.03em;
    text-transform: uppercase;
  }
  .thought-tag-engineering { background: rgba(59, 130, 246, 0.15); color: #93c5fd; }
  .thought-tag-research    { background: rgba(139, 92, 246, 0.15); color: #c4b5fd; }
  .thought-tag-personal    { background: rgba(20, 184, 166, 0.15); color: #5eead4; }
  [data-theme="light"] .thought-tag-engineering { background: rgba(59, 130, 246, 0.12); color: #1d4ed8; }
  [data-theme="light"] .thought-tag-research    { background: rgba(139, 92, 246, 0.12); color: #6d28d9; }
  [data-theme="light"] .thought-tag-personal    { background: rgba(20, 184, 166, 0.12); color: #0f766e; }
  .thought-date {
    font-size: 0.72rem;
    color: var(--muted);
    font-family: var(--font-mono, ui-monospace, monospace);
    margin-left: auto;
  }
  .thought-card h3 {
    margin: 0;
    font-size: 1.06rem;
    line-height: 1.32;
    color: var(--text);
  }
  .thought-card p {
    margin: 0.42rem 0 0;
    color: var(--muted);
    font-size: 0.88rem;
    line-height: 1.55;
  }
  .thought-card .read-more {
    display: inline-block;
    margin-top: 0.6rem;
    color: var(--accent);
    font-size: 0.78rem;
    font-weight: 700;
  }
  .medium-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    color: var(--accent);
    font-size: 0.82rem;
    font-weight: 600;
    text-decoration: none;
    vertical-align: middle;
  }
  @media (max-width: 820px) {
    .notes-grid, .roadmap-grid { grid-template-columns: 1fr; }
  }
  @media (max-width: 680px) {
    .essay-feature-block, .writings-guides-grid, .thoughts-grid { grid-template-columns: 1fr; gap: 0.9rem; }
  }
</style>
