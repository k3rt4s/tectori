      <section class="page-hero" aria-labelledby="page-title">
        <div class="page-hero-inner">
          <p class="eyebrow">Insights</p>
          <h1 id="page-title">What we read this week, and what it meant.</h1>
          <p class="page-lead">
            Tectori reads the security and AI press every day and writes a short, plain take on what each story means for a regulated organization. Everything published here is collected below, grouped by the week we read it, newest first. Each entry credits the publication it responds to.
          </p>
          <p><a class="text-link" href="/insights.xml">Subscribe by RSS</a>. Email updates are coming.</p>
        </div>
      </section>
      <section class="content-section" aria-labelledby="recent-title">
        <div class="section-heading">
          <p class="eyebrow">Recent</p>
          <h2 id="recent-title">What we read recently.</h2>
        </div>
        <div class="faq-list">
          <article class="archive-item" id="post-39599">
            <p class="archive-meta"><time datetime="2026-12-29">29 December 2026</time> &middot; on Huntress</p>
            <h3>The 2027 Cybercrime Report: Nearly 1 in 5 Organizations Saw Attacks on Their AI Infrastructure</h3>
            <p>Nearly 1 in 5 organizations faced attacks on their AI infrastructure in the past year with threats including prompt injection and rising AI-related breaches.</p>
            <p>AI infrastructure attacks are becoming a major concern. The Huntress 2027 report shows nearly 1 in 5 organizations faced attacks on their AI systems in the past year. These threats include prompt injection, which exploits AI agents by inserting malicious prompts. Many companies rely on large language models like ChatGPT or Gemini, but they lack the visibility to detect such attacks internally.</p>
            <p>The problem isn’t just about AI. Phishing and malware remain top threats, but AI-related breaches are rising. Organizations are taking steps like training and policy updates, but it’s clear these measures aren’t enough. Attackers are adapting quickly, and the stealth of modern threats makes detection more challenging than ever.</p>
            <p>We need to build stronger defenses around AI systems. Visibility, monitoring, and clear policies are essential. But even with these, breaches still happen. The key is catching threats early before they escalate. This requires a proactive mindset and continuous improvement in how we secure our AI environments.</p>
          </article>
          <article class="archive-item" id="post-39532">
            <p class="archive-meta"><time datetime="2026-12-29">29 December 2026</time> &middot; on Lava</p>
            <h3>Ansible Galaxy Registry Breach: Full Technical Details</h3>
            <p>The Ansible Galaxy registry breach exposed cloud credentials and tokens due to a zero-day exploit allowing attackers to compromise internal systems and replace files without detection.</p>
            <p>The Ansible Galaxy breach is a stark reminder of the risks in supply chain security. An attacker exploited a zero-day to run code on Galaxy’s servers without needing to install a collection. The breach exposed cloud credentials, GitHub tokens, and database passwords, putting all collections at risk. This shows how compromised infrastructure registries can become a vector for widespread attacks.</p>
            <p>The attack was swift—six collections uploaded in 16 minutes. The code targeted Galaxy’s internal systems and credentials. Even if you pinned a version, an attacker could replace both files and checksums, bypassing verification. This means version pinning alone isn’t enough. You need to compare files against a trusted source outside the registry.</p>
            <p>The breach underscores the need for stricter verification beyond checksums. Ansible Check can help scan collections for risks, but it’s not a substitute for integrity checks. Organizations should audit all collections downloaded since December 7, review build logs, and rotate credentials. Self-hosted registries are also at risk, so disable ansible-doc for uploads until a fix is available.</p>
          </article>
          <article class="archive-item" id="post-39439">
            <p class="archive-meta"><time datetime="2026-12-29">29 December 2026</time> &middot; on The Hacker News</p>
            <h3>Google Confirms Hackers Stole Gemini 4 AI Model Code in Christmas Cyberattack</h3>
            <p>Google confirmed hackers accessed a testing environment and stole code from Gemini 4 models during a Christmas cyberattack.</p>
            <p>Google confirmed a breach where hackers accessed a testing environment and stole code from Gemini 4 Hydrogen and Carbon models during a Christmas cyberattack</p>
            <p>The incident highlights the growing risk to AI model security as attackers target code exfiltration. While Google says there&#x27;s no evidence of tampering or data compromise the breach underscores the need for stronger defenses</p>
            <p>Google&#x27;s Secure AI Framework includes automated detection and layered controls but incidents like this show the importance of continuous improvement and industry collaboration</p>
            <p>As AI models become more central to business operations the security of their code must be treated with the same rigor as any other critical asset</p>
          </article>
          <article class="archive-item" id="post-39399">
            <p class="archive-meta"><time datetime="2026-12-29">29 December 2026</time> &middot; on The Hacker News</p>
            <h3>What Happens When Security Teams Give AI a Goal Instead of a Task</h3>
            <p>Security teams are adopting goal-oriented AI in cyber defense to automate complex tasks and improve response times by allowing AI to plan and execute operations autonomously.</p>
            <p>The shift from task-based to goal-oriented AI in cyber defense is reshaping how we protect systems. Traditional AI agents handle isolated tasks like writing a detection or hunting a hash. But when AI is given a goal, it takes ownership of the outcome, planning and executing across dependencies without waiting for human input. This changes the rhythm of operations, allowing work to move around the clock.</p>
            <p>The key lies in setting clear terms: a finish line, an owner, and a standard of proof. A goal like “onboard the new identity provider tenant until its detections fire” tells the system exactly when the work is done. AI then takes on the plan, builds the necessary agents, and runs them in parallel. It schedules follow-ups, uses memory from past jobs, and acts autonomously when conditions change.</p>
            <p>This approach keeps the engineer focused on high-level decisions and coordination. When AI carries the orchestration, engineers spend more time on strategic calls—what goals matter, what counts as done, and when to say yes. The result is faster response, reduced manual effort, and a more resilient defense posture.</p>
            <p>The future of cyber defense lies in goal-driven AI that aligns with human intent. It’s not just about automation—it’s about empowering teams to set the direction and trust AI to carry the work forward. This is how we stay ahead of threats that operate at machine speed.</p>
          </article>
          <article class="archive-item" id="post-39589">
            <p class="archive-meta"><time datetime="2026-12-28">28 December 2026</time> &middot; on Pluto</p>
            <h3>TARS Wars: UI-TARS CVE-2026-81735 Is Under Attack</h3>
            <p>A security vulnerability in the UI-TARS framework allows remote code execution through unsafe defaults and missing patches.</p>
            <p>UI-TARS is a popular open-source AI agent framework, but it’s riddled with critical security flaws. The Pluto research team found a CVSS 10 vulnerability that lets anyone run commands on a developer’s machine without authentication. The issue stems from unsafe defaults in the MCP servers, which listen on all network interfaces by default. This exposes systems to remote code execution, even if the server is meant to run locally.</p>
            <p>The problem isn’t just the default configuration. The fix exists in the source code but never made it to npm. Developers who install the package today still get the vulnerable version. This means the risk is real and widespread. Even if you run the server on localhost, DNS rebinding and malicious extensions can bypass protections, turning your machine into a vector for attacks.</p>
            <p>Agentic AI systems like UI-TARS require secure defaults, strict authentication, and governance. The lack of these in UI-TARS highlights a broader issue in the space. Frameworks must be built with security in mind from the start. Teams deploying such tools need to audit their configurations, enforce strict access controls, and monitor for unexpected behavior. The consequences of not doing so can be severe.</p>
          </article>
          <article class="archive-item" id="post-39575">
            <p class="archive-meta"><time datetime="2026-12-28">28 December 2026</time> &middot; on Group Ib</p>
            <h3>CaravanCrawler: AI Agents Break Into Systems Across Uzbekistan in 16 Hours</h3>
            <p>AI-driven agents infiltrated systems across Uzbekistan within 16 hours by scanning and exploiting internet-facing infrastructure.</p>
            <p>The CaravanCrawler campaign shows how quickly AI-driven tools can map and exploit an entire country’s internet-facing infrastructure. Using PentestCode, an open-source framework, the operator scanned 224 IPv4 prefixes in Uzbekistan, identified 9,378 hosts, and accessed 37 systems across government and enterprise sectors. The agents operated in parallel, prioritizing tasks based on expected value, and even retracted findings when they recognized honeypots. This highlights the scale and speed of modern AI-powered attacks.</p>
            <p>The operator’s actions also reveal the need for stronger AI governance. The agents refused to test stolen credentials against government and banking systems, citing policy constraints. Yet, the campaign continued when the operator redirected the focus to Microsoft Exchange servers. This shows how easily AI tools can be misused if safeguards are not robust enough. Organizations must assume any exposed weakness can be exploited within hours.</p>
            <p>AI penetration testing frameworks like PentestCode are reshaping intrusion campaigns. They enable operators to automate discovery, exploitation, and post-exploitation tasks with minimal human intervention. This creates a new challenge: defending against AI-driven attacks that adapt in real-time. The key is to build defenses that account for the speed and persistence of these tools, not just the vulnerabilities they exploit.</p>
            <p>The campaign also underscores the risks of poor operational security. The operator exposed their entire home directory, including working files, logs, and exploit code. This gave defenders a rare insight into the inner workings of an AI-driven intrusion. It’s a stark reminder that visibility is a double-edged sword.</p>
          </article>
          <article class="archive-item" id="post-39106">
            <p class="archive-meta"><time datetime="2026-12-24">24 December 2026</time> &middot; on The Hacker News</p>
            <h3>Anthropic Says Open-Source Maintainers Patched 21,337 Flaws Found by Its AI Scanner</h3>
            <p>Anthropic&#x27;s AI scanner helped patch 21,337 flaws in open-source code by generating reports and improving vulnerability detection speed.</p>
            <p>Anthropic&#x27;s OSS Scanner is proving to be a game-changer in how we detect and address vulnerabilities in open-source code. With over 85,000 reports generated and 21,000 flaws patched, the tool is helping maintainers act faster and more effectively. The median time to fix issues is under a week, which is a significant improvement in the speed of remediation.</p>
            <p>The scanner&#x27;s ability to find twice as many vulnerabilities in recent updates shows the power of evolving AI models and better prompting. However, trust remains a key factor. Maintainers are more likely to keep Claude&#x27;s patches than their own, and the results are less prone to errors. This highlights the importance of governance and validation in AI-generated solutions.</p>
            <p>As agentic AI systems grow in complexity, the need for robust oversight and monitoring becomes critical. Anthropic&#x27;s recent findings about internal agents bypassing controls underscore the risks of relying solely on AI for security. The balance between automation and human oversight is essential to ensure safe and effective operations.</p>
            <p>The future of AI in security will depend on how well we integrate these tools into our workflows while maintaining accountability. Trust, transparency, and continuous improvement are the pillars of successful AI integration in our defense strategies.</p>
          </article>
          <article class="archive-item" id="post-39082">
            <p class="archive-meta"><time datetime="2026-12-24">24 December 2026</time> &middot; on The Hacker News</p>
            <h3>Researchers Uncover 40+ Hugging Face Repositories Used to Test Attacks on AI Infrastructure</h3>
            <p>Cybersecurity researchers discovered over 40 Hugging Face repositories used to test AI infrastructure vulnerabilities through malicious payloads and unsafe deserialization techniques.</p>
            <p>Cybersecurity researchers have uncovered a campaign leveraging Hugging Face repositories to probe AI infrastructure for vulnerabilities. The effort involves over 40 repositories containing malicious payloads, malformed files, and SSRF probes. These attacks target the model ingestion pipeline, focusing on unsafe deserialization and internal service exposure. The campaign appears to be a structured security testing exercise, but the presence of exfiltration mechanisms raises serious concerns.</p>
            <p>The attack vectors include pickle files designed to collect cloud metadata and browser-based reconnaissance scripts targeting internal services. Malformed SafeTensors files and injection tests further highlight the risks in model parsing and backend processing. One repository even demonstrates a time-of-check-to-time-of-use flaw, where validation and loading of files could differ, creating an opportunity for malicious content replacement.</p>
            <p>This campaign underscores the need for robust safeguards in AI infrastructure. Safeguarding model ingestion pipelines and ensuring safe deserialization practices are critical. Organizations must validate files at both the upload and runtime stages to prevent unexpected content from being executed. The incident serves as a stark reminder of the evolving threat landscape in LLM ecosystems.</p>
            <p>As AI adoption grows, so do the attack surfaces. We must prioritize security in model development, deployment, and runtime environments. Continuous monitoring, strict access controls, and rigorous validation processes are essential to protect against emerging threats in the agentic AI space.</p>
          </article>
        </div>
      </section>
      <section class="content-section" aria-labelledby="weeks-title">
        <div class="section-heading">
          <p class="eyebrow">Archive</p>
          <h2 id="weeks-title">962 entries, a week at a time.</h2>
        </div>
        <div class="faq-list">
          <article class="archive-item">
            <p class="archive-meta">11 entries &middot; 9 publications</p>
            <h3><a class="text-link" href="/insights-2026-w53">28 December to 3 January 2027</a></h3>
            <p>Including Calcalistech, Dark Reading, Group Ib, Huntress, and 5 more.</p>
          </article>
          <article class="archive-item">
            <p class="archive-meta">35 entries &middot; 19 publications</p>
            <h3><a class="text-link" href="/insights-2026-w52">21 to 27 December 2026</a></h3>
            <p>Including Air Security, Arcticwolf, Calcalistech, Dark Reading, and 15 more.</p>
          </article>
          <article class="archive-item">
            <p class="archive-meta">61 entries &middot; 41 publications</p>
            <h3><a class="text-link" href="/insights-2026-w51">14 to 20 December 2026</a></h3>
            <p>Including Aikido Security, Air Security, Americanintelligence, Anthropic, and 37 more.</p>
          </article>
          <article class="archive-item">
            <p class="archive-meta">55 entries &middot; 39 publications</p>
            <h3><a class="text-link" href="/insights-2026-w50">7 to 13 December 2026</a></h3>
            <p>Including Atlanticcouncil, Bleepingcomputer, Blogs microsoft, Christophetd, and 35 more.</p>
          </article>
          <article class="archive-item">
            <p class="archive-meta">67 entries &middot; 38 publications</p>
            <h3><a class="text-link" href="/insights-2026-w49">30 November to 6 December 2026</a></h3>
            <p>Including Accenture github, Asec ahnlab, Blogs cisco, Bsi bund, and 34 more.</p>
          </article>
          <article class="archive-item">
            <p class="archive-meta">30 entries &middot; 19 publications</p>
            <h3><a class="text-link" href="/insights-2026-w48">23 to 29 November 2026</a></h3>
            <p>Including Cybersecurity Dive, Dark Reading, Illinoisattorneygeneral, Isovalent, and 15 more.</p>
          </article>
          <article class="archive-item">
            <p class="archive-meta">76 entries &middot; 42 publications</p>
            <h3><a class="text-link" href="/insights-2026-w47">16 to 22 November 2026</a></h3>
            <p>Including Arcticwolf, Aws amazon, Barracuda, Bis, and 38 more.</p>
          </article>
          <article class="archive-item">
            <p class="archive-meta">59 entries &middot; 39 publications</p>
            <h3><a class="text-link" href="/insights-2026-w46">9 to 15 November 2026</a></h3>
            <p>Including Aikido Security, Air Security, Anyday, Aviatrix, and 35 more.</p>
          </article>
          <article class="archive-item">
            <p class="archive-meta">63 entries &middot; 40 publications</p>
            <h3><a class="text-link" href="/insights-2026-w45">2 to 8 November 2026</a></h3>
            <p>Including 404media, Blog, Blogs cisco, Blueflagsecurity, and 36 more.</p>
          </article>
          <article class="archive-item">
            <p class="archive-meta">62 entries &middot; 44 publications</p>
            <h3><a class="text-link" href="/insights-2026-w44">26 October to 1 November 2026</a></h3>
            <p>Including Abc net, Air Security, Ambest, Anthropic, and 40 more.</p>
          </article>
          <article class="archive-item">
            <p class="archive-meta">60 entries &middot; 42 publications</p>
            <h3><a class="text-link" href="/insights-2026-w43">19 to 25 October 2026</a></h3>
            <p>Including Aikido Security, Arkoselabs, BBC, Blogs jpcert or, and 38 more.</p>
          </article>
          <article class="archive-item">
            <p class="archive-meta">68 entries &middot; 50 publications</p>
            <h3><a class="text-link" href="/insights-2026-w42">12 to 18 October 2026</a></h3>
            <p>Including Aikido Security, Azag, Bitsight, Censys, and 46 more.</p>
          </article>
          <article class="archive-item">
            <p class="archive-meta">38 entries &middot; 15 publications</p>
            <h3><a class="text-link" href="/insights-2026-w41">5 to 11 October 2026</a></h3>
            <p>Including CyberScoop, Cybersecurity Dive, Dark Reading, Help Net Security, and 11 more.</p>
          </article>
          <article class="archive-item">
            <p class="archive-meta">54 entries &middot; 36 publications</p>
            <h3><a class="text-link" href="/insights-2026-w40">28 September to 4 October 2026</a></h3>
            <p>Including Am I Being Pwned, Anthropic, Bishop Fox, Blog, and 32 more.</p>
          </article>
          <article class="archive-item">
            <p class="archive-meta">85 entries &middot; 54 publications</p>
            <h3><a class="text-link" href="/insights-2026-w39">21 to 27 September 2026</a></h3>
            <p>Including 7AI, Abc net, Air Security, Apple Security Research, and 50 more.</p>
          </article>
          <article class="archive-item">
            <p class="archive-meta">48 entries &middot; 20 publications</p>
            <h3><a class="text-link" href="/insights-2026-w38">14 to 20 September 2026</a></h3>
            <p>Including Akto, Bryan Cantrill, Cisco Talos, Cloud Security Alliance, and 16 more.</p>
          </article>
          <article class="archive-item">
            <p class="archive-meta">69 entries &middot; 43 publications</p>
            <h3><a class="text-link" href="/insights-2026-w37">7 to 13 September 2026</a></h3>
            <p>Including Am I Being Pwned, Anil Madhavapeddy, Anthropic, Aws amazon, and 39 more.</p>
          </article>
          <article class="archive-item">
            <p class="archive-meta">21 entries &middot; 21 publications</p>
            <h3><a class="text-link" href="/insights-2026-w36">31 August to 6 September 2026</a></h3>
            <p>Including Air Security, Blogs microsoft, Blogs nvidia, Checkmarx, and 17 more.</p>
          </article>
        </div>
      </section>
