<h1 align="center">
  <a href="https://geekist.co/"><img src="https://raw.githubusercontent.com/theGeekist/.github/main/profile/assets/masthead.png" alt="Geekist" width="100%" /></a>
</h1>

<p align="center"><strong>The freedom to geek out on anything.</strong></p>
<p align="center">
  Independent software, engineering research and experiments.<br/>
  Built around curiosity, tested in practice, shared when useful.
</p>
<p align="center">
  <a href="https://geekist.co/"><img src="https://img.shields.io/badge/Website-geekist.co-FFDE59?style=for-the-badge&amp;labelColor=161616" alt="Website — geekist.co" /></a>
  <a href="https://github.com/pipewrk"><img src="https://img.shields.io/badge/Founder-pipewrk-FFDE59?style=for-the-badge&amp;labelColor=161616&amp;logo=github&amp;logoColor=FFDE59" alt="Founder — pipewrk" /></a>
  <a href="https://geekist.co/subscribe"><img src="https://img.shields.io/badge/Subscribe-newsletter-FFDE59?style=for-the-badge&amp;labelColor=161616" alt="Subscribe to the Geekist newsletter" /></a>
  <a href="https://meetme.geekist.co/"><img src="https://img.shields.io/badge/Meet%20me-Book%20a%20chat-FFDE59?style=for-the-badge&amp;labelColor=161616&amp;logo=caldotcom&amp;logoColor=FFDE59" alt="Book a conversation" /></a>
</p>

## Featured products

<p align="center">
  <a href="https://garmin.geekist.co/"><img src="https://raw.githubusercontent.com/theGeekist/garmin-mcp-distribution/main/assets/banner.png" width="100%" alt="Garmin by geekist.co — Talk to your Garmin data." /></a>
</p>

### [Garmin by geekist.co](https://garmin.geekist.co/)

**Your fitness data, in conversation.**

Explore your Garmin Connect activities with AI. Compare running trends, analyse individual laps and plan workouts with an independent, free hosted MCP service. Client packages are available for six AI environments.

<p>
  <a href="https://garmin.geekist.co/"><img src="https://img.shields.io/badge/Try%20the%20service-087D97?style=for-the-badge" alt="Try Garmin by geekist.co" /></a>
  <a href="https://github.com/theGeekist/garmin-mcp-distribution"><img src="https://img.shields.io/badge/Client%20packages%20%26%20setup-30363D?style=for-the-badge&amp;logo=github&amp;logoColor=white" alt="Client packages and setup" /></a>
  <a href="https://glama.ai/mcp/connectors/io.github.theGeekist/garmin-mcp"><img src="https://img.shields.io/badge/Glama%20listing-30363D?style=for-the-badge" alt="Glama connector listing" /></a>
</p>

---

<p align="center">
  <a href="https://github.com/theGeekist/skills"><img src="https://raw.githubusercontent.com/theGeekist/skills/main/assets/branding/readme-banner.png" width="100%" alt="Geekist Skills — 40 skills for clearer agent prose. A shared language for AI-assisted work." /></a>
</p>

### [Geekist Skills](https://github.com/theGeekist/skills)

**Give AI agents a shared language for your project.**

40 independently usable skills — 13 Geekist-authored and 27 attributed. Carry domain terms, implementation decisions and product facts across engineering, documentation and customer-facing work.

```sh
npx skills@latest add theGeekist/skills
```

<p>
  <a href="https://github.com/theGeekist/skills#quick-start"><img src="https://img.shields.io/badge/Install%20%26%20explore-9A7200?style=for-the-badge" alt="Install Geekist Skills" /></a>
  <a href="https://github.com/theGeekist/skills/releases"><img src="https://img.shields.io/badge/Releases-30363D?style=for-the-badge&amp;logo=github&amp;logoColor=white" alt="Geekist Skills releases" /></a>
</p>

---

<p align="center">
  <a href="https://github.com/theGeekist/skeletor"><img src="https://raw.githubusercontent.com/theGeekist/skeletor/main/assets/banner.png" width="100%" alt="Skeletor — Project scaffolding, reimagined. Turn working code into reusable project skeletons." /></a>
</p>

### [Skeletor](https://github.com/theGeekist/skeletor)

**Turn working code into reusable project skeletons.**

A fast Rust scaffolding tool. Snapshot existing project structures as YAML, refine the template and apply it to generate files and directories with their contents.

