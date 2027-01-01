---
permalink: /
title: ""
seo_title: "Chengliang Wang | AI in Education | ACU"
seo_title_suffix: false
excerpt: "Chengliang Wang, PhD researcher at Australian Catholic University, studies AI in education, programming learning, and intelligent learning environments."
profile_page: true
lang: "en"
author_profile: true
about_sidebar_nav: true
redirect_from:
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<style>
.about-page {
  --ink: #172033;
  --muted: #5f6b7a;
  --line: rgba(23, 32, 51, .13);
  --soft: #f6f8fb;
  --paper: #ffffff;
  --teal: #0f766e;
  --coral: #b55a3c;
  --gold: #b6821b;
  --indigo: #344a7a;
  --plum: #6b3f68;
  --green: #4f6f52;
  color: var(--ink);
  font-family: "Times New Roman", Times, serif;
}

.about-page * {
  box-sizing: border-box;
}

.about-sidebar-nav {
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

.about-sidebar-nav__title {
  margin: 0 0 .35rem;
  color: var(--muted);
  font-size: .72rem;
  font-weight: 700;
  letter-spacing: .08em;
  line-height: 1.2;
  text-transform: uppercase;
}

.about-sidebar-nav a {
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

.about-sidebar-nav a::after {
  content: "";
  width: .36rem;
  height: .36rem;
  flex: 0 0 auto;
  border-top: 1px solid currentColor;
  border-right: 1px solid currentColor;
  opacity: .42;
  transform: rotate(45deg);
}

.about-sidebar-nav a:hover {
  color: var(--teal);
  border-color: rgba(15,118,110,.22);
  background: rgba(15,118,110,.07);
  transform: translateY(-1px);
}

.about-section {
  margin: 2.8rem 0;
  padding-top: 1.15rem;
  border-top: 1px solid var(--line);
}

.about-section h1,
.about-section h2,
.about-card h2,
.about-card h3 {
  margin: 0;
  border: 0;
}

.about-section h1,
.about-section h2 {
  font-size: clamp(1.28rem, 2vw, 1.72rem);
  line-height: 1.2;
}

.about-page .about-section > h2 {
  margin-bottom: .5em;
}

.about-section h1 {
  padding: 0;
  font-family: inherit;
}

.about-section h1::before {
  content: none;
}

.section-lead {
  max-width: 900px;
  margin: .65rem 0 1.2rem;
  color: var(--muted);
  font-size: 1.02rem;
  line-height: 1.62;
}

.about-page #profile > h1 {
  margin-bottom: 12px;
  font-size: 32px;
  line-height: 1.2;
  letter-spacing: 0;
}

.about-page #profile > .section-lead {
  max-width: 800px;
  margin: 0 0 22px;
  font-size: 17px;
}

.about-page .profile-links {
  margin: 0 0 28px;
  text-align: left;
  letter-spacing: 0;
}

.about-page .profile-language {
  margin: 0 0 22px;
  font-size: 16px;
  line-height: 1.5;
}

.about-page .profile-language a {
  color: var(--teal);
}

.about-page .profile-destinations {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.about-page .profile-destination {
  display: grid;
  grid-template-columns: 22px minmax(0, 1fr) 16px;
  align-items: center;
  gap: 10px;
  min-width: 0;
  min-height: 82px;
  padding: 16px;
  color: var(--ink);
  text-decoration: none;
}

.about-page .profile-destination > .fas {
  color: var(--teal);
  font-size: 18px;
}

.about-page .profile-destination + .profile-destination {
  border-left: 1px solid var(--line);
}

.about-page .profile-destination > .fa-arrow-right {
  font-size: 13px;
}

.about-page .profile-destination strong {
  display: block;
  font-size: 19px;
  line-height: 1.35;
  font-weight: 700;
}

.about-page .profile-destination small {
  display: block;
  margin-top: 3px;
  color: var(--muted);
  font-size: 15px;
  line-height: 1.4;
}

.about-page .profile-destination:hover {
  color: var(--teal);
  background: #f5f9f8;
}

.about-page .profile-guides {
  display: grid;
  grid-template-columns: 142px minmax(0, 1fr);
  gap: 12px 20px;
  align-items: baseline;
  padding: 18px 4px 0;
  font-size: 15px;
  line-height: 1.55;
}

.about-page .profile-guides-label {
  color: var(--ink);
  font-weight: 700;
  text-decoration: none;
}

.about-page .profile-guides ul {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.about-page .profile-guides li {
  margin: 0;
  padding: 0;
}

.about-page .profile-guides li a {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  color: var(--teal);
  text-decoration: none;
}

.about-page .profile-guides .fas {
  flex: 0 0 auto;
  font-size: 10px;
}

.about-page .profile-guides a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.about-page .profile-links a:focus-visible {
  outline: 2px solid var(--teal);
  outline-offset: 4px;
  border-radius: 2px;
}

.about-page .profile-links :is(a, strong, small, span, li) {
  min-width: 0;
  overflow-wrap: anywhere;
  letter-spacing: 0;
}

@media (max-width: 900px) {
  .about-page .profile-destinations { grid-template-columns: minmax(0, 1fr); }
  .about-page .profile-destination { padding: 16px 4px; }
  .about-page .profile-destination + .profile-destination {
    border-left: 0;
    border-top: 1px solid var(--line);
  }
}

@media (max-width: 620px) {
  .about-page #profile > h1 { font-size: 28px; }
  .about-page .profile-destination { min-height: 72px; }
  .about-page .profile-guides { grid-template-columns: 1fr; gap: 10px; }
  .about-page .profile-guides ul { display: grid; gap: 4px; }
  .about-page .profile-guides li a { padding: 7px 0; }
}

.profile-grid,
.card-grid,
.timeline-grid {
  display: grid;
  gap: .95rem;
}

.profile-grid {
  grid-template-columns: 1.05fr .95fr;
}

.card-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.timeline-grid {
  grid-template-columns: 1fr;
}

.about-card {
  border: 1px solid transparent;
  border-radius: 8px;
  background:
    linear-gradient(var(--paper), var(--paper)) padding-box,
    linear-gradient(135deg, var(--accent), rgba(255,255,255,0) 58%, rgba(182,130,27,.55)) border-box;
  box-shadow: 0 16px 42px rgba(23,32,51,.08);
  padding: 1.1rem 1.15rem;
}

.about-card h3 {
  font-size: 1.08rem;
  line-height: 1.35;
}

.about-card p,
.about-card li {
  color: var(--muted);
  font-size: .95rem;
  line-height: 1.55;
}

.about-card p:last-child,
.about-card ul:last-child {
  margin-bottom: 0;
}

.about-card ul {
  margin: .75rem 0 0;
  padding-left: 1.1rem;
}

.session-chair strong,
.session-chair a {
  white-space: nowrap;
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: .45rem;
  margin-top: .85rem;
}

.tag-row span:has(> sup) {
  display: inline-block;
}

.tag-row span {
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

#scholar-metrics {
  scroll-margin-top: 80px;
}

.scholar-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) repeat(2, minmax(0, .85fr)) repeat(2, minmax(0, 1.1fr));
  gap: 12px;
}

