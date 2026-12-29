---
layout: default
permalink: /Research/
title: "Research Directions"
excerpt: "Research directions connecting generative AI, intelligent learning environments, programming education and learner behavior modeling."
author_profile: true
research_sidebar_nav: true
---

<link rel="stylesheet" href="{{ '/assets/css/research-awards.css' | relative_url }}?v={{ site.time | date: '%s' }}">
<style>
.research-page {
  --ink: #172033;
  --muted: #5f6b7a;
  --line: rgba(23, 32, 51, .13);
  --soft: #f6f8fb;
  --paper: #ffffff;
  --ai: #6b3f68;
  --social: #0f766e;
  --space: #344a7a;
  --programming: #b55a3c;
  --modeling: #7a5b16;
  --macro: #315f72;
  --other: #4f6f52;
  color: var(--ink);
  font-family: "Times New Roman", Times, serif;
}

.research-page * {
  box-sizing: border-box;
}

.research-hero {
  scroll-margin-top: 80px;
  padding: 8px 0 28px;
  border-bottom: 1px solid #dce2e0;
  color: #292f33;
  background: #fff;
}

.research-hero .research-kicker {
  margin: 0 0 16px;
  letter-spacing: 0;
  text-transform: uppercase;
  font-size: 13px;
  font-weight: 400;
  color: #64716e;
}

.research-hero .hero-lead {
  max-width: 900px;
  margin: 0;
  color: #292f33;
  font-size: 22px;
  line-height: 1.65;
  font-weight: 400;
}

.research-metrics {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 0;
  margin-top: 28px;
  padding-top: 24px;
  border-top: 1px solid #dce2e0;
}

.research-metric {
  min-width: 0;
  padding: 0 20px;
  border-left: 1px solid #dce2e0;
}

.research-metric:first-child {
  padding-left: 0;
  border-left: 0;
}

.research-metric strong {
  display: block;
  color: #292f33;
  font-size: 34px;
  font-weight: 400;
  font-variant-numeric: lining-nums tabular-nums;
  line-height: 1.1;
}

.research-metric span {
  display: block;
  margin-top: 8px;
  color: #515c62;
  font-size: 14px;
  line-height: 1.5;
}

.research-sidebar-nav {
  --ink: #172033;
  --muted: #5f6b7a;
  --line: rgba(23, 32, 51, .13);
  --teal: #0f766e;
  --coral: #b55a3c;
  display: flex;
  flex-direction: column;
  gap: .42rem;
  margin: 1.75rem 0 0;
  padding: .95rem .85rem;
  border: 1px solid var(--line);
  border-radius: 8px;
  background:
    linear-gradient(#fff, #fff) padding-box,
    linear-gradient(135deg, rgba(15,118,110,.55), rgba(181,90,60,.48)) border-box;
  box-shadow: 0 16px 34px rgba(23,32,51,.07);
  font-family: "Times New Roman", Times, serif;
}

.research-sidebar-nav__title {
  margin: 0 0 .35rem;
  color: var(--muted);
  font-size: .72rem;
  font-weight: 700;
  letter-spacing: .08em;
  line-height: 1.2;
  text-transform: uppercase;
}

.research-sidebar-nav a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .55rem;
  min-height: 36px;
  padding: .42rem .52rem;
  border: 1px solid transparent;
  border-radius: 6px;
  color: var(--ink);
  text-decoration: none;
  font-size: .86rem;
  line-height: 1.25;
  transition: border-color .2s ease, background .2s ease, color .2s ease, transform .2s ease;
}

.research-sidebar-nav a::after {
  content: "";
  width: .36rem;
  height: .36rem;
  flex: 0 0 auto;
  border-top: 1px solid currentColor;
  border-right: 1px solid currentColor;
  opacity: .42;
  transform: rotate(45deg);
}

.research-sidebar-nav a:hover {
  color: var(--teal);
  border-color: rgba(15,118,110,.22);
  background: rgba(15,118,110,.07);
  transform: translateY(-1px);
}

.direction-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin: 1.5rem 0 2.5rem;
}

.direction-card,
.paper-card,
.method-panel {
  border: 1px solid transparent;
  border-radius: 8px;
  background:
    linear-gradient(var(--paper), var(--paper)) padding-box,
    linear-gradient(135deg, var(--accent), rgba(255,255,255,0) 58%, rgba(182,130,27,.55)) border-box;
  box-shadow: 0 16px 42px rgba(23,32,51,.08);
}

.direction-card {
  min-height: 210px;
  padding: 1.1rem;
  transition: transform .22s ease, box-shadow .22s ease;
}

.direction-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 24px 54px rgba(23,32,51,.14);
}

.direction-card .index {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.45rem;
  height: 2.45rem;
  margin-bottom: .9rem;
  border: 1px solid rgba(23,32,51,.12);
  border-radius: 50%;
  color: var(--accent);
  font-weight: 800;
}

.direction-card h2,
.research-section h2,
.method-panel h2 {
  margin: 0;
  border: 0;
  font-size: clamp(1.22rem, 2vw, 1.62rem);
  line-height: 1.2;
}

.direction-card p,
.research-section .section-lead,
.method-panel p {
  color: var(--muted);
  line-height: 1.58;
}

.direction-card p {
  margin: .7rem 0 .95rem;
  font-size: .97rem;
}

.direction-card a {
  color: var(--accent);
  font-weight: 700;
  text-decoration: none;
}

