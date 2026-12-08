---
layout: default
permalink: /collaboration/
title: "Collaboration & Projects"
excerpt: "Research collaboration and academic resources from Chengliang Wang in AI in education, learning environments and education research methods."
author_profile: true
---

<style>
.collaboration-page {
  --ink: #172033;
  --muted: #5f6b7a;
  --line: rgba(23, 32, 51, .13);
  --soft: #f6f8fb;
  --paper: #ffffff;
  --teal: #0f766e;
  --coral: #b55a3c;
  --gold: #b6821b;
  --indigo: #344a7a;
  color: var(--ink);
  font-family: "Times New Roman", Times, serif;
}

.collaboration-page * {
  box-sizing: border-box;
}

.collaboration-hero {
  scroll-margin-top: 80px;
  padding: 8px 0 28px;
  border-bottom: 1px solid #dce2e0;
  color: #292f33;
  background: #fff;
}

.collaboration-hero .collaboration-kicker {
  margin: 0 0 12px;
  letter-spacing: 0;
  text-transform: uppercase;
  font-size: 13px;
  font-weight: 400;
  color: #64716e;
}

.collaboration-hero h1 {
  margin: 0;
  padding: 0;
  color: #292f33;
  border: 0;
  font-family: inherit;
  font-size: 40px;
  line-height: 1.15;
  letter-spacing: 0;
}

.collaboration-hero p:last-of-type {
  max-width: 820px;
  margin: 20px 0 0;
  color: #515c62;
  font-size: 18px;
  font-weight: 400;
  line-height: 1.65;
}

.collaboration-tags {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0;
  margin-top: 28px;
  padding-top: 24px;
  border-top: 1px solid #dce2e0;
}

.collaboration-tag {
  min-width: 0;
  padding: 0 24px;
  border-left: 1px solid #dce2e0;
}

.collaboration-tag:first-child {
  padding-left: 0;
  border-left: 0;
}

.collaboration-tag strong {
  display: block;
  color: #292f33;
  font-size: 20px;
  line-height: 1.25;
  overflow-wrap: anywhere;
}

.collaboration-tag span {
  display: block;
  margin-top: 8px;
  color: #515c62;
  font-size: 14px;
  line-height: 1.5;
}

.collaboration-page h2 {
  margin: 2.8rem 0 1rem;
  padding-top: 1.15rem;
  border-top: 1px solid var(--line);
  border-bottom: 0;
  color: var(--ink);
  font-size: clamp(1.25rem, 2vw, 1.72rem);
  line-height: 1.2;
}

.collaboration-hero + h2 {
  margin-top: 32px;
  padding-top: 0;
  border-top: 0;
}