.scholar-metric {
  --metric-accent: #526870;
  min-width: 0;
  min-height: 212px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 18px 16px;
  border: 1px solid #dce3e1;
  border-top: 2px solid #a8b8bb;
  border-radius: 6px;
  background: #fff;
  box-shadow: 0 3px 10px rgba(35, 52, 45, .035);
  color: #292f33;
}

.scholar-metric--citations {
  --metric-accent: #176b63;
  border-color: #cadcd5;
  border-top-color: var(--metric-accent);
  background: #eff6f2;
}

.scholar-metric--highly-cited {
  --metric-accent: #8d692d;
  border-color: #e4dcc9;
  border-top-color: #b3945c;
  background: #fcfaf4;
}

.scholar-metric--hot {
  --metric-accent: #a34e38;
  border-color: #e7d6d0;
  border-top-color: #ba7c68;
  background: #fcf7f5;
}

.scholar-metric-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 54px;
}

.scholar-metric-top .fas {
  flex: 0 0 20px;
  color: var(--metric-accent);
  font-family: "Font Awesome 5 Free";
  font-size: 18px;
  font-weight: 900;
  text-align: center;
}

.scholar-metric strong {
  display: block;
  min-width: 0;
  color: #292f33;
  font-size: 42px;
  font-weight: 400;
  font-variant-numeric: lining-nums tabular-nums;
  line-height: 1.1;
  letter-spacing: 0;
  overflow-wrap: anywhere;
}

.scholar-metric--citations strong {
  color: var(--metric-accent);
  font-size: 46px;
}

.scholar-metric-label {
  display: block;
  color: #39464b;
  font-size: 15px;
  font-weight: 400;
  line-height: 1.45;
}

.scholar-metric small {
  display: block;
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid rgba(63, 82, 73, .12);
  color: #66726f;
  font-size: 13px;
  line-height: 1.5;
}

.about-page #gs-updated {
  margin: 8px 0 24px;
  color: #66726f;
  font-size: 13px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.scholar-meta {
  margin: .8rem 0 0;
  color: var(--muted);
  font-size: .86rem;
  line-height: 1.45;
}

.award-list,
.funding-list,
.service-list {
  display: grid;
  gap: .75rem;
}

.award-list {
  gap: 1rem;
}

.compact-item {
  position: relative;
  padding: .85rem .9rem .85rem 1.05rem;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 12px 30px rgba(23,32,51,.05);
}

.compact-item::before {
  content: "";
  position: absolute;
  left: 0;
  top: .85rem;
  bottom: .85rem;
  width: 4px;
  border-radius: 4px;
  background: var(--accent);
}

.compact-item strong {
  color: var(--ink);
}

.compact-item p {
  margin: .25rem 0 0;
  color: var(--muted);
  font-size: .93rem;
  line-height: 1.48;
}

#honors,
#top-2-scientists-2026 {
  scroll-margin-top: 80px;
}

.honor-featured {
  padding: 20px 22px;
  box-shadow: none;
}

.honor-featured,
.honor-highlight {
  border-color: #dac9a3;
  background: #fcfaf4;
}

.honor-secondary {
  background: #e7f0e8;
}

