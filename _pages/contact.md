---
layout: page
title: "Work With Me"
description: "Contact Vicky Feliren to discuss senior AI and machine learning roles, AI consulting and contract projects, startup partnerships, applied research collaboration, speaking, or mentorship."
permalink: /contact/
redirect_from:
  - /work-with-me/
preload_image: /assets/img/profile_2_color.webp
layout-class: page contact-page
hide_title: true
extra_css: /css/contact.css
extra_js: /js/components/contact.js
---

<header class="ct-hero" aria-labelledby="ct-title">
  <div class="ct-hero-copy">
    <h1 id="ct-title">Let's solve something meaningful.</h1>
    <p class="ct-status">{{ site.data.contact.availability_headline }}</p>
    <p class="ct-lead">{{ site.data.contact.intro_sub }}</p>
    <p class="ct-location">Jakarta, Indonesia <span aria-hidden="true">·</span> collaborating internationally</p>
    <div class="ct-actions">
      <a class="ct-button ct-button-primary" href="#enquiry-composer" data-track="contact_jump_composer">Compose an enquiry</a>
      <a class="ct-button" href="mailto:vickyfeliren@gmail.com?subject=Opportunity%20for%20Vicky%20Feliren" data-track="contact_direct_email">Email directly <span aria-hidden="true">↗</span></a>
      <a class="ct-button" href="https://www.linkedin.com/in/feliren/" target="_blank" rel="noreferrer" data-track="contact_linkedin">LinkedIn <span aria-hidden="true">↗</span></a>
      <button class="ct-copy" id="ct-copy" type="button" data-email="vickyfeliren@gmail.com">Copy email</button>
    </div>
    <p class="ct-copy-status" id="ct-copy-status" role="status" aria-live="polite"></p>
  </div>
  <figure class="ct-portrait">
    <img src="/assets/img/profile_2_color.webp" alt="Vicky Feliren, AI Engineer, Applied Scientist, and Consultant" draggable="false" fetchpriority="high" width="650" height="650">
    <figcaption>Vicky Feliren · AI Engineering, Applied Science &amp; Consulting</figcaption>
  </figure>
</header>

<section class="ct-fit" id="contact-engagements" aria-labelledby="ct-fit-title">
  <div class="ct-section-head">
    <h2 id="ct-fit-title">Engagement pathways</h2>
    <p>Choose the pathway closest to what you are exploring. A short note on the problem and context is enough to begin.</p>
  </div>
  <div class="ct-fit-list">
    {% for item in site.data.contact.engagements %}
    <article class="ct-fit-row" id="pathway-{{ item.id }}">
      <div class="ct-fit-name">
        <h3>{{ item.type }}</h3>
        <span>{{ item.category }}</span>
        <a class="ct-pathway-btn" href="mailto:vickyfeliren@gmail.com?subject={{ item.subject | uri_escape }}" data-select-opportunity="{{ item.id }}">Start {{ item.category | downcase }} enquiry →</a>
        {% if item.id == 'speaking' %}
        <a class="ct-pathway-btn" href="/solutions/#speaking-evidence">View speaking posters &amp; talk evidence →</a>
        {% endif %}
      </div>
      <p>{{ item.description }}</p>
      <div class="ct-include">
        <small>Helpful context to include</small>
        <p>{{ item.include }}</p>
        <small class="ct-next">Next step</small>
        <p>{{ item.response }}</p>
      </div>
    </article>
    {% endfor %}
  </div>
</section>

