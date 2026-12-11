---
layout: page
title: "Solutions & Capabilities"
subtitle: "Practical AI engineering, decision intelligence, and applied research"
description: "Explore how Vicky Feliren helps organisations design, evaluate, govern, and deploy reliable machine learning systems across AI evaluation, production ML, forecasting, computer vision, prototyping, technical enablement, and AI governance."
permalink: /solutions/
redirect_from:
  - /services/
hide_title: true
extra_css: /css/portfolio-modern.css
---
{% assign sol = site.data.solutions %}
<article class="modern-portfolio solutions-page">
  <header class="mp-hero">
    <div>
      <h1>{{ sol.intro.headline }}</h1>
      <p class="mp-lead">{{ sol.intro.lead }}</p>
      <div class="mp-actions">
        <a class="btn btn-primary" href="/contact/?type=consulting#enquiry-composer" data-track="solutions_hero_cta">Discuss your AI project</a>
        <a class="mp-text-link" href="/usecases/">Explore verified case studies →</a>
      </div>
    </div>
    <aside class="uc-hero-proof" aria-label="Engagement approach">
      <strong>How engagements work</strong>
      <ul>
        {% for item in sol.engagement_steps %}
        <li><strong>{{ item.step }}.</strong> {{ item.detail }}</li>
        {% endfor %}
      </ul>
    </aside>
  </header>

  <div class="note-block sol-note" role="note">
    <span class="note-badge">Scope &amp; Fit</span>
    <p>{{ sol.intro.note }}</p>
  </div>

  <nav class="sol-jump" aria-label="Jump to an offering">
    {% for item in sol.offerings %}
    <a href="#{{ item.id }}">{{ item.title }}</a>
    {% endfor %}
    <a href="#speaking-evidence">Speaking &amp; Award Proof</a>
  </nav>

  <section class="mp-section sol-section" aria-labelledby="sol-list-title">
    <header class="mp-section-head">
      <div><h2 id="sol-list-title">Professional offerings</h2></div>
      <p>{{ sol.offerings | size }} capability areas backed by deployed production systems, Fortune 500 consulting work, patented methods, regional AI governance commentary, and peer-reviewed publications.</p>
    </header>

    <div class="sol-list">
      {% for item in sol.offerings %}
      <article class="card--feature sol-card" id="{{ item.id }}" aria-labelledby="title-{{ item.id }}">
        <div class="sol-card-top">
          <div>
            <h3 id="title-{{ item.id }}">{{ item.title }}</h3>
            <p class="sol-summary">{{ item.summary }}</p>
          </div>
          <a class="btn btn-secondary sol-cta" href="{{ item.cta_href }}">{{ item.cta_label }} →</a>
        </div>

        <div class="sol-relevance">
          <p><strong>Why it matters commercially.</strong> {{ item.business_relevance }}</p>
          <p class="sol-plain">{{ item.plain_translation }}</p>
        </div>

        <div class="sol-columns">
          <div>
            <h4>Potential scope</h4>
            <ul>
              {% for s in item.scope %}<li>{{ s }}</li>{% endfor %}
            </ul>
          </div>
          <div>
            <h4>Illustrative deliverables</h4>
            <ul>
              {% for d in item.deliverables %}<li>{{ d }}</li>{% endfor %}
            </ul>
          </div>
        </div>

        <div class="sol-evidence">
          <span>Demonstrated in my work</span>
          <div class="sol-evidence-links">
            {% for ev in item.evidence %}
            <a href="{{ ev.href }}"{% if ev.href contains 'http' %} target="_blank" rel="noreferrer"{% endif %}>{{ ev.label }} <span aria-hidden="true">{% if ev.href contains 'http' %}↗{% else %}→{% endif %}</span></a>
            {% endfor %}
          </div>
        </div>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="mp-section sol-speaking-section" id="speaking-evidence" aria-labelledby="sol-speaking-title">
    <header class="mp-section-head">
      <div><h2 id="sol-speaking-title">Speaking, workshops and competition evidence</h2></div>
      <p>Official event posters, hands-on workshops, research poster presentation, and competition winner recognition across AI safety, data science, and Python communities. Click any poster to view full resolution.</p>
    </header>
    {% include speaking-gallery.html heading_level="h3" %}
  </section>

  <section class="mp-section sol-closing" aria-labelledby="sol-closing-title">
    <header class="mp-section-head">
      <div><h2 id="sol-closing-title">Need an independent assessment or hands-on builder?</h2></div>
      <p>Share the decision, system, or bottleneck your team is working on. We can determine quickly whether a focused consulting engagement, technical partnership, or full-time role makes sense.</p>
    </header>
    <div class="mp-actions">
      <a class="btn btn-primary" href="/contact/?type=consulting#enquiry-composer" data-track="solutions_bottom_cta">Start a scoped conversation →</a>
      <a class="btn btn-secondary" href="/experience/">Review professional experience</a>
    </div>
  </section>
</article>