.method-panel {
  margin: 2rem 0 2.5rem;
  padding: 1.2rem;
  --accent: var(--macro);
}

.method-tags {
  display: flex;
  flex-wrap: wrap;
  gap: .5rem;
  margin-top: .85rem;
}

.method-tags span,
.paper-tags span {
  display: inline-flex;
  align-items: center;
  border: 1px solid rgba(23,32,51,.12);
  border-radius: 999px;
  padding: .18rem .52rem;
  color: var(--muted);
  background: var(--soft);
  font-size: .78rem;
  line-height: 1.4;
}

.research-section {
  margin: 2.8rem 0;
  padding-top: 1.15rem;
  border-top: 1px solid var(--line);
}

.research-section .section-lead {
  max-width: 880px;
  margin: .65rem 0 1.2rem;
  font-size: 1.02rem;
}

.paper-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: .95rem;
}

.paper-card {
  position: relative;
  padding: 1rem 1.05rem 1rem 1.15rem;
  transition: transform .2s ease, box-shadow .2s ease;
}

.paper-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 20px 46px rgba(23,32,51,.12);
}

.paper-card::before {
  content: "";
  position: absolute;
  left: 0;
  top: .95rem;
  bottom: .95rem;
  width: 4px;
  border-radius: 4px;
  background: var(--accent);
}

.paper-card h3 {
  position: relative;
  z-index: 2;
  margin: 0 0 .55rem;
  font-size: 1.02rem;
  line-height: 1.35;
  transition: color .2s ease;
}

.paper-card:hover h3 {
  color: var(--accent);
}

.paper-card-link {
  position: absolute;
  inset: 0;
  z-index: 10;
  display: block;
  border-radius: 8px;
}

.paper-card-link:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 3px;
}

.paper-card p,
.paper-card h3,
.paper-tags {
  position: relative;
  z-index: 2;
  pointer-events: none;
}

.paper-card p {
  margin: 0;
  color: var(--muted);
  font-size: .94rem;
  line-height: 1.52;
}

.paper-tags {
  display: flex;
  flex-wrap: wrap;
  gap: .4rem;
  margin-top: .78rem;
}

@media (max-width: 900px) {
  .research-metrics,
  .direction-grid,
  .paper-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .research-metrics {
    padding-top: 4px;
  }

  .research-metric {
    padding: 20px;
    border-top: 1px solid #dce2e0;
  }

  .research-metric:nth-child(odd) {
    padding-left: 0;
    border-left: 0;
  }
}

