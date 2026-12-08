---
layout: page
title: Contact
permalink: /contact/
---

<div class="contact-container">
  <header class="contact-header">
    <h1>Get in touch</h1>
    <p>Let's connect over research, creative intelligence, and collaboration.</p>
  </header>

  <div class="contact-buttons" aria-label="Contact and professional profiles">
    <a href="mailto:idasgupt@adobe.com" class="contact-button">
      {% include contact-icon.html name="email" %}
      <span><strong>Email</strong><small>idasgupt@adobe.com</small></span>
    </a>
    <a href="https://www.linkedin.com/in/ishitadg/" target="_blank" rel="noopener noreferrer" class="contact-button">
      {% include contact-icon.html name="linkedin" %}
      <span><strong>LinkedIn</strong><small>Connect professionally</small></span>
    </a>
    <a href="https://research.adobe.com/person/ishita-dasgupta/" target="_blank" rel="noopener noreferrer" class="contact-button">
      {% include contact-icon.html name="adobe" %}
      <span><strong>Adobe Research</strong><small>Researcher profile</small></span>
    </a>
  </div>

  <section class="research-profiles-card" aria-labelledby="research-profiles-title">
    <h2 id="research-profiles-title">Research profiles</h2>
    <p class="contact-section-description">Find my publications, author records, and code.</p>
    <div class="research-profiles-grid">
      {% for profile in site.data.research_profiles %}
      <a class="research-profile-link" href="{{ profile.url }}" target="_blank" rel="noopener noreferrer">
        <i class="{{ profile.icon }}" aria-hidden="true"></i>
        <span><strong>{{ profile.name }}</strong><small>{{ profile.description }}</small></span>
      </a>
      {% endfor %}
    </div>
  </section>

  <section class="contact-message" aria-labelledby="collaboration-title">
    <h2 id="collaboration-title">Collaboration &amp; opportunities</h2>
    <p>
      If you're interested in <strong>data-driven creative intelligence</strong> or <strong>agentic video creation and editing</strong>, I'd love to connect. My research brings these directions together: agents use multimodal understanding to plan and edit content, evaluate the results, and learn from both human judgments and real-world performance data. The goal is a connected feedback loop in which evaluation informs better plans and edits, improving both creative quality and audience engagement.
    </p>
    <p>
      For research collaborations or student research opportunities, reach out at <a href="mailto:idasgupt@adobe.com">idasgupt@adobe.com</a> or connect on <a href="https://www.linkedin.com/in/ishitadg/" target="_blank" rel="noopener noreferrer">LinkedIn</a>.
    </p>
  </section>
</div>

<style>
.contact-container {
  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 0;
}

.contact-header {
  margin-bottom: 2rem;
}

.contact-header h1 {
  margin-bottom: 0.75rem;
  color: #e8e8e8;
  font-size: 2.2rem;
  font-weight: 400;
  letter-spacing: -0.5px;
}

.contact-header p,
.contact-section-description {
  color: #b0b0b0;
  line-height: 1.7;
}

.contact-buttons,
.research-profiles-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.contact-buttons {
  margin-bottom: 2rem;
}

.contact-button,
.research-profile-link {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 1.25rem;
  border: 1px solid #2a2a2a;
  border-radius: 6px;
  color: #a8c5e0;
  text-decoration: none;
  transition: border-color 150ms ease, background-color 150ms ease;
}

.contact-button {
  background: #1a1a1a;
}

.contact-button svg,
.research-profile-link i {
  flex: 0 0 24px;
}

.contact-button strong,
.research-profile-link strong {
  display: block;
  color: #e8e8e8;
  font-size: 0.95rem;
  font-weight: 500;
}

.contact-button small,
.research-profile-link small {
  display: block;
  margin-top: 0.3rem;
  color: #b0b0b0;
  font-size: 0.8rem;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.contact-button:hover,
.contact-button:focus-visible,
.research-profile-link:hover,
.research-profile-link:focus-visible {
  border-color: #a8c5e0;
  background: #202630;
}

.research-profiles-card,
.contact-message {
  margin-bottom: 2rem;
  padding: 2rem;
  background: #1a1a1a;
  border: 1px solid #2a2a2a;
  border-radius: 6px;
}

.research-profiles-card h2,
.contact-message h2 {
  margin-bottom: 0.75rem;
  color: #e8e8e8;
  font-size: 1.4rem;
  font-weight: 400;
}

.research-profiles-grid {
  margin-top: 1.5rem;
}

.research-profile-link i {
  font-size: 1.5rem;
  text-align: center;
}

.contact-message p {
  max-width: 80ch;
  margin-top: 1rem;
  color: #b0b0b0;
  line-height: 1.8;
}

.contact-message strong {
  color: #e8e8e8;
  font-weight: 500;
}

.contact-message a {
  color: #a8c5e0;
  text-underline-offset: 3px;
}

@media (max-width: 800px) {
  .contact-container {
    padding: 1rem;
  }
  .contact-buttons,
  .research-profiles-grid {
    grid-template-columns: 1fr;
  }
  .research-profiles-card,
  .contact-message {
    padding: 1.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .contact-button,
  .research-profile-link {
    transition: none;
  }
}
</style>