<section class="ct-composer" id="enquiry-composer" aria-labelledby="ct-composer-title">
  <div class="ct-section-head">
    <h2 id="ct-composer-title">Quick opportunity enquiry</h2>
    <p>Structure a brief message in under a minute. Your details stay in your browser and open directly in your email client, or copy cleanly for Gmail, Outlook Web, or LinkedIn.</p>
  </div>

  <form class="ct-form" id="ct-enquiry-form" novalidate>
    <div class="ct-form-grid">
      <div class="ct-field">
        <label for="ct-opp-type">Opportunity type</label>
        <select id="ct-opp-type" name="opportunity_type">
          {% for item in site.data.contact.engagements %}
          <option value="{{ item.id }}" data-subject="{{ item.subject }}">{{ item.type }}</option>
          {% endfor %}
        </select>
      </div>

      <div class="ct-field">
        <label for="ct-name">Your name <span class="ct-req" aria-hidden="true">(required)</span></label>
        <input id="ct-name" name="name" type="text" autocomplete="name" required aria-describedby="ct-form-error">
      </div>

      <div class="ct-field">
        <label for="ct-org">Organisation or team <span class="ct-opt">(optional)</span></label>
        <input id="ct-org" name="organisation" type="text" autocomplete="organization">
      </div>

      <div class="ct-field">
        <label for="ct-email">Reply email <span class="ct-opt">(optional)</span></label>
        <input id="ct-email" name="email" type="email" autocomplete="email" inputmode="email">
      </div>

      <div class="ct-field">
        <label for="ct-timeline">Target timeline <span class="ct-opt">(optional)</span></label>
        <input id="ct-timeline" name="timeline" type="text" placeholder="e.g. Immediate, Q3, 4-week sprint">
      </div>

      <div class="ct-field" id="ct-budget-wrap">
        <label for="ct-budget">Project scope / budget range <span class="ct-opt">(optional, commercial projects)</span></label>
        <select id="ct-budget" name="budget">
          <option value="">Not applicable / open to scoping</option>
          <option value="Focused audit or advisory sprint">Focused audit or advisory sprint</option>
          <option value="Scoped prototype or milestone build">Scoped prototype or milestone build</option>
          <option value="Multi-month contract or retainer">Multi-month contract or retainer</option>
        </select>
      </div>

      <div class="ct-field ct-field--full">
        <label for="ct-brief">Brief description <span class="ct-req" aria-hidden="true">(required)</span></label>
        <textarea id="ct-brief" name="brief" rows="4" required aria-describedby="ct-form-error" placeholder="What problem, role, system, or collaboration would you like to discuss?"></textarea>
      </div>
    </div>

    <p class="ct-form-error" id="ct-form-error" role="alert" hidden></p>

    <div class="ct-form-actions">
      <button type="submit" class="ct-button ct-button-primary" id="ct-submit-mail">Open in email client <span aria-hidden="true">↗</span></button>
      <button type="button" class="ct-button" id="ct-copy-enquiry">Copy formatted message</button>
      <a class="ct-direct-fallback" href="mailto:vickyfeliren@gmail.com">Or email vickyfeliren@gmail.com directly</a>
    </div>
    <p class="ct-copy-status" id="ct-form-status" role="status" aria-live="polite"></p>
  </form>
</section>

<section class="ct-reach" aria-labelledby="ct-reach-title">
  <div class="ct-section-head compact">
    <h2 id="ct-reach-title">Direct profiles and channels</h2>
  </div>
  <div id="contact-grid" class="ct-directory">
    {% for link in site.data.contact.links %}
    <a class="ct-link{% if link.label == 'Email' %} is-primary{% endif %}" href="{{ link.url }}"{% unless link.url contains 'mailto' %} target="_blank" rel="noreferrer"{% endunless %}>
      <img src="/assets/img/{{ link.icon }}" alt="" loading="lazy" width="24" height="24">
      <span><small>{{ link.label }}</small><b>{{ link.value }}</b></span>
      <strong>{% case link.label %}{% when 'Email' %}Write{% when 'LinkedIn' %}Connect{% when 'GitHub' %}View code{% when 'Google Scholar' %}View papers{% when 'Medium' %}Read articles{% endcase %} <i aria-hidden="true">↗</i></strong>
    </a>
    {% endfor %}
  </div>
</section>
