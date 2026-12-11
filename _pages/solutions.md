---
layout: page
title: "Solutions & Capabilities"
subtitle: "Practical AI engineering, decision intelligence, and applied research"
description: "Explore how Vicky Feliren helps organisations design, evaluate, govern, and deploy reliable machine learning systems across AI evaluation, production ML, agentic AI, forecasting, computer vision, prototyping, team training, and AI governance."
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
        <a class="mp-text-link" href="/career-deck/consulting/">Consulting walking deck →</a>
        <a class="mp-text-link" href="/usecases/">See the case studies →</a>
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
    <span class="note-badge">Scope and fit</span>
    <p>{{ sol.intro.note }}</p>
  </div>

  <nav class="sol-jump" aria-label="Jump to an offering">
    {% for item in sol.offerings %}
    <a href="#{{ item.id }}">{{ item.title }}</a>
    {% endfor %}
    <a href="#speaking-evidence">Talks and awards</a>
  </nav>

  <section class="mp-section sol-section" aria-labelledby="sol-list-title">
    <header class="mp-section-head">
      <div><h2 id="sol-list-title">What I offer</h2></div>
      <p>Each of these {{ sol.offerings | size }} areas links to work I have done. That includes production systems, consulting projects, a patent, press commentary, and published papers.</p>
    </header>

    <div class="sol-list">
      {% for item in sol.offerings %}
      <article class="sol-card" id="{{ item.id }}" aria-labelledby="title-{{ item.id }}">
        <div class="sol-card-rail">
          <h3 id="title-{{ item.id }}">{{ item.title }}</h3>
          <p class="sol-summary">{{ item.summary }}</p>
          <a class="btn btn-secondary sol-cta" href="{{ item.cta_href }}">{{ item.cta_label }}</a>
        </div>

        <div class="sol-card-body">
          <div class="sol-relevance">
            <p><strong>Why it matters commercially.</strong> {{ item.business_relevance }}</p>
            <p class="sol-plain">{{ item.plain_translation }}</p>
          </div>

          <div class="sol-columns">
            <div>
              <h4>Scope</h4>
              <ul>
                {% for s in item.scope %}<li>{{ s }}</li>{% endfor %}
              </ul>
            </div>
            <div>
              <h4>Example deliverables</h4>
              <ul>
                {% for d in item.deliverables %}<li>{{ d }}</li>{% endfor %}
              </ul>
            </div>
          </div>

          <div class="sol-evidence">
            <span>Where I have done this</span>
            <div class="sol-evidence-links">
              {% for ev in item.evidence %}
              <a href="{{ ev.href }}"{% if ev.href contains 'http' %} target="_blank" rel="noreferrer"{% endif %}>{{ ev.label }}{% if ev.href contains 'http' %} <span aria-hidden="true">↗</span>{% endif %}</a>
              {% endfor %}
            </div>
          </div>
        </div>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="mp-section sol-speaking-section" id="speaking-evidence" aria-labelledby="sol-speaking-title">
    <header class="mp-section-head">
      <div><h2 id="sol-speaking-title">Talks, workshops, and awards</h2></div>
      <p>Posters and announcements from my talks, workshops, and competition wins. They span AI safety, data science, and Python communities. Select a poster to open it at full size.</p>
    </header>
    {% include speaking-gallery.html heading_level="h3" %}
  </section>

  <section class="mp-section sol-closing" aria-labelledby="sol-closing-title">
    <header class="mp-section-head">
      <div><h2 id="sol-closing-title">Need an outside review, or someone to build it?</h2></div>
      <p>Tell me the decision, system, or bottleneck your team is working on. We can quickly see whether consulting, a partnership, or a full-time role fits.</p>
    </header>
    <div class="mp-actions">
      <a class="btn btn-primary" href="/contact/?type=consulting#enquiry-composer" data-track="solutions_bottom_cta">Start a conversation →</a>
      <a class="btn btn-secondary" href="/experience/">See my experience</a>
    </div>
  </section>
</article>
