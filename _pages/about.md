---
layout: page
seo_title: "Vicky Feliren | AI Engineer, Applied Scientist & Consultant"
title: "Vicky Feliren"
subtitle: "AI Engineer · Applied Scientist · Consultant"
description: "Vicky Feliren is an AI engineer, applied scientist, and consultant focused on reliable machine learning systems, decision intelligence, computer vision, and practical AI implementation. Explore his work, experience, and collaboration opportunities."
permalink: /
redirect_from:
  - /about/
extra_css: /css/about.css
extra_js: /js/components/about-decisions.js
hide_title: true
motion_scene: record
---
<article class="about-story">
  <!-- Section A: Hero -->
  <header class="about-story-hero">
    <div class="about-story-copy">
      <p class="about-role-line"><strong>Vicky Feliren</strong> <span aria-hidden="true">·</span> AI Engineer <span aria-hidden="true">·</span> Applied Scientist <span aria-hidden="true">·</span> Consultant</p>
      <h1>Making AI work where it matters.</h1>
      <p class="about-story-lead">I help organisations turn complex AI into reliable, efficient systems that solve meaningful problems and support better decisions. My work combines production machine learning, enterprise AI consulting, computer vision, forecasting, and applied research.</p>
      <div class="about-story-actions">
        <a class="btn btn-primary" href="/contact/" data-track="hero_discuss_opportunity">Discuss an opportunity</a>
        <a class="btn btn-secondary" href="/usecases/" data-track="hero_explore_work">Explore selected work</a>
        <a class="about-text-link" href="/solutions/" data-track="hero_solutions">View solutions <span aria-hidden="true">→</span></a>
      </div>
      <p class="about-hero-location">Based in Jakarta, Indonesia. Open to international roles, consulting projects, and research collaborations.</p>
    </div>
    <figure class="about-portrait">
      <div class="about-portrait-frame">
        <picture>
          <source type="image/webp" srcset="/assets/img/profile-450.webp 450w, /assets/img/profile.webp 880w" sizes="(max-width: 760px) 55vw, 390px">
          <img src="/assets/img/profile.webp" alt="Vicky Feliren, AI Engineer, Applied Scientist, and Consultant" width="880" height="880" fetchpriority="high">
        </picture>
      </div>
      <figcaption>Vicky Feliren · Jakarta, Indonesia</figcaption>
    </figure>
  </header>

  <!-- Section B: Evidence of Impact -->
  {% if site.data.about.stats %}
  <section class="home-section home-section--tight" aria-labelledby="home-impact-title">
    <div class="home-section-head">
      <h2 id="home-impact-title">Evidence of impact</h2>
      <p>Verified outcomes across production financial services, Fortune 500 APAC consulting, geospatial intelligence, and peer-reviewed research.</p>
    </div>
    <div id="stat-strip" class="stat-strip reveal-group" role="list" aria-label="Verified professional and scientific record">
      {% for stat in site.data.about.stats %}
      <div class="stat-item reveal" role="listitem">
        <span class="stat-value">{% if stat.count == 'publications' %}{{ site.data.publications | size }} papers{% else %}{{ stat.value }}{% endif %}</span>
        <span class="stat-label">{{ stat.label }}</span>
        <span class="stat-detail">{{ stat.detail }}</span>
      </div>
      {% endfor %}
    </div>
  </section>
  {% endif %}

  <!-- Section C: How I Create Value -->
  {% if site.data.about.capabilities %}
  <section class="home-section" id="capabilities" aria-labelledby="home-value-title">
    <div class="home-section-head">
      <div>
        <h2 id="home-value-title">How I create value</h2>
        <p>Practical capabilities connecting statistical rigour with dependable engineering and commercial decisions.</p>
      </div>
      <a class="about-inline-cta" href="/solutions/">Explore all offerings <span aria-hidden="true">→</span></a>
    </div>
    <div class="home-cap-grid">
      {% for cap in site.data.about.capabilities %}
      <article class="card--feature home-cap-card">
        <h3>{{ cap.title }}</h3>
        <p>{{ cap.description }}</p>
        <div class="home-cap-links">
          <a href="{{ cap.proof_href }}">Case study · {{ cap.proof_label }} <span aria-hidden="true">→</span></a>
          <a class="home-cap-secondary" href="{{ cap.solution_href }}">{{ cap.solution_label }}</a>
        </div>
      </article>
      {% endfor %}
    </div>
  </section>
  {% endif %}

  <!-- Section D: Selected Business and Engineering Impact -->
  {% if site.data.about.selected_work %}
  <section class="home-section" id="selected-impact" aria-labelledby="home-work-title">
    <div class="home-section-head">
      <div>
        <h2 id="home-work-title">Selected business and engineering impact</h2>
        <p>Systems built for production reliability, commercial decision support, environmental oversight, and model safety.</p>
      </div>
      <a class="about-inline-cta" href="/usecases/">Browse all {{ site.data.usecases.usecases | size }} case studies <span aria-hidden="true">→</span></a>
    </div>
    <div class="home-work-list">
      {% for item in site.data.about.selected_work %}
      {% assign banner = site.data.uc_banners[item.id] %}
      <article class="card--feature home-work-card">
        <div class="home-work-body">
          <p class="home-work-domain">{{ item.domain }}</p>
          <h3><a href="{{ item.href }}">{{ item.headline }}</a></h3>
          <p class="home-work-summary">{{ item.summary }}</p>
          <p class="home-work-role"><strong>Contribution.</strong> {{ item.contribution }}</p>
          <ul class="home-work-metrics" aria-label="Verified operational metrics">
            {% for m in item.metrics %}<li>{{ m }}</li>{% endfor %}
          </ul>
          <a class="about-inline-cta" href="{{ item.href }}">Read full case study <span aria-hidden="true">→</span></a>
        </div>
        {% if banner %}
        <a class="home-work-visual" href="{{ item.href }}" tabindex="-1" aria-hidden="true">
          <img class="uc-flow-img" src="/assets/img/usecases/{{ item.id }}.webp" data-src-dark="/assets/img/usecases/{{ item.id }}.webp" data-src-light="/assets/img/usecases/{{ item.id }}-light.webp" alt="" width="1320" height="600" loading="lazy" decoding="async">
        </a>
        {% endif %}
      </article>
      {% endfor %}
    </div>
  </section>
  {% endif %}

  <!-- Visual track record interlude -->
  <div data-scene-slot></div>

  <!-- Section E: Professional Experience and Trust -->
  {% if site.data.about.experience_snapshot %}
  <section class="home-section" id="background" aria-labelledby="about-background-title">
    <div class="home-section-head">
      <div>
        <h2 id="about-background-title">Professional experience and affiliations</h2>
        <p>Track record across enterprise consulting, production financial ML, civic analytics, and international research consortia.</p>
      </div>
      <div class="home-section-links">
        <a class="about-inline-cta" href="/experience/">Full experience <span aria-hidden="true">→</span></a>
        <a class="about-inline-cta" href="/cv/">Industry &amp; Academic CV <span aria-hidden="true">→</span></a>
      </div>
    </div>
    <div class="home-exp-list">
      {% for exp in site.data.about.experience_snapshot %}
      <article class="home-exp-row">
        <div class="home-exp-org">
          <h3>{{ exp.organisation }}</h3>
          <span class="home-exp-dates">{{ exp.dates }}</span>
          <span class="home-exp-relation">{{ exp.relation }}</span>
        </div>
        <div class="home-exp-detail">
          <p class="home-exp-role">{{ exp.role }}</p>
          <p>{{ exp.summary }}</p>
        </div>
      </article>
      {% endfor %}
    </div>
  </section>
  {% endif %}

  <!-- Section F: Research as a Competitive Advantage -->
  <section class="about-overview-section about-research" id="research-interests" aria-labelledby="about-research-title">
    <header class="home-section-head">
      <div>
        <h2 id="about-research-title">Research that strengthens real-world AI</h2>
        <p>Scientific depth as a practical advantage when building systems for high-consequence environments.</p>
      </div>
      <div class="home-section-links">
        <a class="about-inline-cta" href="/research/">Explore research &amp; papers <span aria-hidden="true">→</span></a>
        <a class="about-inline-cta" href="https://scholar.google.com/citations?user=R2LVQ7AAAAAJ&hl=en" target="_blank" rel="noreferrer">Google Scholar <span aria-hidden="true">↗</span></a>
      </div>
    </header>
    <div class="about-research-content">
      <div class="about-overview-copy">
        <p>My research examines how intelligent systems make decisions when information is incomplete, conditions shift, or errors carry meaningful costs. Each action an agent takes changes the evidence it encounters next.</p>
        <p>Studying conformal prediction, uncertainty calibration, and internal model signals directly informs how I engineer production AI. It helps teams measure when a model can act automatically and when a decision requires human review.</p>
        <a class="about-inline-cta" href="/research/">View publications and open research questions <span aria-hidden="true">→</span></a>
      </div>

      <figure class="about-decision-example" data-about-decisions aria-labelledby="about-example-title">
        <figcaption>
          <h3 id="about-example-title">Each choice changes the next decision.</h3>
          <p>An autonomous or decision-support system reaches an unfamiliar state.</p>
        </figcaption>
        <svg class="about-decision-diagram about-decision-diagram--wide" viewBox="0 0 760 245" role="img" aria-labelledby="about-diagram-title about-diagram-desc">
          <title id="about-diagram-title">Evidence and decisions form a sequence</title>
          <desc id="about-diagram-desc">Available evidence informs the next step. That step changes later evidence, which informs the next decision.</desc>
          <defs><marker id="about-arrow-wide" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" /></marker></defs>
          <g class="about-diagram-nodes">
            <rect x="20" y="35" width="205" height="76" rx="5" />
            <rect x="280" y="35" width="190" height="76" rx="5" />
            <rect x="525" y="35" width="215" height="76" rx="5" />
          </g>
          <g class="about-diagram-labels" text-anchor="middle">
            <text x="122" y="78">Available evidence</text>
            <text x="375" y="78">Choose the next step</text>
            <text x="632" y="78" data-about-next>Later evidence</text>
          </g>
          <g class="about-diagram-arrows" marker-end="url(#about-arrow-wide)">
            <path d="M 230 73 H 271" />
            <path d="M 475 73 H 516" />
            <path class="about-diagram-feedback" d="M 632 119 V 178 H 122 V 119" />
          </g>
          <text class="about-diagram-note" x="380" y="222" text-anchor="middle">Later evidence informs the next decision.</text>
        </svg>
        <svg class="about-decision-diagram about-decision-diagram--narrow" viewBox="0 0 320 295" role="img" aria-labelledby="about-diagram-mobile-title about-diagram-mobile-desc">
          <title id="about-diagram-mobile-title">Evidence and decisions form a sequence</title>
          <desc id="about-diagram-mobile-desc">Available evidence informs the next step. That step changes later evidence, which informs the next decision.</desc>
          <defs><marker id="about-arrow-narrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" /></marker></defs>
          <g class="about-diagram-nodes">
            <rect x="25" y="10" width="245" height="62" rx="5" />
            <rect x="25" y="110" width="245" height="62" rx="5" />
            <rect x="25" y="210" width="245" height="62" rx="5" />
          </g>
          <g class="about-diagram-labels" text-anchor="middle">
            <text x="147" y="47">Available evidence</text>
            <text x="147" y="147">Choose the next step</text>
            <text x="147" y="247" data-about-next>Later evidence</text>
          </g>
          <g class="about-diagram-arrows" marker-end="url(#about-arrow-narrow)">
            <path d="M 147 78 V 101" />
            <path d="M 147 178 V 201" />
            <path class="about-diagram-feedback" d="M 276 241 H 306 V 41 H 279" />
          </g>
        </svg>
        <div class="about-decision-controls" data-about-controls hidden>
          <p id="about-choice-instruction">Choose the system’s next step.</p>
          <div class="about-decision-buttons" role="group" aria-labelledby="about-choice-instruction">
            <button type="button" data-about-choice="act" aria-pressed="false" aria-controls="about-decision-outcomes">Act</button>
            <button type="button" data-about-choice="gather" aria-pressed="false" aria-controls="about-decision-outcomes">Gather evidence</button>
            <button type="button" data-about-choice="help" aria-pressed="false" aria-controls="about-decision-outcomes">Ask for help</button>
          </div>
        </div>
        <div id="about-decision-outcomes" data-about-outcomes aria-live="polite" aria-atomic="true">
          <ul class="about-decision-outcomes">
            <li data-about-outcome="act" data-next-label="The corridor ahead"><strong>Act</strong><p>The agent commits to a move. Its next decision depends on the state that action creates.</p></li>
            <li data-about-outcome="gather" data-next-label="More observations"><strong>Gather evidence</strong><p>The agent inspects additional signals before committing to a costly action.</p></li>
            <li data-about-outcome="help" data-next-label="Human guidance"><strong>Ask for help</strong><p>The agent pauses when support weakens and routes the decision for human guidance.</p></li>
          </ul>
        </div>
      </figure>
    </div>
  </section>