.honor-title {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.honor-title > .fas {
  flex: 0 0 22px;
  margin-top: 2px;
  color: #8d692d;
  font-size: 22px;
}

.honor-title strong {
  min-width: 0;
  font-size: 18px;
  line-height: 1.4;
}

.honor-featured p {
  margin-top: 10px;
}

.honor-links a {
  color: #176b63;
  text-underline-offset: 3px;
}

.honor-links .fas {
  margin-left: 5px;
  font-size: 11px;
}

.honor-links a:focus-visible {
  outline: 2px solid #176b63;
  outline-offset: 4px;
}

.honor-featured {
  container-type: inline-size;
}

.honor-featured .honor-title strong {
  text-wrap: balance;
}

.honor-featured .honor-links {
  line-height: 1.4;
}

.honor-featured .honor-links a {
  display: inline-block;
  line-height: 1.55;
}

.honor-image {
  display: block;
  line-height: 0;
  border-radius: 2px;
  cursor: zoom-in;
}

.honor-image img {
  display: block;
  width: 100%;
  height: auto;
  margin: 0;
  border: 0;
  box-shadow: 0 0 0 1px rgba(28,44,57,.10), 0 3px 9px rgba(23,32,51,.085);
}

.honor-image:hover img {
  box-shadow: 0 0 0 1px var(--teal), 0 4px 12px rgba(23,32,51,.12);
}

.honor-image:focus-visible {
  outline: 2px solid var(--teal);
  outline-offset: 4px;
}

#top-2-scientists-2026 {
  display: grid;
  grid-template-columns: min(13%, 67px) minmax(0, 1fr);
  align-items: center;
  gap: 20px;
}

.recognition-header {
  display: flex;
  align-items: center;
  gap: 6px 24px;
}

.recognition-header .honor-links {
  flex: none;
}

.honor-featured:lang(zh) .honor-title strong {
  word-break: keep-all;
  overflow-wrap: anywhere;
}

.rankings {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin-top: 16px;
}

.ranking {
  display: grid;
  grid-template-columns: minmax(64px, 15.5%) minmax(0, 1fr);
  align-items: center;
  gap: 19px;
}

.ranking:first-child {
  padding-right: 24px;
}

.ranking + .ranking {
  padding-left: 24px;
  border-left: 1px solid var(--line);
}

.ranking-copy {
  min-width: 0;
  line-height: 1.4;
}

#honors .ranking-field {
  margin: 0;
  padding: 0;
  color: var(--ink);
  font: 700 18px/1.28 "Times New Roman", "Noto Serif SC", "Songti SC", serif;
  letter-spacing: 0;
  text-wrap: balance;
  overflow-wrap: anywhere;
}

.ranking-value {
  margin-top: 3px;
  color: #8c5b15;
  font: 700 22px/1.25 "Times New Roman", "Noto Serif SC", "Songti SC", serif;
}

html:not([data-site-lang="zh"]) .ranking-value [lang="zh-Hans"],
html[data-site-lang="zh"] .ranking-value [lang="en"] {
  display: none;
}

@container (min-width: 736px) and (max-width: 900px) {
  .ranking { grid-template-columns: minmax(48px, 13%) minmax(0, 1fr); gap: 12px; }
  .ranking:first-child { padding-right: 14px; }
  .ranking + .ranking { padding-left: 14px; }
  #honors .ranking-field { font-size: 17px; }
}

@container (max-width: 735px) {
  .rankings { grid-template-columns: minmax(0, 1fr); }
  .ranking { grid-template-columns: min(15.5%, 77px) minmax(0, 1fr); gap: 20px; }
  .ranking:first-child { padding: 0 0 16px; }
  .ranking + .ranking { padding: 16px 0 0; border-left: 0; border-top: 1px solid var(--line); }
}

@container (max-width: 600px) {
  .recognition-header { flex-wrap: wrap; }
  .recognition-header .honor-links { padding-left: 28px; }
}

@container (max-width: 480px) {
  .rankings { margin-top: 14px; }
  .ranking { gap: 14px; grid-template-columns: min(16%, 58px) minmax(0, 1fr); }
  #honors .ranking-field { font-size: 17px; }
  .ranking-value { font-size: 19px; }
}

@container (max-width: 262px) {
  .ranking { grid-template-columns: 1fr; gap: 10px; }
  .ranking .honor-image { width: min(45%, 84px); margin: auto; }
  .ranking-copy { text-align: center; }
}

@media (max-width: 1100px) {
  .scholar-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .scholar-metric--citations {
    grid-column: 1 / -1;
    min-height: 174px;
  }
}

@media (max-width: 900px) {
  .profile-grid,
  .card-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 1023px) {
  .sidebar .profile_box {
    flex-wrap: wrap;
  }

  .about-sidebar-nav {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    flex-basis: 100%;
    width: 100%;
    margin-top: 1rem;
  }

  .about-sidebar-nav__title {
    grid-column: 1 / -1;
  }
}

@media (max-width: 620px) {
  .profile-grid,
  .card-grid {
    grid-template-columns: 1fr;
  }

  .about-sidebar-nav {
    flex-basis: 100%;
    width: 100%;
    margin-top: 1rem;
  }
}

/* Keep the compact profile and shortcuts on the phone homepage only. */
.home-actions { display: contents; }

@media (min-width: 621px), print {
  .sidebar .home-mobile,
  #profile .home-mobile { display: none; }
}