.collaboration-page ul {
  display: grid;
  gap: .8rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.collaboration-page li {
  position: relative;
  padding: .95rem 1rem .95rem 1.1rem;
  border: 1px solid transparent;
  border-radius: 8px;
  background:
    linear-gradient(var(--paper), var(--paper)) padding-box,
    linear-gradient(135deg, var(--teal), rgba(255,255,255,0) 58%, rgba(182,130,27,.55)) border-box;
  box-shadow: 0 12px 30px rgba(23,32,51,.06);
  color: var(--muted);
  font-size: .98rem;
  line-height: 1.6;
}

.collaboration-page li::before {
  content: "";
  position: absolute;
  left: 0;
  top: .9rem;
  bottom: .9rem;
  width: 4px;
  border-radius: 4px;
  background: var(--teal);
}

.collaboration-page a {
  color: var(--indigo);
  font-weight: 700;
  text-decoration: none;
}

.collaboration-page a:hover {
  text-decoration: underline;
}

.email-highlight {
  display: inline-flex;
  align-items: center;
  margin: 0 .12rem;
  padding: .12rem .5rem;
  border: 1px solid transparent;
  border-radius: 999px;
  background:
    linear-gradient(#fff, #fff) padding-box,
    linear-gradient(135deg, var(--teal), var(--gold), var(--coral)) border-box;
  box-shadow: 0 8px 22px rgba(15,118,110,.16);
  color: var(--teal) !important;
  font-weight: 800;
  white-space: nowrap;
}

.email-highlight:hover {
  color: #fff !important;
  background:
    linear-gradient(135deg, var(--teal), var(--coral)) padding-box,
    linear-gradient(135deg, var(--teal), var(--gold), var(--coral)) border-box;
  text-decoration: none !important;
}

.project-list {
  display: grid;
  gap: 1.5rem;
}

.project-card {
  position: relative;
  padding: 1.35rem 1.4rem 1.4rem 1.5rem;
  border: 1px solid transparent;
  border-radius: 10px;
  background:
    linear-gradient(var(--paper), var(--paper)) padding-box,
    linear-gradient(135deg, var(--teal), rgba(255,255,255,0) 58%, rgba(182,130,27,.55)) border-box;
  box-shadow: 0 12px 30px rgba(23,32,51,.06);
}

.project-card::before {
  content: "";
  position: absolute;
  left: 0;
  top: 1.15rem;
  bottom: 1.15rem;
  width: 4px;
  border-radius: 4px;
  background: var(--teal);
}

.project-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: .75rem 1rem;
  margin-bottom: .75rem;
}

.project-header h3 {
  margin: 0;
  color: var(--ink);
  font-size: 1.22rem;
  line-height: 1.3;
  flex: 1 1 280px;
}

.project-link {
  display: inline-flex;
  align-items: center;
  gap: .35rem;
  padding: .35rem .85rem;
  border: 1px solid transparent;
  border-radius: 999px;
  background:
    linear-gradient(#fff, #fff) padding-box,
    linear-gradient(135deg, var(--teal), var(--gold), var(--coral)) border-box;
  box-shadow: 0 6px 18px rgba(15,118,110,.14);
  color: var(--teal) !important;
  font-size: .9rem;
  font-weight: 700;
  white-space: nowrap;
  text-decoration: none !important;
  transition: all .2s ease;
}

.project-link:hover {
  color: #fff !important;
  background:
    linear-gradient(135deg, var(--teal), var(--coral)) padding-box,
    linear-gradient(135deg, var(--teal), var(--gold), var(--coral)) border-box;
  transform: translateY(-1px);
}

.project-desc {
  margin: 0 0 1.1rem;
  color: var(--muted);
  font-size: .98rem;
  line-height: 1.65;
}

.project-gallery {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: .85rem;
}

.project-gallery figure {
  margin: 0;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--soft);
  transition: transform .2s ease, box-shadow .2s ease;
}

.project-gallery figure:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(23,32,51,.1);
}

.project-gallery a {
  display: block;
  text-decoration: none;
}

.project-gallery img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.project-gallery figcaption {
  padding: .45rem .6rem;
  color: var(--muted);
  font-size: .82rem;
  line-height: 1.35;
  text-align: center;
  background: #fff;
  border-top: 1px solid var(--line);
}