<p>
  <a href="https://github.com/theGeekist/skeletor#usage"><img src="https://img.shields.io/badge/Get%20started-397A13?style=for-the-badge&amp;logo=github&amp;logoColor=white" alt="Skeletor quickstart" /></a>
  <a href="https://crates.io/crates/skeletor"><img src="https://img.shields.io/badge/Crates.io-30363D?style=for-the-badge&amp;logo=rust&amp;logoColor=white" alt="Skeletor on Crates.io" /></a>
</p>

## Engineering & research

### [Geekist Stars](https://github.com/theGeekist/stars)

**Your stars are just the beginning.**

Turn software discovery into a searchable, local-first knowledge base. Collect GitHub Stars and Lists, enrich repositories, explore resources mentioned in collections and retain the source context behind discoveries.

<p>
  <a href="https://github.com/theGeekist/stars"><img src="https://img.shields.io/badge/Explore%20Stars-62429C?style=for-the-badge&amp;logo=github" alt="Explore Geekist Stars" /></a>
  <a href="https://geekist.co/lists/"><img src="https://img.shields.io/badge/See%20it%20in%20use-30363D?style=for-the-badge" alt="Explore Geeky's Lists" /></a>
</p>

### [Pipeline v2](https://github.com/wpkernel/wpkernel/tree/main/packages/pipeline)

**Concurrency without shared mutable state.**

A framework-agnostic TypeScript runtime for immutable dataflow graphs. Nodes receive declared inputs and predecessor outputs; independent work can execute concurrently. Canonical effect ordering and compensation are separated from wall-clock settlement. The runtime is process-local, not a distributed workflow engine.

```mermaid
flowchart LR
    A["Declared inputs"] --> B["Independent node A"]
    A --> C["Independent node B"]
    B --> D["Explicit join"]
    C --> D
    D --> E["Output"]
```

<p>
  <a href="https://github.com/wpkernel/wpkernel/tree/main/packages/pipeline"><img src="https://img.shields.io/badge/Pipeline%20v2-30363D?style=for-the-badge&amp;logo=github" alt="Pipeline v2 source" /></a>
  <a href="https://github.com/wpkernel/wpkernel/blob/main/docs/packages/pipeline/architecture.md"><img src="https://img.shields.io/badge/Architecture-30363D?style=for-the-badge" alt="Pipeline architecture" /></a>
  <a href="https://wpkernel.dev/"><img src="https://img.shields.io/badge/WPKernel-30363D?style=for-the-badge" alt="WPKernel framework" /></a>
</p>

---

## On the bookshelf

<table>
  <tr>
    <td width="220" valign="top"><a href="https://geekist.co/nginx-by-example"><img src="https://img.geekist.co/wp-content/uploads/1746074660-800x613.png" alt="NGINX by Example Vol 1 book cover" width="210" /></a></td>
    <td valign="top">
      <h3><a href="https://geekist.co/nginx-by-example">NGINX by Example · Vol 1</a></h3>
      <p><strong>The book explains. The repo runs.</strong></p>
      <p>A field manual for practical NGINX deployments, with a companion repository of configurations and Bun tests that exercise real HTTP behaviour in Docker. Explore release strategies, API gateways, caching and more.</p>
      <p>
        <a href="https://geekist.co/nginx-by-example"><img src="https://img.shields.io/badge/Explore%20the%20book-397A13?style=for-the-badge" alt="Explore NGINX by Example" /></a>
        <a href="https://github.com/theGeekist/nginx-by-example"><img src="https://img.shields.io/badge/Configs%20%26%20tests-30363D?style=for-the-badge&amp;logo=github" alt="Companion configurations and tests" /></a>
      </p>
    </td>
  </tr>
</table>

## From the Geekery

**Ideas become more interesting when they have to work.**

Recent technical writing from Geekist — experiments, engineering decisions and the stories behind the tools.

<!-- ARTICLES:START -->