</article>

<div class="home-tail">
  <!-- Section G: Insights -->
  <section class="section insights-section reveal" id="insights" aria-labelledby="home-insights-title">
    <div class="insights-hd">
      <h2 id="home-insights-title">Insights and media commentary</h2>
      <a href="/writings/" class="insights-view-all">Explore all insights →</a>
    </div>
    <p class="section-note">Articles and commentary on production AI reliability, uncertainty in commercial decisions, infrastructure risk, and AI governance across Southeast Asia.</p>

    {% assign feature = site.data.features | first %}
    {% if feature %}
    {% assign feat_src = feature.sources | where: "publication", "The Business Times" | first | default: feature.sources.first %}
    <a class="insight-feature reveal" href="{{ feat_src.url }}" target="_blank" rel="noreferrer">
      {% if feature.image %}<img class="insight-feature-img" src="{{ feature.image }}" alt="" loading="lazy" width="640" height="360">{% endif %}
      <div class="insight-feature-body">
        <span class="insight-feature-badge">Featured in {{ feat_src.publication }} &amp; Tech in Asia</span>
        <h3>{{ feature.title }}</h3>
        <p>{{ feature.description }}</p>
        <span class="insight-read">Read in {{ feat_src.publication }} →</span>
      </div>
    </a>
    {% endif %}

    <a class="insight-essay reveal" href="/essays/knowing-when-you-dont-know/">
      <h3>Knowing when you don't know is the core safety property</h3>
      <p>Interactive essay on why dependable deployment depends on calibrated stopping and human escalation rules.</p>
      <span class="insight-read">Read the interactive essay →</span>
    </a>

    <div class="insights-grid reveal-group">
      {% for thought in site.data.thoughts limit:3 %}
      <a class="insight-card reveal{% if thought.image %} insight-card--has-img{% endif %}" href="{{ thought.url }}" target="_blank" rel="noreferrer">
        {% if thought.image %}<img class="card-cover" src="{{ thought.image }}" alt="" loading="lazy" width="640" height="360">{% endif %}
        <div class="insight-card-body">
          <h3>{{ thought.title }}</h3>
          <p>{{ thought.description }}</p>
          <span class="insight-read">Read article →</span>
        </div>
      </a>
      {% endfor %}
    </div>
  </section>

  <!-- Section H: Opportunities and Engagement -->
  {% if site.data.about.opportunity_types %}
  <section class="home-section" id="opportunities" aria-labelledby="home-opp-title">
    <div class="home-section-head">
      <div>
        <h2 id="home-opp-title">Ways we can work together</h2>
        <p>I am interested in roles, projects, and partnerships where technical depth, independent problem-solving, and practical execution create lasting value.</p>
      </div>
      <a class="about-inline-cta" href="/contact/">View engagement pathways <span aria-hidden="true">→</span></a>
    </div>
    <div class="home-opp-grid">
      {% for opp in site.data.about.opportunity_types %}
      <a class="card--mini home-opp-card" href="{{ opp.href }}">
        <h3>{{ opp.title }}</h3>
        <p>{{ opp.detail }}</p>
        <span class="home-opp-cta">Discuss this pathway <span aria-hidden="true">→</span></span>
      </a>
      {% endfor %}
    </div>
  </section>
  {% endif %}

  <!-- Section I: Final CTA -->
  <section class="section collab-section reveal" aria-labelledby="home-final-cta-title">
    <h2 class="collab-heading" id="home-final-cta-title">Let's build something that matters.</h2>
    <p class="collab-sub">If you are developing an AI product, improving a deployed system, investigating a challenging technical problem, or building an ambitious team, I would be glad to discuss how I can contribute.</p>
    <div class="collab-actions">
      <a href="/contact/" class="btn btn-primary" data-track="footer_cta_conversation">Start a conversation →</a>
      <a href="/solutions/" class="btn btn-secondary" data-track="footer_cta_solutions">Explore how I can help</a>
    </div>
  </section>
</div>
