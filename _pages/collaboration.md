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

.ongoing-list {
  display: grid;
  gap: 1.15rem;
}

.ongoing-card {
  position: relative;
  padding: 1.2rem 1.35rem 1.25rem 1.45rem;
  border: 1px solid transparent;
  border-radius: 10px;
  background:
    linear-gradient(var(--paper), var(--paper)) padding-box,
    linear-gradient(135deg, var(--indigo), rgba(255,255,255,0) 58%, rgba(15,118,110,.45)) border-box;
  box-shadow: 0 10px 26px rgba(23,32,51,.05);
}

.ongoing-card::before {
  content: "";
  position: absolute;
  left: 0;
  top: 1.05rem;
  bottom: 1.05rem;
  width: 4px;
  border-radius: 4px;
  background: var(--indigo);
}

.ongoing-head {
  display: flex;
  align-items: baseline;
  gap: .65rem;
  margin-bottom: .5rem;
}

.ongoing-num {
  flex: 0 0 auto;
  display: inline-block;
  padding: .1rem .48rem;
  border-radius: 999px;
  background: rgba(52, 74, 122, .1);
  color: var(--indigo);
  font-size: .82rem;
  font-weight: 700;
  letter-spacing: .04em;
}

.ongoing-head h3 {
  margin: 0;
  color: var(--ink);
  font-size: 1.14rem;
  line-height: 1.35;
}

.ongoing-desc {
  margin: 0;
  color: var(--muted);
  font-size: .98rem;
  line-height: 1.65;
}

.ongoing-refs {
  margin: .9rem 0 0;
  padding: .85rem 1rem .85rem 2.1rem;
  border-top: 1px solid var(--line);
  border-radius: 8px;
  background: var(--soft);
  list-style: decimal;
}

.ongoing-refs li {
  position: static;
  margin: 0 0 .55rem;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  color: var(--muted);
  font-size: .9rem;
  line-height: 1.55;
}

.ongoing-refs li:last-child {
  margin-bottom: 0;
}

.ongoing-refs li::before {
  display: none;
}

