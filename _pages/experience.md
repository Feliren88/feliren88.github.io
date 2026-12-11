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
      <h1>Experience built across production systems, consulting, and applied research.</h1>
      <p>Over 5+ years of industry, consulting, freelance, and research engineering work, I have owned machine learning systems from data pipelines and uncertainty calibration through regulatory audit and production operations. My postgraduate research deepens that practical foundation rather than replacing it.</p>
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
    <a href="#professional-roles">Roles &amp; Ownership</a>
    <a href="#venture-orientation">Product &amp; Venture Fit</a>
    <a href="#education">Education</a>
    <a href="#speaking-media">Speaking &amp; Press</a>
    <a href="#teaching-enablement">Teaching &amp; Patent</a>
    <a href="#recognition">Awards &amp; Service</a>
  </nav>

  <!-- Industry-first professional experience narrative -->
  <section class="cv-section" id="professional-roles" aria-labelledby="exp-roles-title">
    <header><h2 id="exp-roles-title">Professional roles &amp; technical ownership</h2></header>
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
            <dt>Context &amp; problem</dt>
            <dd>{{ item.problem }}</dd>
          </div>
          <div>
            <dt>Responsibilities owned</dt>
            <dd>{{ item.ownership }}</dd>
          </div>
          {% if item.constraints %}
          <div>
            <dt>Constraints managed</dt>
            <dd>{{ item.constraints }}</dd>
          </div>
          {% endif %}
        </dl>
        {% else %}
        <p>{{ item.description }}</p>
        {% endif %}

        {% if item.outcomes %}
        <div class="exp-outcomes">
          <h4>Observed outcomes &amp; delivered systems</h4>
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
    <header><h2 id="exp-venture-title">Building from zero &amp; venture readiness</h2></header>
    <div class="exp-venture-body">
      <p class="exp-lead-copy">I am interested in opportunities where technical depth, independent problem-solving, and practical execution contribute to building useful products and durable organisations.</p>
      <div class="exp-venture-grid">
        <article class="card--mini">
          <h3>Zero-to-one engineering setup</h3>
          <p>As the first technical hire in Artefact’s Jakarta office, I established data pipelines, model evaluation standards, versioned code review practices, and client delivery workflows from scratch.</p>
        </article>
        <article class="card--mini">
          <h3>Rapid validation under constraints</h3>
          <p>Built and shipped complete end-to-end prototypes within 36 to 72 hours across international challenges at Microsoft APAC (Regional Champion), Cambridge (Top 3), and UC Berkeley (Best Community Track).</p>
        </article>
        <article class="card--mini">
          <h3>Commercial &amp; regulatory realism</h3>
          <p>Experienced translating model trade-offs for media directors, bank risk teams, and OJK regulatory auditors, ensuring technical architectures align with unit economics and compliance.</p>
        </article>
      </div>
    </div>
  </section>

  <!-- Education -->
  <section class="cv-section" id="education" aria-labelledby="exp-edu-title">
    <header><h2 id="exp-edu-title">Education &amp; advanced training</h2></header>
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
    <header><h2 id="exp-media-title">Speaking &amp; media coverage</h2></header>
    <div class="exp-media-split">
      <div>
        <p class="column-title">PRESS COVERAGE</p>
        <div class="cv-mini-list">
          {% for article in site.data.media %}
          <article class="cv-mini">
            <time>{{ article.date | slice: 0, 7 }}</time>
            <h3><a href="{{ article.url }}" target="_blank" rel="noreferrer">{{ article.headline }} ↗</a></h3>
            <p>Featured commentary in {{ article.publisher }}</p>
          </article>
          {% endfor %}
        </div>
      </div>
      <div>
        <p class="column-title">INVITED TALKS &amp; PANELS</p>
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
        <h3>Event posters &amp; competition evidence</h3>
        <p>Verified posters from invited talks, workshops, research presentations, and the Apart Research APAC regional win. Open any image for full resolution.</p>
      </div>
      {% include speaking-gallery.html heading_level="h4" %}
    </div>
  </section>

  <!-- Patent & Teaching -->
  <section class="cv-section" id="teaching-enablement" aria-labelledby="exp-teach-title">
    <header><h2 id="exp-teach-title">Issued patent &amp; technical teaching</h2></header>
    <div class="exp-media-split">
      <div>
        <p class="column-title">ISSUED PATENT</p>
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
        <p class="column-title">TEACHING &amp; CAPSTONE ADVISING (1,000+ STUDENTS)</p>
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
    <header><h2 id="exp-rec-title">Awards, scholarships &amp; service</h2></header>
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
        <p class="column-title">PEER REVIEW &amp; TECHNICAL JUDGING</p>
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
    <p>Explore tailored CV pathways or discuss a role, consulting project, or collaboration.</p>
    <a class="btn btn-primary" href="/contact/">Work with me</a>
    <a class="btn btn-secondary" href="/cv/?view=industry">Industry résumé</a>
    <a class="btn btn-secondary" href="/cv/?view=academic">Academic CV</a>
  </footer>
</article>