@media (max-width: 900px) {
  .collaboration-tags {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding-top: 4px;
  }

  .collaboration-tag {
    padding: 20px;
  }

  .collaboration-tag:nth-child(odd) {
    padding-left: 0;
    border-left: 0;
  }

  .collaboration-tag:nth-child(n + 3) {
    border-top: 1px solid #dce2e0;
  }

  .project-gallery {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 620px) {
  .collaboration-hero h1 {
    font-size: 32px;
  }

  .collaboration-hero {
    padding-bottom: 12px;
  }

  .collaboration-tag {
    padding-right: 12px;
  }

  .project-gallery {
    grid-template-columns: 1fr;
  }
}
</style>

<div class="collaboration-page" markdown="1">

<section class="collaboration-hero">
  <p class="collaboration-kicker">Collaboration</p>
  <h1>Collaboration & Projects</h1>
  <p>Collaborative research connects intelligent learning environments, AI agents, programming learning, public academic service, and method support.</p>
  <div class="collaboration-tags" aria-label="Collaboration focus">
    <div class="collaboration-tag"><strong>Research Network</strong><span>Cross-institutional collaborators and mentors</span></div>
    <div class="collaboration-tag"><strong>AI Agents</strong><span>Vertical design and implementation</span></div>
    <div class="collaboration-tag"><strong>Learning Environments</strong><span>Spaces, programming learning, and experience</span></div>
    <div class="collaboration-tag"><strong>Public Service</strong><span>Journal metrics, courses, and method resources</span></div>
  </div>
</section>

## Collaboration

- I have collaborated extensively with PhD students <a href="https://www.researchgate.net/profile/Yupeng-Lin" target="_blank">Yupeng Lin</a> and <a href="https://frank-haoming.github.io" target="_blank">Haoming Wang</a> from Tsinghua University, as well as Associate Professor <a href="https://scholar.google.com/citations?user=P6iOYgQAAAAJ&hl=en" target="_blank">Teng Yu</a> from Guangdong Polytechnic Normal University. I also maintain close professional ties with Associate Professor Yuhui Jing of Zhejiang University of Technology, <a href="https://scholar.google.com/citations?user=I7Go3k0AAAAJ&hl=en" target="_blank">Yuanyuan Li</a> from Shanghai Normal University, and <a href="https://scholar.google.com/citations?user=l2Lo1lYAAAAJ&hl=en" target="_blank">Xiaojiao Chen</a>, an incoming Master’s student at Beijing Normal University. Furthermore, I collaborate with <a href="https://scholar.google.com/citations?user=JdYNWP0AAAAJ&hl=en" target="_blank">Zihan Xiao</a> from the Pudong Institute of Education Development and Professor <a href="https://scholar.google.com/citations?user=TVXmoNkAAAAJ&hl=en" target="_blank">Rustam Shadiev</a> from Zhejiang University. 
Additionally, <a href="https://scholar.google.com/citations?user=Ra8fbcYAAAAJ&hl=en" target="_blank">Jian Dai</a> has been a vital collaborator of mine; though he has transitioned to a direct PhD program in the School of Management, he has recently published several high-quality papers in AJG 3 journals.

- Our collaboration revolves around <a href="https://mp.weixin.qq.com/s/cO4WHEJo2nlkxlWKzI0Yfw" target="_blank">intelligent technology-enabled programming learning</a> (instructional foundation), the <a href="https://mp.weixin.qq.com/s/-msDQsIz6kHtKwSwHA3k3g" target="_blank">construction of intelligent learning environments</a> (learning spaces), and the design and implementation of AI Agents. Beyond these areas, I am also interested in the transformative value of technology in language learning—a research direction rooted in my own personal experiences. Additionally, I occasionally contribute to pedagogical methodology; I have recently developed <a href="https://link.springer.com/article/10.1007/s10639-023-12178-6" target="_blank">application standards for bibliometric mapping</a> and a user guide for Qualitative Comparative Analysis (QCA), which is currently under external review.

- In summary, my research begins with the construction of intelligent learning environments and the vertical design of AI Agents. It focuses on three core pillars: learner experience, behavioral modeling, and cognitive development, ultimately exploring how cutting-edge AI can empower teaching, learning, management, and assessment.

- Our team is also committed to academic public service. We have compiled a set of key metrics for SSCI journals in Education, which can <a href="https://mp.weixin.qq.com/s/lMOSSRYn50dYkK_doqWrpw" target="_blank">be accessed for free</a>. Additionally, I offer a series of free courses on my <a href="https://space.bilibili.com/481706784?spm_id_from=333.788.upinfo.head.click" target="_blank">Bilibili homepage</a>, covering topics such as Structural Equation Modeling (SEM), Quasi-experimental Design, Systematic Literature Review writing, and Bibliometrics. In the future, I plan to launch a series of methodology courses covering Qualitative Comparative Analysis (QCA) and Artificial Neural Networks (ANN).

- I maintain an open attitude toward collaboration; however, to ensure high-quality outcomes given my current capacity, I apply certain baseline criteria for new partnerships. Nevertheless, I welcome potential collaborators to reach out via email <a class="email-highlight" href="mailto:wcledutech@gmail.com">wcledutech@gmail.com</a>. I aim to make time for a brief discussion with all inquiries to efficiently explore the possibility of working together.

## Projects

<div class="project-list">
<article class="project-card">
  <div class="project-header">
    <h3>Hello, AI! Interactive 3D Pop-up Textbook for Contextualized AI Literacy</h3>
    <a class="project-link" href="https://wcledutech.github.io/AI-Education-Gamified-3D-World/" target="_blank" rel="noopener noreferrer">Visit Project ↗</a>
  </div>
  <p class="project-desc">An interactive 3D pop-up paper-craft textbook designed for secondary school AI literacy education. Learners click to open the hardcover pop-up book and explore three rotatable, zoomable immersive 3D scenes: the <strong>AI Smart City</strong> (distinguishing AI systems from rule-based automation and understanding the input–processing–output workflow), the <strong>AI Training Lab</strong> (labeling image data by hand and training a real convolutional neural network directly in the browser via TensorFlow.js, using controlled comparisons to see how class balance and noisy labels affect model performance), and the <strong>AI Fact-Check Center</strong> (verifying AI-generated claims against evidence and practicing responsible AI use), culminating in an automatically generated personal AI exploration report. Ready to experience directly in the browser with no installation required.</p>
  <div class="project-gallery">
    <figure>
      <a href="/images/projects/hello-ai-smart-city.png" target="_blank" rel="noopener noreferrer"><img src="/images/projects/hello-ai-smart-city.png" alt="Hello, AI! Unit 1: AI Smart City 3D pop-up scene" loading="lazy"></a>
      <figcaption>Unit 1: AI Smart City</figcaption>
    </figure>
    <figure>
      <a href="/images/projects/hello-ai-training-lab.png" target="_blank" rel="noopener noreferrer"><img src="/images/projects/hello-ai-training-lab.png" alt="Hello, AI! Unit 2: AI Training Lab 3D pop-up scene" loading="lazy"></a>
      <figcaption>Unit 2: AI Training Lab</figcaption>
    </figure>
    <figure>
      <a href="/images/projects/hello-ai-fact-check.png" target="_blank" rel="noopener noreferrer"><img src="/images/projects/hello-ai-fact-check.png" alt="Hello, AI! Unit 3: AI Fact-Check Center 3D pop-up scene" loading="lazy"></a>
      <figcaption>Unit 3: AI Fact-Check Center</figcaption>
    </figure>
  </div>
</article>

<article class="project-card">
  <div class="project-header">
    <h3>Novice-Friendliness Empirical Ranking of 27 SSCI Educational Technology Journals</h3>
    <a class="project-link" href="https://wcledutech.github.io/edtech-ssci-novice-ranking/" target="_blank" rel="noopener noreferrer">Visit Project ↗</a>
  </div>
  <p class="project-desc">An interactive empirical analysis platform designed to help early-career researchers and novice authors evaluate journal ecosystems and select publication venues in educational technology. Built on OpenAlex data covering <strong>8,106</strong> empirical and review articles (2023–2025), <strong>38,428</strong> historical publication records, and <strong>17,593</strong> unique authors across 27 Web of Science SSCI educational technology journals, the tool quantifies novice friendliness through author-team maximum <em>h</em>-index and repeat-author rates. It features an interactive <strong>four-quadrant ecosystem scatter plot</strong> with detailed journal profiles, a <strong>full 27-journal sortable evidence table</strong> across 13 indicators, and a <strong>custom weight simulator</strong> for real-time sensitivity checks.</p>
  <div class="project-gallery">
    <figure>
      <a href="/images/projects/edtech-ranking-overview.png" target="_blank" rel="noopener noreferrer"><img src="/images/projects/edtech-ranking-overview.png" alt="EdTech SSCI Journal Novice-Friendliness Overview and KPIs" loading="lazy"></a>
      <figcaption>Overview &amp; Key Metrics</figcaption>
    </figure>
    <figure>
      <a href="/images/projects/edtech-ranking-quadrant.png" target="_blank" rel="noopener noreferrer"><img src="/images/projects/edtech-ranking-quadrant.png" alt="Four-Quadrant Journal Ecosystem Scatter Plot and Journal Profile" loading="lazy"></a>
      <figcaption>Four-Quadrant Ecosystem &amp; Profile</figcaption>
    </figure>
    <figure>
      <a href="/images/projects/edtech-ranking-table.png" target="_blank" rel="noopener noreferrer"><img src="/images/projects/edtech-ranking-table.png" alt="Full 27-Journal Empirical Evidence Ranking Table" loading="lazy"></a>
      <figcaption>27-Journal Evidence Ranking Table</figcaption>
    </figure>
  </div>
</article>
</div>

</div>