@media screen and (max-width: 620px) {
  .home-wide,
  #profile .home-wide,
  #profile > .section-lead,
  .about-sidebar-nav__title,
  .home-menu-toggle:not([hidden])[aria-expanded="false"] + .about-sidebar-nav {
    display: none;
  }

  body .sidebar .profile_box {
    display: grid;
    grid-template-columns: 70px minmax(0, 1fr);
    gap: 0 10px;
    align-items: center;
    padding: 19px 17px 4px;
  }

  body .sidebar .author__avatar { grid-row: 1 / 3; width: 70px; }
  body .sidebar .author__avatar img { min-width: 0; max-width: 70px; padding: 0; }
  .sidebar .author__content { display: contents; }
  .sidebar .author__bio:empty { display: none; }
  body .sidebar .author__name {
    grid-column: 2;
    align-self: end;
    margin: 0 0 6px;
    font-size: clamp(18px, 6.15vw, 24px);
    line-height: 1.1;
  }

  .mobile-identity {
    grid-column: 2;
    align-self: start;
    color: #50635e;
    font: 14px/1.45 var(--rf-sans);
  }

  .home-actions {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: minmax(0, 1.78fr) minmax(0, 1fr);
    gap: 10px;
    margin-top: 15px;
  }

  body .sidebar .home-actions a {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    min-height: 44px;
    margin: 0;
    padding: 6px 3px;
    font-size: 15px;
  }

  .home-mail {
    color: var(--rf-accent);
    background: #f5faf8;
    border: 1px solid #b8d7ce;
    border-radius: 9px;
    font-weight: 700;
    text-decoration: none;
  }

  .sidebar .author__urls-wrapper { grid-column: 1 / -1; display: block; margin: 8px 0; }
  .sidebar .author__urls_sm {
    display: flex;
    justify-content: space-around;
    padding: 0 8px;
    font-size: 22px;
    line-height: 1.15;
  }
  .author__urls_sm a { display: grid; place-items: center; min-width: 40px; min-height: 40px; }
  .author__urls_sm a:has(.fa-link, .fa-envelope) { display: none; }

  .home-menu-toggle:not([hidden]) {
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 42px;
    padding: 4px 6px 0;
    border: 0;
    border-top: 1px solid var(--rf-line);
    background: transparent;
    color: #566961;
    font: 600 14px/1.55 var(--rf-sans);
    cursor: pointer;
  }
  .home-menu-toggle i { font-size: 12px; }
  .home-menu-toggle[aria-expanded="true"] i { transform: rotate(180deg); }
  body .about-sidebar-nav { grid-column: 1 / -1; margin: 0; padding-top: 8px; border: 0; }

  /* Retain a single, accessible page title without repeating the name on screen. */
  body .about-page #profile > h1 {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: 0;
    overflow: hidden;
    clip-path: inset(50%);
  }
  body .about-page #profile { padding: 20px 19px; }
  body .about-page #profile > h2 { margin-bottom: 12px; }
  body .about-page #profile .mobile-intro {
    margin: 0 0 18px;
    font: 17px/1.5 "Times New Roman", Times, serif;
    text-wrap: pretty;
  }
  body .about-page #profile .profile-destinations { gap: 9px; }
  body .about-page #profile .profile-destination { padding: 10px 12px; min-height: 61px; }
  body .about-page #profile .profile-destination strong { font-size: 16px; }
  body .about-page #profile .profile-destination small { font-size: 13px; }
  .mobile-recognition {
    display: flex;
    align-items: center;
    gap: 9px;
    margin-top: 13px;
    color: var(--rf-gold);
    font: 16px/1.35 "Times New Roman", Times, serif;
  }
  .mobile-recognition a { color: #744b18; text-underline-offset: 3px; }

  @media (max-width: 359px) {
    body .sidebar .profile_box { grid-template-columns: 56px minmax(0, 1fr); padding-inline: 12px; }
    body .sidebar .author__avatar { width: 56px; }
    .mobile-identity { font-size: 13px; }
    .home-actions { grid-template-columns: minmax(0, 1fr) 74px; gap: 8px; }
    body .sidebar .home-actions a:is(.author__cv, .home-mail) { gap: 5px; font-size: 14px; }
  }
}

@media (prefers-reduced-motion: reduce) {
  .about-sidebar-nav a {
    animation: none;
    transition: none;
  }
}
</style>