@media (max-width: 620px) {
  .research-hero {
    padding-bottom: 12px;
  }

  .research-hero .hero-lead {
    font-size: 20px;
  }

  .direction-grid,
  .paper-list {
    grid-template-columns: 1fr;
  }

  .research-sidebar-nav {
    flex-basis: 100%;
    width: 100%;
    margin-top: 1rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .direction-card,
  .paper-card,
  .research-sidebar-nav a {
    animation: none;
    transition: none;
  }
}
</style>

<div class="research-page">
  <section class="research-hero">
    <p class="research-kicker">Research Portfolio</p>
    <p class="hero-lead">
      Focusing on the construction of intelligent learning environments and the vertical design of AI agents, with learning experience,
      behavior modeling, and cognitive development as the three core foundations, this research explores the empowering value of
      intelligent technologies in teaching, learning, management, and assessment.
    </p>
    <div class="research-metrics" aria-label="Research overview">
      <div class="research-metric"><strong>7</strong><span>Research directions</span></div>
      {% include publication-impact-metrics.html metric_class="research-metric" %}
    </div>
  </section>

  <section class="direction-grid" aria-label="Research direction map">
    <article class="direction-card" style="--accent: var(--ai);">
      <span class="index">01</span>
      <h2>AI in Education</h2>
      <p>Research on generative AI, AIGC, AI agents, learning emotion recognition, AI trust, and AI-supported learning.</p>
      <a href="#ai-education">View direction</a>
    </article>
    <article class="direction-card" style="--accent: var(--social);">
      <span class="index">02</span>
      <h2>Social Media Learning</h2>
      <p>Research on learner intention and behavioral mechanisms in social media, knowledge sharing, influencer-led education, and platform-based learning.</p>
      <a href="#social-media-learning">View direction</a>
    </article>
    <article class="direction-card" style="--accent: var(--space);">
      <span class="index">03</span>
      <h2>Learning Spaces and Environments</h2>
      <p>Research on online education platforms, virtual learning environments, virtual laboratories, digital art spaces, and technology-supported learning environments.</p>
      <a href="#learning-spaces">View direction</a>
    </article>
    <article class="direction-card" style="--accent: var(--programming);">
      <span class="index">04</span>
      <h2>Technology-Enabled Programming Education</h2>
      <p>Research on how AI agents, ChatGPT, MetaClassroom, and collaborative learning support programming education.</p>
      <a href="#programming-education">View direction</a>
    </article>
    <article class="direction-card" style="--accent: var(--modeling);">
      <span class="index">05</span>
      <h2>Learner Behavior Modeling</h2>
      <p>Research explaining learners' adoption, continuance use, and behavioral intention in AIGC, social media, and emerging learning spaces.</p>
      <a href="#learner-modeling">View direction</a>
    </article>
    <article class="direction-card" style="--accent: var(--macro);">
      <span class="index">06</span>
      <h2>Macro Educational Technology Research</h2>
      <p>Research on methodological evaluation, guideline construction, framework design, policy analysis, and global educational technology trends.</p>
      <a href="#macro-edtech">View direction</a>
    </article>
    <article class="direction-card" style="--accent: var(--other);">
      <span class="index">07</span>
      <h2>Other Research</h2>
      <p>Interdisciplinary studies related to educational evaluation, teacher training, leadership, robotics trust, volunteering, music education, and dance education.</p>
      <a href="#other-research">View direction</a>
    </article>
  </section>

  <section class="method-panel">
    <h2>Cross-cutting methodological toolkit</h2>
    <p>
      Across these directions, I combine theory-driven modeling, mixed methods, systematic review, meta-analysis,
      bibliometrics, content analysis, grounded theory, fsQCA, quantitative ethnography, and learning analytics.
    </p>
    <div class="method-tags">
      <span>Mixed methods</span><span>Meta-analysis</span><span>Bibliometrics</span><span>fsQCA</span>
      <span>Grounded theory</span><span>Quantitative ethnography</span><span>Learning analytics</span><span>Framework design</span>
    </div>
  </section>

  <section class="research-section" id="ai-education">
    <h2>AI in Education</h2>
    <p class="section-lead">This direction examines the educational use of generative AI, AIGC, AI agents, emotion recognition, AI trustworthiness, and AI-supported learning.</p>
    <div class="paper-list">
      <article class="paper-card" style="--accent: var(--ai);">{% include research-paper-heading.html doi="10.1177/07356331261511182" title="Bridging and Reconstructing: Designing a Programming AI Agent to Optimize Learners’ Experience and Develop Programming Self-Concept" %}<p><strong>Wang, C. L.</strong><sup>#</sup>, Wang, H. M.<sup>#</sup>, Shao, J. H., Shang, X. R., Yu, T., &amp; Lin, Y. P.<sup>*</sup> (2026). <em>Journal of Educational Computing Research</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>AI Agents</span><span>GenAI literacy</span></div></article>
      <article class="paper-card" style="--accent: var(--ai);">{% include research-paper-heading.html doi="10.1080/10494820.2026.2774928" title="Generative AI and higher-order thinking skills in education (GenAI-HOTS): an evidence framework from a systematic literature synthesis" %}<p><strong>Wang, C. L.</strong><sup>#</sup>, Chen, X. J.<sup>#</sup>, Feng, Y. H., Du, R. Q., Zhang, W. X., &amp; Lin, Y. P.<sup>*</sup> (2026). <em>Interactive Learning Environments</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Systematic review</span><span>BERTopic</span></div></article>
      <article class="paper-card" style="--accent: var(--ai);">{% include research-paper-heading.html doi="10.1080/10447318.2024.2383033" title="Factors Influencing University Students' Behavioral Intention to Use Generative Artificial Intelligence" %}<p><strong>Wang, C. L.</strong>, Wang, H. M., Li, Y. Y., Dai, J., Gu, X. Q. &amp; Yu, T.* (2024). <em>International Journal of Human-Computer Interaction</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>SCIE Q1</span><span>CCF-B</span></div></article>
      <article class="paper-card" style="--accent: var(--ai);">{% include research-paper-heading.html doi="10.1111/jcal.13117" title="Deconstructing University Learners' Adoption Intention towards AIGC Technology" %}<p><strong>Wang, C. L.</strong>, Chen, X. J.*, Hu, Z. B., Jin, S. &amp; Gu, X. Q. (2025). <em>Journal of Computer Assisted Learning</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Mixed methods</span></div></article>
      <article class="paper-card" style="--accent: var(--ai);">{% include research-paper-heading.html doi="10.1016/j.dib.2024.111147" title="Annotated Emotional Image Datasets of Chinese University Students in Real Classrooms for Deep Learning" %}<p><strong>Wang, C. L.</strong>, Wang, H. M.*, Hu, Z. H., &amp; Chen, X. J. (2024). <em>Data in Brief</em>.</p><div class="paper-tags"><span>ESCI</span><span>EI</span><span>Dataset</span></div></article>
      <article class="paper-card" style="--accent: var(--ai);">{% include research-paper-heading.html doi="10.1016/j.ijme.2026.101620" title="Borrowed confidence? Managerial seniority, GenAI exposure, and two routes of AI advice reliance among business students" %}<p>Yu, T., Dai, J., Chen, X. J., &amp; <strong>Wang, C. L.</strong><sup>*</sup> (2027). <em>The International Journal of Management Education</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Corresponding Author</span><span data-zh="生成式 AI">Generative AI</span></div></article>
      <article class="paper-card" style="--accent: var(--ai);">{% include research-paper-heading.html doi="10.1016/j.ijme.2025.101323" title="To use or not to use? Generative AI adoption in Chinese business schools" %}<p>Yu, T., Dai, J., Chen, X. J. &amp; <strong>Wang, C. L.</strong>* (2026). <em>The International Journal of Management Education</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Corresponding Author</span></div></article>
      <article class="paper-card" style="--accent: var(--ai);">{% include research-paper-heading.html doi="10.1016/j.ijme.2026.101430" title="From information evaluation to technology use: Generative AI adoption in Chinese business schools" %}<p>Yu, T., Dai, J., Chen, X. J., &amp; <strong>Wang, C. L.</strong>* (2026). <em>The International Journal of Management Education</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Corresponding Author</span></div></article>
      <article class="paper-card" style="--accent: var(--ai);">{% include research-paper-heading.html doi="10.1007/s10639-024-12549-7" title="Empowering Education Development through AIGC: A Systematic Literature Review" %}<p>Chen, X. J., Hu, Z. B., &amp; <strong>Wang, C. L.</strong>* (2024). <em>Education and Information Technologies</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Corresponding Author</span></div></article>
      <article class="paper-card" style="--accent: var(--ai);">{% include research-paper-heading.html doi="10.1057/s41599-024-02751-w" title="What factors will affect the effectiveness of using ChatGPT to solve programming problems?" %}<p>Jing, Y. H., Wang, H. M., Chen, X. J., &amp; <strong>Wang, C. L.</strong>* (2024). <em>Humanities &amp; Social Sciences Communications</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>A&amp;HCI</span><span>Corresponding Author</span></div></article>
      <article class="paper-card" style="--accent: var(--ai);">{% include research-paper-heading.html doi="10.1080/10494820.2025.2472288" title="The dynamic evolution of human-centered artificial intelligence in education" %}<p>Chen, X. J., Hu, Z. B., Li, Y. Y. &amp; <strong>Wang, C. L.</strong>* (2025). <em>Interactive Learning Environments</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Corresponding Author</span></div></article>
      <article class="paper-card" style="--accent: var(--ai);">{% include research-paper-heading.html doi="10.18653/v1/2025.findings-emnlp.312" title="Evolution in Simulation: AI-Agent School with Dual Memory for High-Fidelity Educational Dynamics" %}<p>Jin, S.#, Wang, H. M.#,*, Gao, Z. Q., Yang, Y. B., Bao, C. J., <strong>Wang, C. L.</strong>* (2025). <em>Conference on Empirical Methods in Natural Language Processing</em>.</p><div class="paper-tags"><span>EMNLP25</span><span>ICORE A*</span><span>CCF-B</span></div></article>
      <article class="paper-card" style="--accent: var(--ai);">{% include research-paper-heading.html doi="10.1038/d41586-025-03783-1" title="Panels of peers are needed to gauge AI's trustworthiness-Experts are not enough" %}<p>Cheng, C., Dai, J.*, Yan, L. L., &amp; <strong>Wang, C. L.</strong> (2025). <em>Nature</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>SCIE Q1</span></div></article>
      <article class="paper-card" style="--accent: var(--ai);">{% include research-paper-heading.html doi="10.1007/s00371-025-04265-1" title="Enhancing real-time facial emotion recognition in classrooms via Attention-ResNet optimization" %}<p>Wang, H. M., <strong>Wang, C. L.</strong>, Xu, H. X., Bao, C. J., &amp; Xu, X. L.* (2026). <em>The Visual Computer</em>.</p><div class="paper-tags"><span>SCIE Q2</span><span>CCF-C</span></div></article>
      <article class="paper-card" style="--accent: var(--ai);">{% include research-paper-heading.html doi="10.1177/13621688251391412" title="Enhancing English Language Learning Through Moral Dilemmas" %}<p>Wang, J. Q., <strong>Wang, C. L.</strong>, Xiao, T., Zhang, X. Y. (2025). <em>Language Teaching Research</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>GPT comparison</span></div></article>
      <article class="paper-card" style="--accent: var(--ai);">{% include research-paper-heading.html doi="10.1111/bjet.70058" title="AI support in self-regulated learning: A decade of technological evolution and meta-analysis" %}<p>Xu, J., Luo, Y. Y., <strong>Wang, C. L.</strong>, Wang, M. J., &amp; Wu, Y. H. (2026). <em>British Journal of Educational Technology</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Meta-analysis</span></div></article>
      <article class="paper-card" style="--accent: var(--ai);">{% include research-paper-heading.html doi="10.22318/icls2025.764364" title="Knowledge Mapping and Trend Analysis of AI Agents in Education" %}<p>Wang, H. M., Xiao, Z., Lai, Y., Bao, C., &amp; <strong>Wang, C. L.</strong> (2025). <em>Proceedings of the 19<sup>th</sup> International Conference of the Learning Sciences - ICLS2025</em>.</p><div class="paper-tags"><span>AI agents</span><span>ICLS</span></div></article>
    </div>
  </section>

  <section class="research-section" id="social-media-learning">
    <h2>Social Media Learning</h2>
    <p class="section-lead">This direction focuses on social media learning, knowledge sharing, influencer-led education, and platform-based learning behaviors.</p>
    <div class="paper-list">
      <article class="paper-card" style="--accent: var(--social);">{% include research-paper-heading.html doi="10.1080/10447318.2023.2291609" title="Understanding the Continuance Intention of College Students Toward New E-learning Spaces" %}<p><strong>Wang, C. L.</strong>, Dai, J., Zhu, K. K., Yu, T.* &amp; Gu, X. Q. (2023). <em>International Journal of Human-Computer Interaction</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>SCIE Q1</span><span>CCF-B</span></div></article>
      <article class="paper-card" style="--accent: var(--social);">{% include research-paper-heading.html doi="10.1007/s12144-025-07813-z" title="What drives learners' behavioral intention to share knowledge on social media" %}<p><strong>Wang, C. L.</strong>, Chen, X. J. &amp; Yu, T.* (2025). <em>Current Psychology</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>fsQCA</span></div></article>
      <article class="paper-card" style="--accent: var(--social);">{% include research-paper-heading.html doi="10.1080/10494820.2024.2444533" title="Unveiling Learners' Intentions toward Influencer-led Education" %}<p>Chen, X. J., Yu, T., Jian, D., Jing, Y. H.* &amp; <strong>Wang, C. L.</strong> (2024). <em>Interactive Learning Environments</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Mixed methods</span></div></article>
      <article class="paper-card" style="--accent: var(--social);">{% include research-paper-heading.html doi="10.1108/ajim-01-2026-0111" title="Trust the messenger, then the message: unpacking the cross-route logic of danmaku engagement" %}<p>Xu, J., Luo, Y. Y.*, <strong>Wang, C. L.</strong>, &amp; Wu, H. N. (2026). <em>Aslib Journal of Information Management</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>SCIE Q2</span><span>AJG 1</span></div></article>
    </div>
  </section>

  <section class="research-section" id="learning-spaces">
    <h2>Learning Spaces and Environments</h2>
    <p class="section-lead">This direction studies e-learning spaces, online education platforms, virtual learning environments, virtual laboratories, and technology-supported learning environments.</p>
    <div class="paper-list">
      <article class="paper-card" style="--accent: var(--space);">{% include research-paper-heading.html doi="10.1080/10447318.2023.2291609" title="Understanding the Continuance Intention of College Students Toward New E-learning Spaces" %}<p><strong>Wang, C. L.</strong>, Dai, J., Zhu, K. K., Yu, T.* &amp; Gu, X. Q. (2023). <em>International Journal of Human-Computer Interaction</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>SCIE Q1</span><span>CCF-B</span></div></article>
      <article class="paper-card" style="--accent: var(--space);">{% include research-paper-heading.html doi="10.1177/07356331251322470" title="MetaClassroom: A New Paradigm and Experience for Programming Education" %}<p><strong>Wang, C. L.</strong>, Chen, X. J., Li, Y. F., Wang, P. J., Wang, H. M. &amp; Li, Y. Y.* (2025). <em>Journal of Educational Computing Research</em>.</p><div class="paper-tags"><span>SSCI Q1</span></div></article>
      <article class="paper-card" style="--accent: var(--space);">{% include research-paper-heading.html doi="10.1007/s10639-024-12654-7" title="A meta-analysis of learners' continuance intention toward online education platforms" %}<p>Dai, J., Zhang, X., &amp; <strong>Wang, C. L.</strong>* (2024). <em>Education and Information Technologies</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Corresponding Author</span></div></article>
      <article class="paper-card" style="--accent: var(--space);">{% include research-paper-heading.html doi="10.1057/s41599-024-02718-x" title="Digital art exhibitions and psychological well-being in Chinese Generation Z" %}<p>Xia, Y. Q., Deng, Y. L., Tao, X. Y., Zhang, S. N. &amp; <strong>Wang, C. L.</strong>* (2024). <em>Humanities &amp; Social Sciences Communications</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>A&amp;HCI</span><span>Corresponding Author</span></div></article>
      <article class="paper-card" style="--accent: var(--space);">{% include research-paper-heading.html doi="10.1177/21582440251339961" title="Before and After: How Did the Pandemic Reshape Virtual Laboratory Research?" %}<p>Wang, J. Y., Li, Y. Y., Chen, X. J., &amp; <strong>Wang, C. L.</strong>* (2025). <em>SAGE Open</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Corresponding Author</span></div></article>
      <article class="paper-card" style="--accent: var(--space);">{% include research-paper-heading.html doi="10.1111/jcal.12934" title="A Bibliometric Analysis of Studies on Technology-Supported Learning Environments" %}<p>Jing, Y. H., <strong>Wang, C. L.</strong>, Chen, Z. Y., Shen, S. S. &amp; Shadiev, R.* (2024). <em>Journal of Computer Assisted Learning</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Bibliometrics</span></div></article>
      <article class="paper-card" style="--accent: var(--space);">{% include research-paper-heading.html doi="10.1080/10494820.2024.2335481" title="Unleashing the Power of Virtual Learning Environment" %}<p>Jing, Y. H., Jian, D., <strong>Wang, C. L.</strong> &amp; Shadiev, R.* (2024). <em>Interactive Learning Environments</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Meta-analysis</span></div></article>
      <article class="paper-card" style="--accent: var(--space);">{% include research-paper-heading.html doi="10.1080/10494820.2024.2444533" title="Unveiling Learners' Intentions toward Influencer-led Education" %}<p>Chen, X. J., Yu, T., Jian, D., Jing, Y. H.* &amp; <strong>Wang, C. L.</strong> (2024). <em>Interactive Learning Environments</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Learning environment</span></div></article>
    </div>
  </section>

  <section class="research-section" id="programming-education">
    <h2>Technology-Enabled Programming Education</h2>
    <p class="section-lead">This direction explores AI-supported programming education, including MetaClassroom, AI-agent-supported collaborative learning, and ChatGPT-assisted programming problem solving.</p>
    <div class="paper-list">
      <article class="paper-card" style="--accent: var(--programming);">{% include research-paper-heading.html doi="10.1177/07356331261511182" title="Bridging and Reconstructing: Designing a Programming AI Agent to Optimize Learners’ Experience and Develop Programming Self-Concept" %}<p><strong>Wang, C. L.</strong><sup>#</sup>, Wang, H. M.<sup>#</sup>, Shao, J. H., Shang, X. R., Yu, T., &amp; Lin, Y. P.<sup>*</sup> (2026). <em>Journal of Educational Computing Research</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>AI Agents</span><span>Programming self-concept</span></div></article>
      <article class="paper-card" style="--accent: var(--programming);">{% include research-paper-heading.html doi="10.1177/07356331251322470" title="MetaClassroom: A New Paradigm and Experience for Programming Education" %}<p><strong>Wang, C. L.</strong>, Chen, X. J., Li, Y. F., Wang, P. J., Wang, H. M. &amp; Li, Y. Y.* (2025). <em>Journal of Educational Computing Research</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>中科院一区 Top</span></div></article>
      <article class="paper-card" style="--accent: var(--programming);">{% include research-paper-heading.html doi="10.1007/s10639-025-13487-8" title="Impact of AI-Agent-supported Collaborative Learning on University Programming Courses" %}<p>Wang, H. M.#, <strong>Wang, C. L.</strong>#, Chen, Z., Liu, F., Bao, C. J. &amp; Xu, X. L.* (2025). <em>Education and Information Technologies</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Co-first author</span></div></article>
      <article class="paper-card" style="--accent: var(--programming);">{% include research-paper-heading.html doi="10.1057/s41599-024-02751-w" title="What factors will affect the effectiveness of using ChatGPT to solve programming problems?" %}<p>Jing, Y. H., Wang, H. M., Chen, X. J., &amp; <strong>Wang, C. L.</strong>* (2024). <em>Humanities &amp; Social Sciences Communications</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>A&amp;HCI</span><span>Corresponding Author</span></div></article>
      <article class="paper-card" style="--accent: var(--programming);">{% include research-paper-heading.html doi="10.1108/itse-06-2026-0243" title="Designing and iteratively improving programming learning platforms from MetaClassroom to I-Learning Ecosystem: Symphony of design-based and action research" %}<p><strong>Wang, C. L.</strong>, Xu, X. T., Lin, Y. P., &amp; Chen, X. J.* (2026). <em>Interactive Technology and Smart Education</em>.</p><div class="paper-tags"><span>ESCI</span><span>First Author</span></div></article>
      <article class="paper-card" style="--accent: var(--programming);">{% include research-paper-heading.html doi="10.1080/10447318.2026.2692021" title="Human-AI Collaborative Learning Ecosystem: Effects of Multi-Agent-Based Programming Learning on Learning Outcomes, Computational Thinking, and Behavioral Patterns in Higher Education" %}<p>Xiao, Z. H.#, Wang, H. M.#,*, Jin, S., Lai, Y. T., Cao, Y., Zhang, Y. X., &amp; <strong>Wang, C. L.*</strong> (2026). <em>International Journal of Human-Computer Interaction</em>.</p><div class="paper-tags"><span>AI agents</span><span>Corresponding Author</span></div></article>
      <article class="paper-card" style="--accent: var(--programming);">{% include research-paper-heading.html doi="10.1177/07356331261494349" title="From prompting to scaffolding: Divergent human-AI interaction pathways of pre-service teachers in multi-agent micro-teaching simulation (MAMS)" %}<p>Du, R., Chen, Z., Shi, Y., <strong>Wang, C. L.</strong>, Zhao, H., &amp; Wang, Z. (2026). <em>Journal of Educational Computing Research</em>.</p><div class="paper-tags"><span>AI agents</span><span>MAMS</span></div></article>
    </div>
  </section>

  <section class="research-section" id="learner-modeling">
    <h2>Learner Behavior Modeling</h2>
    <p class="section-lead">This direction models adoption intention, continuance intention, behavioral intention, and knowledge-sharing mechanisms across AI and digital learning contexts.</p>
    <div class="paper-list">
      <article class="paper-card" style="--accent: var(--modeling);">{% include research-paper-heading.html doi="10.1177/07356331261511182" title="Bridging and Reconstructing: Designing a Programming AI Agent to Optimize Learners’ Experience and Develop Programming Self-Concept" %}<p><strong>Wang, C. L.</strong><sup>#</sup>, Wang, H. M.<sup>#</sup>, Shao, J. H., Shang, X. R., Yu, T., &amp; Lin, Y. P.<sup>*</sup> (2026). <em>Journal of Educational Computing Research</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>SEM</span><span>Human-computer trust</span></div></article>
      <article class="paper-card" style="--accent: var(--modeling);">{% include research-paper-heading.html doi="10.1111/jcal.13117" title="Deconstructing University Learners' Adoption Intention towards AIGC Technology" %}<p><strong>Wang, C. L.</strong>, Chen, X. J.*, Hu, Z. B., Jin, S. &amp; Gu, X. Q. (2025). <em>Journal of Computer Assisted Learning</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Adoption intention</span></div></article>
      <article class="paper-card" style="--accent: var(--modeling);">{% include research-paper-heading.html doi="10.1080/10447318.2023.2291609" title="Understanding the Continuance Intention of College Students Toward New E-learning Spaces" %}<p><strong>Wang, C. L.</strong>, Dai, J., Zhu, K. K., Yu, T.* &amp; Gu, X. Q. (2023). <em>International Journal of Human-Computer Interaction</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>SCIE Q1</span><span>CCF-B</span></div></article>
      <article class="paper-card" style="--accent: var(--modeling);">{% include research-paper-heading.html doi="10.1080/10447318.2024.2383033" title="Factors Influencing University Students' Behavioral Intention to Use Generative Artificial Intelligence" %}<p><strong>Wang, C. L.</strong>, Wang, H. M., Li, Y. Y., Dai, J., Gu, X. Q. &amp; Yu, T.* (2024). <em>International Journal of Human-Computer Interaction</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>SCIE Q1</span><span>CCF-B</span></div></article>
      <article class="paper-card" style="--accent: var(--modeling);">{% include research-paper-heading.html doi="10.1007/s12144-025-07813-z" title="What drives learners' behavioral intention to share knowledge on social media" %}<p><strong>Wang, C. L.</strong>, Chen, X. J. &amp; Yu, T.* (2025). <em>Current Psychology</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>fsQCA</span></div></article>
      <article class="paper-card" style="--accent: var(--modeling);">{% include research-paper-heading.html doi="10.1002/jcal.70277" title="Reshaping the language learning landscape: Factors influencing learners’ use of open-source text-to-video AI (Open-Sora) in second language acquisition" %}<p>Jiang, Y., &amp; <strong>Wang, C. L.*</strong> (2026). <em>Journal of Computer Assisted Learning</em>, <em>42</em>(4), e70277.</p><div class="paper-tags"><span>SSCI Q1</span><span>Corresponding Author</span></div></article>
      <article class="paper-card" style="--accent: var(--modeling);">{% include research-paper-heading.html doi="10.1016/j.ijme.2026.101620" title="Borrowed confidence? Managerial seniority, GenAI exposure, and two routes of AI advice reliance among business students" %}<p>Yu, T., Dai, J., Chen, X. J., &amp; <strong>Wang, C. L.</strong><sup>*</sup> (2027). <em>The International Journal of Management Education</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Corresponding Author</span><span data-zh="对 AI 建议的依赖">AI Advice Reliance</span></div></article>
      <article class="paper-card" style="--accent: var(--modeling);">{% include research-paper-heading.html doi="10.1016/j.ijme.2026.101430" title="From information evaluation to technology use: Generative AI adoption in Chinese business schools" %}<p>Yu, T., Dai, J., Chen, X. J., &amp; <strong>Wang, C. L.*</strong> (2026). <em>The International Journal of Management Education</em>, <em>24</em>(3), 101430.</p><div class="paper-tags"><span>SSCI Q1</span><span>Corresponding Author</span></div></article>
      <article class="paper-card" style="--accent: var(--modeling);">{% include research-paper-heading.html doi="10.1016/j.ijme.2025.101323" title="To use or not to use? Generative AI adoption in Chinese business schools" %}<p>Yu, T., Dai, J., Chen, X. J., &amp; <strong>Wang, C. L.*</strong> (2026). <em>The International Journal of Management Education</em>, <em>24</em>(1), 101323.</p><div class="paper-tags"><span>SSCI Q1</span><span>Corresponding Author</span></div></article>
      <article class="paper-card" style="--accent: var(--modeling);">{% include research-paper-heading.html doi="10.1057/s41599-026-07606-0" title="Academic transformation in the era of artificial intelligence: Drivers of university faculty adoption of GenAI based on the UTAUT model" %}<p>Wang, J. Y., Wang, H. M., Yang, J. W.*, &amp; <strong>Wang, C. L.*</strong> (2026). <em>Humanities and Social Sciences Communications</em>, <em>13</em>, 1268.</p><div class="paper-tags"><span>SSCI Q1</span><span>A&amp;HCI</span><span>Corresponding Author</span></div></article>
      <article class="paper-card" style="--accent: var(--modeling);">{% include research-paper-heading.html doi="10.1057/s41599-023-01904-7" title="Adoption of blended learning: Chinese university students’ perspectives" %}<p>Yu, T., Dai, J., &amp; <strong>Wang, C. L.*</strong> (2023). <em>Humanities &amp; Social Sciences Communications</em>, <em>10</em>, 390.</p><div class="paper-tags"><span>SSCI Q1</span><span>A&amp;HCI</span><span>Corresponding Author</span></div></article>
    </div>
  </section>

  <section class="research-section" id="macro-edtech">
    <h2>Macro Educational Technology Research</h2>
    <p class="section-lead">This direction covers macro-level educational technology research, including methodological evaluation, guideline construction, framework design, policy analysis, and field mapping.</p>
    <div class="paper-list">
      <article class="paper-card" style="--accent: var(--macro);">{% include research-paper-heading.html doi="10.1002/rev3.70265" title="Qualitative comparative analysis in educational research: A systematic mapping and methodological appraisal of QCA studies" %}<p><strong>Wang, C. L.</strong>, Fang, X. J., Mao, W. Y., Wang, H. M., Chen, X. J., &amp; Lin, Y. P.* (2026). <em>Review of Education</em>, 14(3), e70265.</p><div class="paper-tags"><span>ESCI</span><span>First Author</span><span>Systematic mapping</span><span>BERTopic</span></div></article>
      <article class="paper-card" style="--accent: var(--macro);">{% include research-paper-heading.html doi="10.1007/s11423-025-10535-5" title="The journey of challenges and victories: transformation action framework in the GenAI era" %}<p><strong>Wang, C. L.</strong>, Chen, Y. F., Hu, Z. B., Li, Y. Y., &amp; Gu, X. Q. (2025). <em>Educational Technology Research and Development</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Framework design</span></div></article>
      <article class="paper-card" style="--accent: var(--macro);">{% include research-paper-heading.html doi="10.1057/s41599-024-02717-y" title="Education Reform and Change Driven by Digital Technology" %}<p><strong>Wang, C. L.</strong>, Chen, X. J., Yu, T., Liu, Y. D. &amp; Jing, Y. H.* (2024). <em>Humanities &amp; Social Sciences Communications</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>A&amp;HCI</span><span>Bibliometrics</span></div></article>
      <article class="paper-card" style="--accent: var(--macro);">{% include research-paper-heading.html doi="10.1007/s10639-023-12178-6" title="Bibliometric mapping techniques in educational technology research" %}<p>Jing, Y., <strong>Wang, C. L.</strong>, Chen, Y., Wang, H., Yu, T., &amp; Shadiev, R.* (2023). <em>Education and Information Technologies</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Systematic review</span></div></article>
      <article class="paper-card" style="--accent: var(--macro);">{% include research-paper-heading.html doi="10.22318/icls2025.986726" title="The Future Landscape of Education: Generative AI in Higher Education" %}<p>Xiao, Z., <strong>Wang, C. L.</strong>, Lai, Y., Wang, H., &amp; Gu, X. (2025). <em>Proceedings of the 19<sup>th</sup> International Conference of the Learning Sciences - ICLS2025</em>.</p><div class="paper-tags"><span>Framework</span><span>ISLS</span></div></article>
    </div>
  </section>

  <section class="research-section" id="other-research">
    <h2>Other Research</h2>
    <p class="section-lead">This section includes interdisciplinary studies that connect educational evaluation, teacher training, leadership theory, robotics, volunteering, emergency remote teaching, music education, and dance education.</p>
    <div class="paper-list">
      <article class="paper-card" style="--accent: var(--other);">{% include research-paper-heading.html doi="10.1016/j.stueduc.2024.101423" title="Assessment as learning: Evidence based on meta-analysis and quantitative ethnography research" %}<p>Liu, Y. C., Xu, G. R., Yuan, S., Zhou, C., &amp; <strong>Wang, C. L.</strong>* (2024). <em>Studies in Educational Evaluation</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Corresponding Author</span></div></article>
      <article class="paper-card" style="--accent: var(--other);">{% include research-paper-heading.html doi="10.30191/ETS.202501_28(1).SP02" title="Instructional Design Guidelines for Virtual Reality-Based Teacher Training" %}<p>Li, Y. Y., <strong>Wang, C. L.</strong> &amp; Gu, X. Q.* (2024). <em>Education Technology &amp; Society</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Meta-analysis</span></div></article>
      <article class="paper-card" style="--accent: var(--other);">{% include research-paper-heading.html doi="10.1177/21582440241285763" title="Evolution and Current Research Status of Educational Leadership Theory" %}<p>Peng, T., <strong>Wang, C. L.</strong>, Xu, J., Dai, J. &amp; Yu, T.* (2024). <em>SAGE Open</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Content analysis</span></div></article>
      <article class="paper-card" style="--accent: var(--other);">{% include research-paper-heading.html doi="10.1080/10447318.2025.2504198" title="From Perception to Trust: The Multidimensional Landscape of Anthropomorphism in Robotics" %}<p>Shang, X., Liu, Z., Gong, C., He, Z., &amp; <strong>Wang, C. L.</strong>* (2025). <em>International Journal of Human-Computer Interaction</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>SCIE Q1</span><span>CCF-B</span><span>Corresponding Author</span></div></article>
      <article class="paper-card" style="--accent: var(--other);">{% include research-paper-heading.html doi="10.1007/s12144-025-08052-y" title="Motivation and mechanism of university volunteers' participation in major sport events" %}<p>Chen, J., Tang, Y.*, &amp; <strong>Wang, C. L.</strong>* (2025). <em>Current Psychology</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Grounded theory</span></div></article>
      <article class="paper-card" style="--accent: var(--other);">{% include research-paper-heading.html doi="10.1177/21582440231212160" title="The Implementation Path and Problems Encountered During Emergency Remote Teaching" %}<p>Jing, Y. H., Chen, X. J., Zhu, K. K., Shen, S. S., &amp; <strong>Wang, C. L.</strong>* (2023). <em>SAGE Open</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>Corresponding Author</span></div></article>
      <article class="paper-card" style="--accent: var(--other);">{% include research-paper-heading.html doi="10.1057/s41599-025-04616-2" title="Empowering music education with technology: a bibliometric perspective" %}<p>Ma, Y. &amp; <strong>Wang, C. L.</strong>* (2025). <em>Humanities and Social Sciences Communications</em>.</p><div class="paper-tags"><span>SSCI Q1</span><span>A&amp;HCI</span></div></article>
      <article class="paper-card" style="--accent: var(--other);">{% include research-paper-heading.html doi="10.1080/14647893.2025.2570912" title="Thinking outside the box: A systematic review of gamification trends in children's dance" %}<p>Liu, W. S., Chen, L. J., Zhong, X. T., Liu, W., Chen, X. J., &amp; <strong>Wang, C. L.</strong>* (2025). <em>Research in Dance Education</em>.</p><div class="paper-tags"><span>A&amp;HCI</span><span>Systematic review</span></div></article>
    </div>
  </section>
</div>