.ongoing-refs a {
  word-break: break-all;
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

## Ongoing Research Projects

<div class="ongoing-list">
<article class="ongoing-card">
  <div class="ongoing-head">
    <span class="ongoing-num">01</span>
    <h3>Learning Motivation and Higher-Order Thinking Cultivation in the GenAI Era</h3>
  </div>
  <p class="ongoing-desc">My doctoral research project, integrating educational psychology, positive psychology, and educational technology to investigate how generative AI shapes learners' academic motivation, engagement, and higher-order thinking development.</p>
  <ol class="ongoing-refs">
    <li><strong>Wang, C. L.</strong><sup>#</sup>, Chen, X. J.<sup>#</sup>, Feng, Y. H., Du, R. Q., Zhang, W. X., &amp; Lin, Y. P.<sup>*</sup> (2026). Generative AI and higher-order thinking skills in education (GenAI-HOTS): an evidence framework from a systematic literature synthesis. <em>Interactive Learning Environments</em>. Advance online publication. <a href="https://doi.org/10.1080/10494820.2026.2774928" target="_blank" rel="noopener noreferrer">https://doi.org/10.1080/10494820.2026.2774928</a></li>
  </ol>
</article>

<article class="ongoing-card">
  <div class="ongoing-head">
    <span class="ongoing-num">02</span>
    <h3>Educational Measurement and International Large-Scale Assessment Data</h3>
  </div>
  <p class="ongoing-desc">Secondary data analysis of international large-scale educational assessments from the OECD (Organisation for Economic Co-operation and Development) and the IEA (International Association for the Evaluation of Educational Achievement), covering <strong>PISA</strong>, <strong>TIMSS</strong>, <strong>TALIS</strong>, <strong>ICILS</strong>, <strong>ICCS</strong>, <strong>SSES</strong>, <strong>LaNA</strong>, and <strong>PIAAC</strong>. In parallel, this line of work conducts cross-sectional survey studies as well as combined "intervention + survey" investigations.</p>
</article>

<article class="ongoing-card">
  <div class="ongoing-head">
    <span class="ongoing-num">03</span>
    <h3>Text Analysis and Modeling</h3>
  </div>
  <p class="ongoing-desc">Applying computational text-mining and topic-modeling techniques—such as <strong>BERTopic</strong> and <strong>LDA</strong>—to uncover latent thematic structures, discourse patterns, and research trends from educational and academic text corpora.</p>
  <ol class="ongoing-refs">
    <li><strong>Wang, C. L.</strong><sup>#</sup>, Chen, X. J.<sup>#</sup>, Feng, Y. H., Du, R. Q., Zhang, W. X., &amp; Lin, Y. P.<sup>*</sup> (2026). Generative AI and higher-order thinking skills in education (GenAI-HOTS): an evidence framework from a systematic literature synthesis. <em>Interactive Learning Environments</em>. Advance online publication. <a href="https://doi.org/10.1080/10494820.2026.2774928" target="_blank" rel="noopener noreferrer">https://doi.org/10.1080/10494820.2026.2774928</a></li>
    <li>Wang, C. L., Fang, X. J., Mao, W. Y., Wang, H. M., Chen, X. J., &amp; Lin, Y. P. (2026). Qualitative comparative analysis in educational research: A systematic mapping and methodological appraisal of QCA studies. <em>Review of Education, 14</em>(3), e70265. <a href="https://doi.org/10.1002/rev3.70265" target="_blank" rel="noopener noreferrer">https://doi.org/10.1002/rev3.70265</a></li>
  </ol>
</article>

<article class="ongoing-card">
  <div class="ongoing-head">
    <span class="ongoing-num">04</span>
    <h3>GenAI-Centered Educational Intervention Experiments</h3>
  </div>
  <p class="ongoing-desc">Designing pedagogical scaffolds, building custom learning platforms, and developing multi-agent systems to conduct empirical educational intervention experiments across domains including embedded programming, language learning, and Python programming. Representative publications include:</p>
  <ol class="ongoing-refs">
    <li>Wang, C. L., Chen, X. J., Li, Y. F., Wang, P. J., Wang, H. M., &amp; Li, Y. Y. (2025). MetaClassroom: A New Paradigm and Experience for Programming Education. <em>Journal of Educational Computing Research</em>, 63(4), 864–901. <a href="https://doi.org/10.1177/07356331251322470" target="_blank" rel="noopener noreferrer">https://doi.org/10.1177/07356331251322470</a></li>
    <li>Wang, H. M., Wang, C. L., Chen, Z., Liu, F., Bao, C. J., &amp; Xu, X. L. (2025). Impact of AI-Agent-supported Collaborative Learning on the Learning Outcomes of University Programming Courses. <em>Education and Information Technologies</em>, 30, 17717–17749. <a href="https://doi.org/10.1007/s10639-025-13487-8" target="_blank" rel="noopener noreferrer">https://doi.org/10.1007/s10639-025-13487-8</a></li>
    <li>Xu, J., Wang, C. L., Luo, Y. Y., Yang, H., Wu, H. N., &amp; Wu, Y. H. (2027). Frictionless tools, regulated minds: Designing GenAI diagnostic scaffolding for self-regulated learning in higher education. <em>The Internet and Higher Education</em>, 72, Article 101125. <a href="https://doi.org/10.1016/j.iheduc.2026.101125" target="_blank" rel="noopener noreferrer">https://doi.org/10.1016/j.iheduc.2026.101125</a></li>
    <li>Jing, Y. H., Wang, H. M., Chen, X. J., &amp; Wang, C. L. (2024). What factors will affect the effectiveness of using ChatGPT to solve programming problems? A quasi-experimental study. <em>Humanities &amp; Social Sciences Communications</em>, 11, 319. <a href="https://doi.org/10.1057/s41599-024-02751-w" target="_blank" rel="noopener noreferrer">https://doi.org/10.1057/s41599-024-02751-w</a></li>
    <li>Xiao, Z. H., Wang, H. M., Jin, S., Lai, Y. T., Cao, Y., Zhang, Y. X., &amp; Wang, C. L. (2026). Human-AI Collaborative Learning Ecosystem: Effects of Multi-Agent-Based Programming Learning on Learning Outcomes, Computational Thinking, and Behavioral Patterns in Higher Education. <em>International Journal of Human-Computer Interaction</em>, 1–22. <a href="https://doi.org/10.1080/10447318.2026.2692021" target="_blank" rel="noopener noreferrer">https://doi.org/10.1080/10447318.2026.2692021</a></li>
    <li>Wang, J. Q., Wang, C. L., Xiao, T., &amp; Zhang, X. Y. (2025). Enhancing English Language Learning Through Moral Dilemmas: A Comparative Study of GPT and Human-Written Stories. <em>Language Teaching Research</em>, 1–32. <a href="https://doi.org/10.1177/13621688251391412" target="_blank" rel="noopener noreferrer">https://doi.org/10.1177/13621688251391412</a></li>
    <li>Du, R., Chen, Z., Shi, Y., Wang, C. L., Zhao, H., &amp; Wang, Z. (2026). From prompting to scaffolding: Divergent human-AI interaction pathways of pre-service teachers in multi-agent micro-teaching simulation (MAMS). <em>Journal of Educational Computing Research</em>. Advance online publication. <a href="https://doi.org/10.1177/07356331261494349" target="_blank" rel="noopener noreferrer">https://doi.org/10.1177/07356331261494349</a></li>
  </ol>
</article>
</div>

</div>