<table>
  <tr>
    <td width="190" valign="top"><a href="https://geekist.co/promises-vs-streams-dams-rivers-and-immigration-checkpoints/"><img src="https://geekist.co/feeds/github-profile/5164-78c60fc1d131d47b-640.jpg" alt="" width="180" /></a></td>
    <td valign="top">
      <h3><a href="https://geekist.co/promises-vs-streams-dams-rivers-and-immigration-checkpoints/">Promises vs Streams: Dams, Rivers and Immigration Checkpoints</a></h3>
      <sub>7 Nov 2026</sub>
      <p>How a simple Node.js image-streaming experiment led to a deeper understanding of data flow, backpressure and the cost of unnecessary completion boundaries.</p>
    </td>
  </tr>
  <tr>
    <td width="190" valign="top"><a href="https://geekist.co/garmin-treadmill-running-accuracy-chatgpt-mcp/"><img src="https://geekist.co/feeds/github-profile/5145-78f7ce5d5cd9c9b5-640.jpg" alt="" width="180" /></a></td>
    <td valign="top">
      <h3><a href="https://geekist.co/garmin-treadmill-running-accuracy-chatgpt-mcp/">My Garmin Disagreed With My Treadmill. So I Gave ChatGPT the Keys.</a></h3>
      <sub>5 Nov 2026</sub>
      <p>Garmin treadmill distance wrong? Our free Garmin by geekist.co connects Garmin Connect to AI for workout analysis, running trends, activity corrections and structured workouts.</p>
    </td>
  </tr>
  <tr>
    <td width="190" valign="top"><a href="https://geekist.co/the-hidden-machine-inside-modern-tooling/"><img src="https://geekist.co/feeds/github-profile/4127-91299ffa501dfa81-640.jpg" alt="" width="180" /></a></td>
    <td valign="top">
      <h3><a href="https://geekist.co/the-hidden-machine-inside-modern-tooling/">The Hidden Machine Inside Modern Tooling</a></h3>
      <sub>27 Nov 2025</sub>
      <p>A Geekist Exploration of What Powers the Tools That Power Us Ever wondered how modern tooling just works™? In this post, we’ll explore the engine rooms behind the frameworks we lean on every day, and hopefully you’ll walk away with a clearer sense of the machinery hidden beneath the hood.</p>
    </td>
  </tr>
</table>

<!-- ARTICLES:END -->

[Explore more writing at Geekist.co](https://geekist.co/)

---

## Beyond the repositories

<p align="center">
  <a href="https://geekist.co/about/"><img src="https://img.geekist.co/wp-content/uploads/2026/11/about-video-still.jpg" alt="A desk with books, coffee and a computer in warm lamplight — About Geekist" width="100%" /></a>
</p>

### [A little more Geekist](https://geekist.co/about/)

The code is only one part of the story. Geekist is a home for curiosity across software, writing, music and food — and the unexpected connections between them.

<table>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="https://geekist.co/about/">Geekist.co</a></h3>
      <p>Meet the studio, explore the rabbit holes and see what happens when curiosity refuses to stay inside a discipline.</p>
      <a href="https://geekist.co/about/"><img src="https://img.shields.io/badge/Our%20story-FFDE59?style=for-the-badge" alt="About Geekist" /></a>
    </td>
    <td width="50%" valign="top">
      <h3><a href="https://writewithj.com/">WriteWithJ</a></h3>
      <p>Technical writing, engineering perspectives and professional editorial work. A separate portfolio for the craft of explaining things well.</p>
      <a href="https://writewithj.com/"><img src="https://img.shields.io/badge/Explore%20the%20portfolio-FFDE59?style=for-the-badge" alt="WriteWithJ portfolio" /></a>
    </td>
  </tr>
</table>

---

<h2 align="center">Good ideas usually start with a conversation.</h2>

<p align="center">Building something interesting? Researching a difficult problem?<br/>Or simply want to talk shop?</p>

<p align="center">
  <a href="https://meetme.geekist.co/"><img src="https://img.shields.io/badge/Meet%20me-Book%20a%20chat-FFDE59?style=for-the-badge&amp;labelColor=161616&amp;logo=caldotcom&amp;logoColor=FFDE59" alt="Book a conversation" /></a>
  <a href="https://github.com/pipewrk"><img src="https://img.shields.io/badge/GitHub-pipewrk-30363D?style=for-the-badge&amp;logo=github" alt="Find the founder on GitHub" /></a>
  <a href="https://geekist.co/subscribe"><img src="https://img.shields.io/badge/Subscribe-Newsletter-30363D?style=for-the-badge" alt="Join the Geekery newsletter" /></a>
</p>

<p align="center"><sub>Made with curiosity by <a href="https://github.com/pipewrk">@pipewrk</a> · <a href="https://geekist.co/">Geekist.co</a></sub></p>