<div class="about-page">
  <section class="about-section" id="profile">
    <h1>Chengliang Wang</h1>
    <h2 class="home-mobile" data-zh="研究方向">Research focus</h2>
    <p class="home-mobile mobile-intro" data-zh="我设计用于编程教育的人工智能工具，研究学习者如何利用反馈、保持学习动机并发展高阶思维能力。">I design AI tools for programming education and study how learners use feedback, sustain motivation and develop higher-order thinking skills.</p>
    <p class="section-lead">
      Recognized among the <strong>World's Top 2% Scientists</strong>, Chengliang Wang is a recipient of the
      <strong><a href="https://ed.ecnu.edu.cn/82/3f/c45917a688703/page.htm" target="_blank" rel="noopener noreferrer">East China Normal University President's Scholarship</a></strong>
      (the Faculty of Education's only master's recipient to date and ECNU's only master's recipient in 2024)
      and a PhD researcher at the Institute for
      Positive Psychology and Education, Australian Catholic University. His research starts with
      developing intelligent learning environments and designing generative AI (GenAI) tools,
      with three core focuses: learner experience, learner behavior modeling, and cognitive development.
      He examines how these environments and tools can foster higher-order thinking and strengthen students’ motivation to learn.
      He explores how emerging intelligent technologies can enhance teaching, learning,
      educational management, and assessment.
    </p>
    <nav class="profile-links" aria-label="Research links">
      {% assign featured_count = site.data.research_highlights | where_exp: "paper", "paper.featured != false" | size %}
      {% assign publication_count = site.data.publication_index | size %}
      <div class="profile-destinations">
        <a class="profile-destination" href="{{ '/research-highlights/' | relative_url }}">
          <i class="fas fa-file-alt" aria-hidden="true"></i>
          <span><strong>Research highlights</strong><small class="home-wide">Paper summaries</small><small class="home-mobile" data-zh="{{ featured_count }} 篇代表性论文">{{ featured_count }} selected studies</small></span>
          <i class="fas fa-arrow-right" aria-hidden="true"></i>
        </a>
        <a class="profile-destination" href="{{ '/publication-index/' | relative_url }}">
          <i class="fas fa-list-ul" aria-hidden="true"></i>
          <span class="home-wide"><strong>Publications by year</strong><small>Complete publication index</small></span>
          <span class="home-mobile"><strong data-zh="全部论文">All publications</strong><small data-zh="按标题、作者或 DOI 检索 {{ publication_count }} 条记录">Search {{ publication_count }} records by title, author or DOI</small></span>
          <i class="fas fa-arrow-right" aria-hidden="true"></i>
        </a>
        <a class="profile-destination" href="{{ '/software-copyrights-patents/' | relative_url }}">
          <i class="fas fa-certificate" aria-hidden="true"></i>
          <span><strong>Patents &amp; software copyrights</strong><small>Registrations &amp; certificates</small></span>
          <i class="fas fa-arrow-right" aria-hidden="true"></i>
        </a>
      </div>
      <div class="home-mobile mobile-recognition">
        <i class="fas fa-award" aria-hidden="true"></i>
        <a href="#honors" data-ss-opts='{"offset": -80}' data-zh="全球前 2% 顶尖科学家 · 2026">World’s Top 2% Scientists · 2026</a>
      </div>
      <div class="profile-guides">
        <a class="profile-guides-label" href="{{ '/research-highlights/#research-guides' | relative_url }}">Research guides</a>
        <ul>
          {% for guide in site.data.research_guides %}
          <li><a href="{{ guide.url | relative_url }}"><span>{{ guide.short_title | escape }}</span><i class="fas fa-arrow-right" aria-hidden="true"></i></a></li>
          {% endfor %}
        </ul>
      </div>
    </nav>
    <div class="profile-grid">
      <article class="about-card" style="--accent: var(--teal);">
        <h3>Academic Background</h3>
        <p>
          Chengliang Wang is pursuing a PhD under the supervision of
          <a href="https://scholar.google.com/citations?user=w911YWwAAAAJ&amp;hl=en" target="_blank" rel="noopener">Prof. Herb Marsh</a>
          and <a href="https://scholar.google.com/citations?user=rixoumgAAAAJ&amp;hl=en" target="_blank" rel="noopener">Prof. Jiesi Guo</a>.
          He earned a Master's degree in Educational Technology from East China Normal University and graduated early under the supervision of
          <a href="https://scholar.google.com/citations?user=231rZmwAAAAJ&amp;hl=en&amp;oi=ao" target="_blank" rel="noopener">Prof. Gu Xiaoqing</a>.
        </p>
        <p>
          As a master's student, he received the 2024 ECNU President's Scholarship, the highest academic honor at the university,
          becoming the first master's student in the history of the Faculty of Education to receive this distinction.
        </p>
        <p>
          He was included in the <a href="#top-2-scientists-2026" data-ss-opts='{"offset": -80}'>2026 Stanford/Elsevier World's Top 2% Scientists list</a>
          for single-year citation impact in 2025.
        </p>
      </article>

      <article class="about-card" style="--accent: var(--plum);">
        <h3>Research Focus</h3>
        <p>
          His research interests include technology-supported programming instruction, digital learning environment construction,
          AI literacy education, educational technology philosophy, AI in education, and learner behavior modeling.
        </p>
        <div class="tag-row">
          <span>AI in Education</span><span>Programming Education</span><span>Learning Environments</span>
          <span>Learner Modeling</span><span>Educational Technology</span>
        </div>
      </article>
    </div>
  </section>

  <section class="about-section" id="scholar-metrics">
    <h2>Scholar Metrics</h2>
    <p id="gs-updated">Google Scholar metrics snapshot: {{ site.data.scholar_snapshot.updated }} ({{ site.data.scholar_snapshot.source }}).</p>
    <div class="scholar-grid" aria-label="Google Scholar and ESI metrics">
      <article class="scholar-metric scholar-metric--citations">
        <div class="scholar-metric-top">
          <strong id="gs-citations">{{ site.data.scholar_snapshot.citedby }}</strong>
          <i class="fas fa-quote-right" aria-hidden="true"></i>
        </div>
        <span class="scholar-metric-label">Total citations</span>
        <small>Since 2021: <span id="gs-citations-5y">{{ site.data.scholar_snapshot.citedby5y }}</span></small>
      </article>
      <article class="scholar-metric">
        <div class="scholar-metric-top">
          <strong id="gs-hindex">{{ site.data.scholar_snapshot.hindex }}</strong>
          <i class="fas fa-chart-line" aria-hidden="true"></i>
        </div>
        <span class="scholar-metric-label">h-index</span>
        <small>Since 2021: <span id="gs-hindex-5y">{{ site.data.scholar_snapshot.hindex5y }}</span></small>
      </article>
      <article class="scholar-metric">
        <div class="scholar-metric-top">
          <strong id="gs-i10index">{{ site.data.scholar_snapshot.i10index }}</strong>
          <i class="fas fa-layer-group" aria-hidden="true"></i>
        </div>
        <span class="scholar-metric-label">i10-index</span>
        <small>Since 2021: <span id="gs-i10index-5y">{{ site.data.scholar_snapshot.i10index5y }}</span></small>
      </article>
      <article class="scholar-metric scholar-metric--highly-cited">
        <div class="scholar-metric-top">
          <strong>18</strong>
          <i class="fas fa-trophy" aria-hidden="true"></i>
        </div>
        <span class="scholar-metric-label">ESI 1% highly cited papers</span>
        <small>Profile metric</small>
      </article>
      <article class="scholar-metric scholar-metric--hot">
        <div class="scholar-metric-top">
          <strong>5</strong>
          <i class="fas fa-fire" aria-hidden="true"></i>
        </div>
        <span class="scholar-metric-label">ESI 0.1% hot papers</span>
        <small>Profile metric</small>
      </article>
    </div>
  </section>

  <section class="about-section" id="honors">
    <h2>Honors, Awards, and Scholarships</h2>
    <div class="award-list" style="--accent: var(--gold);">
      <div class="compact-item honor-featured" id="top-2-scientists-2026">
        <a class="honor-image image-popup" href="{{ '/images/honors/top-2-scientists-2026-chengliang-wang.png' | relative_url }}?v=38039321" aria-labelledby="top2-title" aria-haspopup="dialog">
          <img src="{{ '/images/honors/top-2-scientists-2026-chengliang-wang.png' | relative_url }}?v=38039321" width="2880" height="2574" loading="lazy" decoding="async" alt="Chengliang Wang — 2026 single-year recognition record">
        </a>
        <div class="recognition-header">
          <div class="honor-title"><i class="fas fa-award" aria-hidden="true"></i><strong><span id="top2-title">2026 | World's Top 2% Scientists (2025 Single-Year Impact)</span></strong></div>
          <div class="honor-links"><a href="https://elsevier.digitalcommonsdata.com/datasets/btchxktzyw/9" target="_blank" rel="noopener">Official dataset<i class="fas fa-external-link-alt" aria-hidden="true"></i></a></div>
        </div>
      </div>
      <div class="compact-item honor-featured" id="scholarlyindex-2026">
        <div class="honor-title"><i class="fas fa-award" aria-hidden="true"></i><strong><span data-zh="2026 | ScholarlyIndex 全球学者排名">2026 | ScholarlyIndex Global Rankings</span></strong></div>
        <div class="rankings">
          <div class="ranking">
            <a class="honor-image image-popup" href="{{ '/images/honors/scholarlyindex-education-2026-chengliang-wang.png' | relative_url }}" aria-labelledby="si-education-title" aria-haspopup="dialog">
              <img src="{{ '/images/honors/scholarlyindex-education-2026-chengliang-wang.png' | relative_url }}" width="1060" height="750" loading="lazy" decoding="async" alt="Chengliang Wang — ScholarlyIndex, Education">
            </a>
            <div class="ranking-copy">
              <h3 class="ranking-field" id="si-education-title" data-zh="教育学">Education</h3>
              <div class="ranking-value" data-zh="全球前 1% 学者">Top 1% worldwide</div>
            </div>
          </div>
          <div class="ranking">
            <a class="honor-image image-popup" href="{{ '/images/honors/scholarlyindex-ai-in-education-2026-chengliang-wang.png' | relative_url }}" aria-labelledby="si-ai-education-title" aria-haspopup="dialog">
              <img src="{{ '/images/honors/scholarlyindex-ai-in-education-2026-chengliang-wang.png' | relative_url }}" width="1060" height="750" loading="lazy" decoding="async" alt="Chengliang Wang — ScholarlyIndex, Artificial Intelligence in Education">
            </a>
            <div class="ranking-copy">
              <h3 class="ranking-field" id="si-ai-education-title" data-zh="教育人工智能">Artificial Intelligence in Education</h3>
              <div class="ranking-value"><span lang="en">72<sup>nd</sup> worldwide</span><span lang="zh-Hans">全球第 72 名</span></div>
            </div>
          </div>
        </div>
      </div>
      <div class="compact-item"><strong>2026-2028 | ACU Vice Chancellor's PhD Excellence Scholarship</strong><p>Research Training Program (RTP) Scholarships, totaling approximately 1,033,000 RMB over 3 years.</p></div>
      <div class="compact-item honor-highlight" id="etrd-reviewer-excellence-2025">
        <div class="honor-title"><i class="fas fa-award" aria-hidden="true"></i><strong>2025 | <em>ETR&amp;D</em> (SSCI Q1) Editors Reviewer Excellence Award</strong></div>
        <p><em>Educational Technology Research and Development</em></p>
        <p class="honor-links"><a href="{{ '/images/honors/etrd-2025-reviewer-excellence-chengliang-wang.png' | relative_url }}" target="_blank" rel="noopener" data-no-lightbox>View certificate<i class="fas fa-external-link-alt" aria-hidden="true"></i></a></p>
      </div>
      <div class="compact-item honor-secondary"><strong>2024-2025 | China National Scholarship for Postgraduate Students</strong><p>Second award, achieving the two-award maximum during master's study; the department's first two-time recipient.</p><p>20,000 RMB.</p></div>
      <div class="compact-item honor-highlight"><div class="honor-title"><i class="fas fa-award" aria-hidden="true"></i><strong>2024 | East China Normal University President's Scholarship</strong></div><p>ECNU's only master's recipient in 2024; the Faculty of Education's first-ever master's recipient.</p><p>The highest academic honor at ECNU, 20,000 RMB.</p></div>
      <div class="compact-item honor-secondary"><strong>2023-2024 | China National Scholarship for Postgraduate Students</strong><p>First award; the Department of Education Information Technology’s first National Scholarship recipient in the first year of master’s study.</p><p>20,000 RMB.</p></div>
      <div class="compact-item honor-highlight"><div class="honor-title"><i class="fas fa-award" aria-hidden="true"></i><strong>2023 | Outstanding Graduate of Zhejiang Province</strong></div><p>Awarded only to the top 4% of graduates.</p></div>
      <div class="compact-item"><strong>2023 | Outstanding Graduation Thesis Award</strong><p>Zhejiang University of Technology.</p></div>
      <div class="compact-item"><strong>2022 | Best Presentation of Session 5</strong><p>The 7<sup>th</sup> International Conference on Cloud Computing and Big Data Analytics.</p></div>
      <div class="compact-item"><strong>2021 | First Prize in the 7<sup>th</sup> Jianxing Undergraduate Forum</strong><p>The only First Prize awarded in the Humanities and Social Sciences track, 1,500 RMB.</p></div>
      <div class="compact-item"><strong>2020-2021 and 2019-2020 | Zhejiang Provincial Government Scholarship</strong><p>6,000 RMB each year.</p></div>
    </div>
  </section>

  <section class="about-section" id="funding">
    <h2>Funding</h2>
    <p class="section-lead">Research projects supported by university, provincial, and national undergraduate innovation programs.</p>
    <div class="funding-list" style="--accent: var(--teal);">
      <div class="compact-item"><strong>2023-2024 | ECNU Faculty/Division Project</strong><p><em>Macro Trends, Normative Logic, and Practical Models of AIGC-Driven Educational Transformation</em> (1,000 RMB).</p><p>Final project evaluation: Excellent (top 10%).</p></div>
      <div class="compact-item"><strong>2022-2023 | National Undergraduate Innovation and Entrepreneurship Training Program</strong><p><em>Constructing Learner Digital Profiles from a Personalized Adaptive Learning Perspective</em>, also funded by Zhejiang Province Xinmiao Talent Program (20,000 RMB).</p></div>
      <div class="compact-item"><strong>2022-2023 | National Undergraduate Innovation and Entrepreneurship Training Program</strong><p><em>An Emotion-Computing-Based System for Analyzing and Intervening in College Students' Classroom Learning States</em> (10,000 RMB).</p></div>
      <div class="compact-item"><strong>2022-2023 | Provincial Undergraduate Innovation and Entrepreneurship Training Program</strong><p><em>Analyzing the Impact of Video Attributes on Learners' Performance and Learning Experience</em> (5,000 RMB).</p></div>
      <div class="compact-item"><strong>2021-2022 | University-Level Xin'an Yangfan Program Project</strong><p><em>A Study on Hangzhou Asian Games Volunteers' Participation Motivation and Willingness</em> (3,000 RMB).</p></div>
      <div class="compact-item"><strong>2020-2021 | National Undergraduate Innovation and Entrepreneurship Training Program</strong><p><em>College Students' Perceived Privacy Risks and Self-Disclosure Behaviors in Mobile Social Networking Apps</em> (10,000 RMB).</p></div>
    </div>
  </section>

  <section class="about-section" id="education">
    <h2>Education</h2>
    <p class="section-lead">A learning pathway from educational technology foundations to project-led doctoral research.</p>
    <div class="timeline-grid" style="--accent: var(--indigo);">
      <article class="about-card" style="--accent: var(--indigo);">
        <h3>2026-present | Australian Catholic University, Institute for Positive Psychology and Education</h3>
        <p>
          Sydney, Australia. A project-led doctoral program focused entirely on independent research rather than
          traditional taught modules, with research training centered on educational psychology, positive education,
          learning analytics, and large-scale project-based doctoral inquiry.
        </p>
      </article>
      <article class="about-card" style="--accent: var(--indigo);">
        <h3>2023-2025 | East China Normal University, Faculty of Education</h3>
        <p>
          Shanghai, China. Master's degree in Educational Technology. Graduated early with outstanding academic
          performance under the supervision of
          <a href="https://scholar.google.com/citations?user=231rZmwAAAAJ&amp;hl=en&amp;oi=ao" target="_blank" rel="noopener">Prof. Gu Xiaoqing</a>.
        </p>
        <ul>
          <li>Theory and Practice of Educational Technology (92).</li>
          <li>Research Methods (90).</li>
        </ul>
        <div class="tag-row"><span>Early graduation</span><span>Educational Technology</span><span>ECNU Faculty of Education</span></div>
      </article>
      <article class="about-card" style="--accent: var(--indigo);">
        <h3>2019-2023 | Zhejiang University of Technology, College of Education</h3>
        <p>
          Hangzhou, Zhejiang Province, China. Undergraduate study in the College of Education, with strong coursework
          performance across artificial intelligence, learning systems, educational data, web development, big data,
          and teacher education.
        </p>
        <ul>
          <li>Linear Algebra (98, highest score in the major).</li>
          <li>Fundamentals of Artificial Intelligence (100, highest score in the major).</li>
          <li>Web Front-End Development Technology (95, highest score in the major) and Educational Web Application Development (95, highest score in the major).</li>
          <li>Intelligent Learning Systems Designing and Developing (95, highest score in the major).</li>
          <li>Theory of Computer Networks (95) and The Forefront of Educational Information Technology (95, highest score in the major).</li>
          <li>Introduction of Big Data (95), Experiment of Big Data in Education (97), and Educational Data Statistics and Evaluation (97, highest score in the major).</li>
          <li>Oral Presentation Skill of Teacher (99, highest score in the major), Class Work Skill Training (97), Teachers Skills Training (95), Pedagogy of ICT in Primary and Secondary School (95), and Educational Management (94, highest score in the major).</li>
        </ul>
        <div class="tag-row"><span>Overall Performance: 1<sup>st</sup> in College</span><span>GPA: 2<sup>nd</sup> in Major</span></div>
      </article>
    </div>
  </section>

  <section class="about-section" id="service">
    <h2>Editorial Membership and Academic Service</h2>
    <p class="section-lead">Academic service across editorial roles, program committees, and journal reviewing.</p>
    <div class="card-grid">
      <article class="about-card" style="--accent: var(--coral);">
        <h3>Editorial Roles</h3>
        <ul>
          <li><strong>Consulting Editor</strong>, <a href="https://link.springer.com/journal/11423" target="_blank" rel="noopener"><em>Educational Technology Research and Development</em></a> (SSCI Q1), December 2026-present.</li>
          <li><strong>Handling Editor</strong>, <em>SAGE Open</em> (SSCI Q1), May 2024-present.</li>
          <li><strong>Editorial Advisory Board Member</strong>, <em>PLOS One</em> (SCI Q1), April 2024-present.</li>
        </ul>
      </article>
      <article class="about-card" style="--accent: var(--coral);">
        <h3>Program Committee</h3>
        <ul>
          <li>The 27<sup>th</sup> International Conference on Artificial Intelligence in Education (AIED 2026), Seoul, South Korea.</li>
          <li>The 34<sup>th</sup> International Conference on Computers in Education (ICCE 2026), New Zealand.</li>
        </ul>
      </article>
      <article class="about-card" style="--accent: var(--coral);">
        <h3>Selected Reviewing</h3>
        <p>
          Reviewer for <em>Educational Psychology Review</em>, <em>Computers &amp; Education</em>, <em>Technology in Society</em>,
          <em>Journal of Innovation and Knowledge</em>, <em>International Multilingual Research Journal</em>,
          <em>Journal of Educational Computing Research</em>, <em>Journal of Computer Assisted Learning</em>,
          <em>Research Papers in Education</em>, <em>International Journal of Human-Computer Interaction</em>,
          <em>European Journal of Education</em>, <em>Interactive Learning Environments</em>,
          <em>Education and Information Technologies</em>, <em>Asia Pacific Education Review</em>,
          <em>Educational Technology Research and Development</em>, <em>International Journal of Educational Research</em>,
          and <em>Technology, Pedagogy and Education</em>.
        </p>
      </article>
      <article class="about-card" style="--accent: var(--coral);">
        <h3>Session Chairing and Invited Talks</h3>
        <p class="session-chair">At the 34<sup>th</sup> International Conference on Computers in Education (ICCE 2026), Chengliang Wang served as <strong>Session Chair</strong> for <a href="https://icce2026.csse.canterbury.ac.nz/wp-content/uploads/2026/12/ICCE2026-Full-Program-v2026-12-01.pdf#page=16" target="_blank" rel="noopener noreferrer">ALT-A and ALT-B</a>, two sessions of the C3 subconference.</p>
      </article>
    </div>
  </section>

  <section class="about-section" id="internships">
    <h2>Internships, Visits, and Exchanges</h2>
    <div class="service-list" style="--accent: var(--green);">
      <div class="compact-item"><strong>2025.7 | Educational Technology Pedagogy Workshop Summer School</strong><p>Peking University.</p></div>
      <div class="compact-item"><strong>2022.8-2022.11 | High School Information Technology Teacher Intern</strong><p>Jishan High School in Shaoxing.</p></div>
    </div>
  </section>
</div>
