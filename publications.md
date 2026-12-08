---
layout: default
title: Research
permalink: /publications/
body_class: research-dashboard-page
---

<link rel="stylesheet" href="{{ '/assets/css/research-dashboard.css' | relative_url }}">

<div class="research-dashboard" data-research-explorer>
  <header class="research-dashboard-header">
    <div>
      <h1>Research</h1>
      <p>Data-driven agents for content understanding, creation &amp; improvement</p>
    </div>
    <a class="research-scholar-link" href="https://scholar.google.com/citations?hl=en&user=okBrMn8AAAAJ" target="_blank" rel="noopener noreferrer">Google Scholar</a>
  </header>

  <div class="research-dashboard-body">
    <aside class="research-modules" aria-label="Research modules">
      {% for theme in site.data.research_themes %}
      <a class="research-module-link" href="#{{ theme.id }}" data-research-topic aria-controls="{{ theme.id }}" aria-expanded="false">
        <span class="research-module-stage">{{ theme.label | escape }}</span>
        <span class="research-module-title">{{ theme.title | escape }}</span>
      </a>
      {% endfor %}
      <a class="research-module-link research-patent-link" href="#issued-patents" data-research-topic aria-controls="issued-patents" aria-expanded="false">
        <span class="research-module-stage">Intellectual property</span>
        <span class="research-module-title">Issued patent</span>
      </a>
    </aside>

    <div class="research-workspace">
      <section class="research-overview" data-research-overview aria-labelledby="research-overview-title">
        <h2 id="research-overview-title">From evidence to better creative decisions.</h2>
        <p>I study how multimodal agents can use performance data and human feedback to understand what works in content, guide creative decisions, and evaluate the results.</p>
        <div class="research-feedback-loop" aria-label="Connected research directions">
          {% assign core_themes = site.data.research_themes | where: "category", "core" %}
          {% for theme in core_themes %}
          <span>{{ theme.label | escape }}</span>
          {% unless forloop.last %}<span class="research-flow-connector" aria-hidden="true">&rarr;</span>{% endunless %}
          {% endfor %}
        </div>
        <p class="research-overview-note">Choose a module to explore its paper tree and previews. Supporting models, earlier systems research, and the issued patent are all available alongside the core directions.</p>
      </section>

      {% assign sorted_pubs = site.publications | where: "peer_reviewed", true | where_exp: "pub", "pub.date != nil" | sort: 'date' | reverse %}
      {% for theme in site.data.research_themes %}
      {% assign theme_pubs = sorted_pubs | where: "research_theme", theme.id %}
      <section id="{{ theme.id }}" class="research-module-panel" data-topic-panel aria-labelledby="{{ theme.id }}-title" hidden>
        <header class="research-panel-header">
          <h2 id="{{ theme.id }}-title">{{ theme.title | escape }}</h2>
          <p>{{ theme.description | escape }}</p>
        </header>
        <div class="research-topic-layout">
          <div class="research-tree">
            <div class="research-tree-root">{{ theme.label | escape }}</div>
            <ul class="research-tree-branches" aria-label="Papers in {{ theme.title | escape }}">
              {% for pub in theme_pubs %}
              <li>
                <button type="button" class="research-paper-button" data-research-paper aria-controls="preview-{{ pub.url | slugify }}" aria-expanded="false" aria-label="Preview {{ pub.title | escape }}" title="{{ pub.title | escape }}">
                  <span class="research-paper-title">{{ pub.short_title | escape }}</span>
                  <span class="research-paper-venue">{{ pub.venue | escape }}, {{ pub.year }}</span>
                </button>
              </li>
              {% endfor %}
            </ul>
          </div>
          <div class="research-preview-column" aria-live="polite">
            <div class="research-preview-prompt">
              <span class="research-preview-symbol" aria-hidden="true">&#8598;</span>
              <h3>Select a paper</h3>
              <p>See its preview, authors, venue, and published-paper links here.</p>
            </div>
            {% for pub in theme_pubs %}
            <div id="preview-{{ pub.url | slugify }}" data-paper-preview hidden>
              {% include publication-card.html pub=pub %}
            </div>
            {% endfor %}
          </div>
        </div>
      </section>
      {% endfor %}

      <section id="issued-patents" class="research-module-panel" data-topic-panel aria-labelledby="issued-patents-title" hidden>
        <header class="research-panel-header">
          <h2 id="issued-patents-title">Issued patent</h2>
          <p>Grounding AI assistant responses in contextual usage insights.</p>
        </header>
        <div class="research-patent-content">
          <article class="patent-card">
            <span class="patent-status">Granted November 11, 2025</span>
            <h3>Enhancing artificial intelligence responses with contextual usage insights</h3>
            <p class="patent-inventors">Akash Vivek Maharaj, Vaishnavi Muppala, Shivakumar Vaithyanathan, Manas Garg, Kenneth George Russell, <strong>Ishita Dasgupta</strong>, Anup Bandigadi Rao, Aleksander Pejcic</p>
            <p class="patent-number">US12468746B2 &middot; Adobe Inc.</p>
            <p>A system and method for enhancing AI assistant responses with contextual usage insights. The system determines whether to add contextual usage data to responses generated from application documentation, providing relevant context about how applications are being used.</p>
            <a href="https://patents.google.com/patent/US12468746B2/en" target="_blank" rel="noopener noreferrer">View issued patent &rarr;</a>
          </article>
        </div>
      </section>
    </div>
  </div>
</div>

<script src="{{ '/assets/js/research-explorer.js' | relative_url }}" defer></script>
