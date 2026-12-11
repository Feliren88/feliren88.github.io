---
layout: page
title: "Professional Experience"
subtitle: "Industry delivery, enterprise consulting, technical leadership, and recognition"
description: "Vicky Feliren's professional experience as an Independent AI Scientist and Consultant, at Artefact, as Lead AI Scientist at an agriculture startup, and at GDP Labs (GLAIR.ai), Monash University, SEACrowd, and Jakarta Smart City."
permalink: /experience/
redirect_from:
  - /work/
hide_title: true
extra_css: /css/about.css
---
<article class="cv-page exp-page">
  <header class="cv-hero exp-hero">
    <div>
      <h1>Production ML, consulting, and applied research since 2021.</h1>
      <p>I have spent 5+ years in industry, consulting, freelance, and research roles. I have owned the full life of a model across data pipelines, uncertainty calibration, regulatory audit, and production operations. My postgraduate research builds on that practical work.</p>
      <div class="about-story-actions exp-hero-actions">
        <a class="btn btn-primary" href="/contact/?type=hiring#enquiry-composer" data-track="exp_discuss_role">Discuss a role or project</a>
        <a class="btn btn-secondary" href="/cv/?view=industry" data-track="exp_industry_cv">Industry résumé</a>
        <a class="about-text-link" href="/cv/?view=academic" data-track="exp_academic_cv">Academic CV <span aria-hidden="true">→</span></a>
      </div>
    </div>
    <aside aria-label="Profile summary">
      <span>Vicky Feliren</span>
      <span>AI Engineer · Applied Scientist · Consultant</span>
      <span>Jakarta, Indonesia · International</span>
      <a href="/career-deck/">Open 6-slide career deck →</a>
      <a href="/usecases/">Browse selected case studies →</a>
    </aside>
  </header>

  <nav class="cv-nav" aria-label="Experience sections">
    <a href="#professional-roles">Roles</a>
    <a href="#venture-orientation">Building from zero</a>
    <a href="#education">Education</a>
    <a href="#speaking-media">Talks and press</a>
    <a href="#teaching-enablement">Patent and teaching</a>
    <a href="#recognition">Awards and service</a>
  </nav>

  <!-- Industry-first professional experience narrative -->
  <section class="cv-section" id="professional-roles" aria-labelledby="exp-roles-title">
    <header><h2 id="exp-roles-title">Roles and what I owned</h2></header>
    <div class="exp-role-list">
      {% for item in site.data.experience.work_experience %}
      <article class="exp-role-card">
        <div class="exp-role-head">
          <div>
            <h3>{{ item.organisation | default: item.title }}</h3>
            <p class="exp-role-title">{{ item.role | default: item.title }}</p>
          </div>
          <div class="exp-role-meta">
            <time>{{ item.dates }}</time>
            <span>{{ item.engagement_type }}</span>
          </div>
        </div>

        {% if item.problem %}
        <dl class="exp-role-grid">
          <div>
            <dt>Problem</dt>
            <dd>{{ item.problem }}</dd>
          </div>
          <div>
            <dt>What I owned</dt>
            <dd>{{ item.ownership }}</dd>
          </div>
          {% if item.constraints %}
          <div>
            <dt>Constraints</dt>
            <dd>{{ item.constraints }}</dd>
          </div>
          {% endif %}
        </dl>
        {% else %}
        <p>{{ item.description }}</p>
        {% endif %}

        {% if item.outcomes %}
        <div class="exp-outcomes">
          <h4>Outcomes</h4>
          <ul>
            {% for out in item.outcomes %}<li>{{ out }}</li>{% endfor %}
          </ul>
        </div>
        {% endif %}

        {% if item.case_links %}
        <div class="exp-case-links">
          {% for link in item.case_links %}
          <a href="{{ link.href }}">Case study · {{ link.label }} <span aria-hidden="true">→</span></a>
          {% endfor %}
        </div>
        {% endif %}
      </article>
      {% endfor %}
    </div>
  </section>

  <!-- Entrepreneurial, founding-team, and product orientation -->
  <section class="cv-section" id="venture-orientation" aria-labelledby="exp-venture-title">
    <header><h2 id="exp-venture-title">Building from zero</h2></header>
    <div class="exp-venture-body">
      <p class="exp-lead-copy">I am interested in early-stage work that builds useful products and lasting organisations.</p>
      <div class="exp-venture-grid">
        <article class="card--mini">
          <h3>Setting up from zero</h3>
          <p>I was the first technical hire in Artefact’s Jakarta office. I set up its data pipelines, model evaluation standards, versioned code review, and client delivery workflow.</p>
        </article>
        <article class="card--mini">
          <h3>Fast prototypes under deadline</h3>
          <p>I have shipped working prototypes at international challenges, from 36-hour hackathons to a 1-month competition. Results include Microsoft APAC regional champion, Cambridge top 3, and Best Community Track at UC Berkeley.</p>
        </article>
        <article class="card--mini">
          <h3>Explaining trade-offs to non-specialists</h3>
          <p>I have explained model trade-offs to media directors, bank risk teams, and OJK auditors. Each design had to fit both the unit economics and the regulations.</p>
        </article>
      </div>
    </div>
  </section>

  <!-- Education -->
  <section class="cv-section" id="education" aria-labelledby="exp-edu-title">
    <header><h2 id="exp-edu-title">Education and training</h2></header>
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

  <!-- Speaking & Media Coverage -->
  <section class="cv-section" id="speaking-media" aria-labelledby="exp-media-title">
    <header><h2 id="exp-media-title">Talks and press</h2></header>
    <div class="exp-media-split">
      <div>
        <p class="column-title">Press coverage</p>
        <div class="cv-mini-list">
          {% for article in site.data.media %}
          <article class="cv-mini">
            <time>{{ article.date | slice: 0, 7 }}</time>
            <h3><a href="{{ article.url }}" target="_blank" rel="noreferrer">{{ article.headline }} ↗</a></h3>
            <p>Commentary in {{ article.publisher }}</p>
          </article>
          {% endfor %}
        </div>
      </div>
      <div>
        <p class="column-title">Talks and panels</p>
        <div class="cv-mini-list">
          {% for item in site.data.experience.talks %}
          <article class="cv-mini">
            <time>{{ item.dates }}</time>
            <h3>{% if item.url %}<a href="{{ item.url }}" target="_blank" rel="noreferrer">{{ item.title }} ↗</a>{% else %}{{ item.title }}{% endif %}</h3>
            <p>{{ item.location }}</p>
          </article>
          {% endfor %}
        </div>
      </div>
    </div>

    <div class="sp-subsection" id="speaking-posters">
      <div class="sp-subsection-head">
        <h3>Event posters and award notices</h3>
        <p>Posters from my talks, workshops, and research presentations, plus the Apart Research APAC win notice. Select any image to open it at full size.</p>
      </div>
      {% include speaking-gallery.html heading_level="h4" %}
    </div>
  </section>

  <!-- Patent & Teaching -->
  <section class="cv-section" id="teaching-enablement" aria-labelledby="exp-teach-title">
    <header><h2 id="exp-teach-title">Patent and teaching</h2></header>
    <div class="exp-media-split">
      <div>
        <p class="column-title">Issued patent</p>
        {% for item in site.data.experience.patents %}
        <article class="cv-mini">
          <time>{{ item.dates }}</time>
          <h3><a href="/usecases/aquaculture-pond-detection/">{{ item.title }} →</a></h3>
          <p>{{ item.location }}</p>
          {% if item.description %}<p>{{ item.description }}</p>{% endif %}
        </article>
        {% endfor %}
      </div>
      <div>
        <p class="column-title">Teaching and capstone advising (1,000+ students)</p>
        {% for item in site.data.experience.teaching %}
        <article class="cv-mini">
          <time>{{ item.dates }}</time>
          <h3>{{ item.title }}</h3>
          <p>{{ item.location }}</p>
          {% if item.description %}<p>{{ item.description }}</p>{% endif %}
        </article>
        {% endfor %}
      </div>
    </div>
  </section>

  <!-- Awards & Scholarly Service -->
  <section class="cv-section" id="recognition" aria-labelledby="exp-rec-title">
    <header><h2 id="exp-rec-title">Awards, scholarships, and service</h2></header>
    <div class="cv-recognition-body">
      <div class="cv-awards">
        {% for key in site.data.awards %}
        {% assign award = key[1] %}
        {% if award.category %}
        <article>
          <span>{{ award.year }}</span>
          <div>
            <h3>{% if award.url %}<a href="{{ award.url }}" target="_blank" rel="noreferrer">{{ award.title }} ↗</a>{% else %}{{ award.title }}{% endif %}</h3>
            <small>{{ award.category }}{% if award.description %} · {{ award.description }}{% endif %}</small>
          </div>
        </article>
        {% endif %}
        {% endfor %}
      </div>
      <div class="cv-service">
        <p class="column-title">Peer review and technical judging</p>
        {% for item in site.data.awards.service %}
        <article>
          <h3>{{ item.role }}</h3>
          <p>{{ item.description }}</p>
        </article>
        {% endfor %}
      </div>
    </div>
  </section>

  <footer class="cv-footer">
    <p>Read the industry or academic CV, or get in touch about a role or project.</p>
    <a class="btn btn-primary" href="/contact/">Work with me</a>
    <a class="btn btn-secondary" href="/cv/?view=industry">Industry résumé</a>
    <a class="btn btn-secondary" href="/cv/?view=academic">Academic CV</a>
  </footer>
</article>
