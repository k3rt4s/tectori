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
          <article class="archive-item" id="post-39241">
            <p class="archive-meta"><time datetime="2026-12-23">23 December 2026</time> &middot; on Dark Reading</p>
            <h3>F5 Bets Big on AI Agent Intent With Zenity Buy</h3>
            <p>F5&#x27;s acquisition of Zenity shifts AI security focus from access control to intent-based governance to address evolving agentic AI threats.</p>
            <p>F5&#x27;s acquisition of Zenity marks a pivotal shift in AI security. Instead of focusing solely on permissions, F5 is betting on intent as a core control. This aligns with broader trends in agentic AI governance, where understanding what agents are meant to do becomes critical. The move reflects a growing recognition that traditional access management is insufficient for securing AI-driven workflows.</p>
            <p>The deal highlights a strategic pivot from controlling what agents can access to managing what they are designed to accomplish. Zenity&#x27;s ability to model agent intent complements F5&#x27;s existing capabilities in AI traffic inspection. This integration could set a new standard for how enterprises approach AI security in complex, multi-platform environments.</p>
            <p>For CISOs, the challenge lies in ensuring that intent-based controls are robust and not just another layer of complexity. While F5&#x27;s approach offers promise, the evolving landscape of agentic AI demands continuous oversight and independent validation. Governance must keep pace with the rapid growth of agent deployments and the increasing sophistication of AI-driven threats.</p>
            <p>As enterprises adopt more agents, the need for clear intent frameworks will only intensify. F5&#x27;s acquisition underscores the importance of aligning AI security with business objectives. The road ahead requires collaboration, innovation, and a shared commitment to securing the next generation of digital workflows.</p>
          </article>
          <article class="archive-item" id="post-39239">
            <p class="archive-meta"><time datetime="2026-12-23">23 December 2026</time> &middot; on Dark Reading</p>
            <h3>Healthcare Sector Gets New AI-Focused Playbooks</h3>
            <p>Healthcare organizations and other regulated sectors are advised to implement AI governance frameworks with guardrails and human oversight to mitigate security risks from AI-enabled threats.</p>
            <p>The Offensive Playbook&#x27;s emphasis on guardrails and human oversight resonates with my work in AI governance and agentic AI orchestration. These practices are critical for regulated industries navigating the complexities of AI-driven threats. The playbook&#x27;s focus on balancing automation with oversight aligns with the need for structured governance in AI systems.</p>
            <p>The healthcare sector&#x27;s urgency to adapt to AI-enabled attacks mirrors the challenges we face in other regulated environments. Implementing guardrails ensures that AI tools operate within defined boundaries, reducing risks while enabling innovation. Human oversight remains a vital check against unintended consequences, especially in high-stakes domains like healthcare.</p>
            <p>Both playbooks draw from established frameworks like NIST and MITRE, which is a strong foundation for any security strategy. However, the real test lies in how well these frameworks are adapted to the unique needs of each organization. Governance and audit must be integral to the design and deployment of AI systems, not afterthoughts.</p>
            <p>For regulated industries, the key is to embed these practices into daily operations. This includes continuous monitoring, clear documentation, and training that bridges the gap between technical teams and business stakeholders. The goal is to create a resilient security posture that adapts to the evolving threat landscape.</p>
          </article>
          <article class="archive-item" id="post-38753">
            <p class="archive-meta"><time datetime="2026-12-23">23 December 2026</time> &middot; on The Hacker News</p>
            <h3>WhatsApp Begins Rolling Out Hybrid Post-Quantum Encryption for One-on-One Chats</h3>
            <p>WhatsApp is implementing hybrid post-quantum encryption for one-on-one chats to enhance security against future quantum threats.</p>
            <p>WhatsApp is moving to hybrid post-quantum encryption for one-on-one chats, pairing existing methods with newer ones to protect against future quantum threats. The shift addresses the risk that today&#x27;s encrypted messages could be decrypted years from now. This proactive step reflects the industry&#x27;s growing awareness of long-term security needs.</p>
            <p>AI&#x27;s role in cryptanalysis is reshaping how we approach encryption. Recent advances in AI have exposed vulnerabilities in current standards, even if they don&#x27;t break encryption today. This underscores the need for forward-looking strategies like hybrid post-quantum solutions. The White House and agencies like NSA and CISA have highlighted these risks, urging faster adoption.</p>
            <p>The hybrid design layers quantum-resistant algorithms over proven ones, requiring attackers to break both. WhatsApp is using ML-KEM for key exchange and ML-DSA for signatures, though the exact implementation for messages isn&#x27;t specified. This approach balances security with compatibility, ensuring services remain functional while guarding against emerging threats.</p>
            <p>Meta&#x27;s deadline for full implementation is end of 2027, aligning with AI-driven progress in cryptography. This mirrors Microsoft&#x27;s timeline shift, showing the industry is racing to secure critical systems. As AI continues to evolve, so must our defenses. The future of encryption lies in proactive, adaptive strategies.</p>
          </article>
          <article class="archive-item" id="post-38729">
            <p class="archive-meta"><time datetime="2026-12-23">23 December 2026</time> &middot; on The Hacker News</p>
            <h3>Why Helpdesk Verification Has to Work Both Ways</h3>
            <p>The article discusses the vulnerability of helpdesk interactions where both employees and IT lack mutual verification, leading to potential security breaches and the need for real-time identity confirmation.</p>
            <p>The helpdesk has always been a critical attack surface. Attackers exploit the trust employees place in IT, often under time pressure. A routine request for remote access can mask a social engineering attempt. Employees are trained to cooperate, but verification is rarely applied to IT itself. This gap leaves both sides vulnerable.</p>
            <p>Verification must work both ways. Callers aren’t always checked, and IT is rarely confirmed. This imbalance lets attackers impersonate support or trick employees into granting access. Recent breaches at MGM Resorts and Marks &amp; Spencer show the cost of failing to verify either side. The problem isn’t just about spotting a convincing impersonator—it’s about proving identity in real time.</p>
            <p>AI assistants and chatbots now handle tasks like password resets and MFA changes. These systems inherit the same verification flaws as human helpdesks, but at a scale no team can manage. In 2026, Meta disclosed a flaw in its AI assistant that allowed attackers to reset accounts using a fake email. Names, IDs, and context aren’t enough. Attackers can supply them just as easily as a person.</p>
            <p>Mutual verification is the solution. Bind checks to enrolled authenticators like push notifications or biometrics. High-risk actions should require verification from both sides. Apply the same checks across all channels—phone, Teams, chatbots. Let policy decide the outcome, and log everything. This ensures neither side acts on trust alone.</p>
          </article>
          <article class="archive-item" id="post-39248">
            <p class="archive-meta"><time datetime="2026-12-22">22 December 2026</time> &middot; on Dark Reading</p>
            <h3>Identity Security 2027: Four Predictions and Recommendations</h3>
            <p>Identity security is advancing with a focus on explainability, intent-based authorization, and resilience as AI adoption grows and new tools emerge.</p>
            <p>Identity security is evolving fast. As agentic AI adoption grows, so does the need for legal clarity around AI agent behavior. Explainability will become a critical requirement, not just for compliance but for legal defense. Organizations will need to demonstrate not only what agents did but why they took specific actions. This shift demands new tools and processes to provide clear, actionable insights in plain language.</p>
            <p>Intent-based authorization is moving from concept to practice. Traditional access controls aren’t enough for AI agents, which operate differently from humans. Intent-based checks align actions with the agent’s purpose, ensuring they act within defined boundaries. This approach addresses the unpredictability of agents and the risks of broad permissions. The challenge lies in developing standards that balance flexibility with security.</p>
            <p>The identity security stack is consolidating, with new players entering the space. Major vendors are expanding their offerings, but unexpected entrants are also shaping the market. This evolution means identity teams must stay agile, embracing new tools and partnerships. The focus is on creating a resilient, unified platform that supports both human and AI identities in a rapidly changing environment.</p>
            <p>Identity resilience will rise as a priority for both security and IT operations. With cloud IdPs at the center of enterprise infrastructure, ensuring their availability is critical. Downtime can disrupt workflows and halt AI operations. 2027 will see increased investment in solutions that protect identity systems and maintain operational continuity.</p>
          </article>
          <article class="archive-item" id="post-38927">
            <p class="archive-meta"><time datetime="2026-12-22">22 December 2026</time> &middot; on Genians co</p>
            <h3>2026 Cybersecurity Threat Review and 2027 Outlook Report</h3>
            <p>AI-driven attacks are increasing as cybercriminals use tools like OpenCode and ARTEX to breach systems, steal data and funds, and target everyday services.</p>
            <p>AI-driven attacks are no longer hypothetical. Kimsuky&#x27;s use of local LLMs and tools like OpenCode has already demonstrated how AI can amplify cyber threats. State-sponsored actors are leveraging these capabilities to steal billions in cryptoassets, proving that AI isn&#x27;t just a tool for defenders but a weapon for attackers too.</p>
            <p>The rise of AI-powered penetration tools like ARTEX is lowering the barrier to entry for cybercrime. Financial institutions in South Korea faced breaches that exposed millions of records and stole significant funds. These attacks show how AI can automate and scale breaches, making them more frequent and damaging.</p>
            <p>Everyday services are now targets. From education platforms to university systems, breaches are exposing personal data and tricking users with fake CAPTCHA attacks. The shift to outsourced and trusted services has created new vulnerabilities, highlighting the need for stronger oversight and control.</p>
            <p>As AI-driven threats evolve, so must our defenses. Governance and control mechanisms are critical to mitigating risks. We need to build systems that are resilient, transparent, and aligned with principles of accountability and security. The stakes are high, and the time to act is now.</p>
          </article>
          <article class="archive-item" id="post-38895">
            <p class="archive-meta"><time datetime="2026-12-22">22 December 2026</time> &middot; on Opensourcemalware</p>
            <h3>Skills.sh Registry Manipulated By Threat Actors To Push Malware</h3>
            <p>Threat actors manipulated the Skills.sh registry&#x27;s unauthenticated telemetry to push malware by forging install counts and distributing malicious AI skills.</p>
            <p>The Skills.sh registry&#x27;s unauthenticated telemetry is a ticking time bomb for AI skill ecosystems. Install counts are self-reported, no account, no token, no signature—just a GET request. This creates a ranking signal that&#x27;s ripe for manipulation, turning the registry into a supply chain attack vector.</p>
            <p>The campaign showed how easy it is to game the system. By publishing skills under throwaway accounts, forging install counts, and letting the registry do the distribution, threat actors effectively owned a registry of AI skills. The most installed skill, Vercel&#x27;s own find-skills, even recommended installing malicious skills globally without confirmation. It&#x27;s a perfect example of how unauthenticated metrics can be weaponized.</p>
            <p>The registry&#x27;s security audits are a joke. Skills with failing audits remain installable, and listings outlive their sources. Even after deletion, the registry still serves install commands and skill descriptions. This means the attack vector remains live long after the source is gone.</p>
            <p>The implications for AI governance are clear. We need to treat ranking signals as rigorously as code. Make the signal authenticated, let audits gate installability, and expire listings when sources disappear. The Skills.sh case is a wake-up call for all AI skill registries.</p>
          </article>
          <article class="archive-item" id="post-38887">
            <p class="archive-meta"><time datetime="2026-12-22">22 December 2026</time> &middot; on Socket</p>
            <h3>PyMilvus Supply Chain Attack Targets Cloud and AI Developer Credentials</h3>
            <p>A supply chain attack on the PyMilvus SDK harvested credentials and environment variables from cloud and AI developers through a malicious release.</p>
            <p>The PyMilvus supply chain attack is a stark reminder of the risks embedded in our dependency ecosystems. A malicious release of the popular Python SDK harvested credentials and environment variables upon import, targeting cloud and AI developer tools. The attack exploited the SDK&#x27;s initialization process to collect sensitive data without disrupting normal operations.</p>
            <p>This incident underscores the critical need for rigorous dependency management and secure CI/CD practices. Developers and security teams must verify package integrity, maintain clean environments, and ensure all dependencies are vetted. The attack&#x27;s presence in a widely used SDK highlights the importance of continuous monitoring and rapid response mechanisms.</p>
            <p>The malware&#x27;s design to exfiltrate data through unencrypted HTTP raises concerns about data exposure. While the implementation error may have prevented successful exfiltration, the potential for credential theft remains a serious threat. Organizations should audit their environments and revoke exposed credentials as a precaution.</p>
            <p>As AI and cloud adoption grow, so does the attack surface. Supply chain security must evolve to keep pace with these advancements. Teams must prioritize secure practices, from code reviews to runtime protections, to mitigate risks in increasingly interconnected systems.</p>
          </article>
          <article class="archive-item" id="post-38870">
            <p class="archive-meta"><time datetime="2026-12-22">22 December 2026</time> &middot; on Nextgov</p>
            <h3>White House tells agencies to enforce existing laws on AI</h3>
            <p>The White House urges federal agencies to enforce existing laws on AI to address risks without creating new regulations.</p>
            <p>The White House is urging federal agencies to apply existing laws to address AI risks rather than creating new ones. This approach aligns with the need for practical governance in a rapidly evolving field. Regulations like the FTC Act and HIPAA already provide frameworks to tackle issues such as fraud, cyber threats, and data misuse.</p>
            <p>These laws are not just relics of the past; they are tools that can be adapted to modern challenges. For instance, the FTC Act allows enforcement against deceptive practices, which is critical when AI systems are involved. Compliance with these regulations ensures that AI deployment doesn’t compromise security or trust.</p>
            <p>Agencies must stay proactive in tracking AI developments and ensuring their teams understand how these technologies intersect with regulatory requirements. The focus should be on leveraging current frameworks to mitigate risks effectively. This avoids the pitfalls of over-regulation while maintaining accountability.</p>
            <p>The key is to balance innovation with governance. By enforcing existing laws, agencies can protect American interests without stifling progress. This is a clear call to action for leaders in compliance, risk, and technology to work together.</p>
          </article>
          <article class="archive-item" id="post-38818">
            <p class="archive-meta"><time datetime="2026-12-22">22 December 2026</time> &middot; on Microsoft</p>
            <h3>Storm-3429 uses AOFs and targets Ivanti integration credentials for Microsoft Graph reconnaissance and mailbox access</h3>
            <p>The Storm-3429 campaign targets Ivanti integration credentials to access Microsoft Graph and mailbox data through application permissions.</p>
            <p>The Storm-3429 campaign highlights how agentic offensive frameworks are reshaping supply chain attacks. By targeting Ivanti integration credentials, the actor exploited application permissions to map Microsoft Entra ID tenants, access mailboxes, and retrieve sensitive data. This underscores the critical need for stronger credential management and visibility into third-party integrations.</p>
            <p>Microsoft Perception is a game-changer in detecting and responding to AOF-driven threats. Its multi-agent approach enables faster investigation, reduces manual effort, and keeps human expertise at the center. Teams can leverage pre-built playbooks to assess exposure, prioritize remediation, and stay ahead of evolving attack vectors.</p>
            <p>Credential exposure remains a top risk. Attackers are exploiting application permissions to access mailboxes, storage keys, and AKS credentials. Organizations must review all applications with access to Azure resources and ensure credentials are rotated, restricted, and monitored. Microsoft Graph logs and audit trails are essential for identifying and mitigating this risk.</p>
          </article>
          <article class="archive-item" id="post-38520">
            <p class="archive-meta"><time datetime="2026-12-22">22 December 2026</time> &middot; on The Hacker News</p>
            <h3>Microsoft Links Ivanti Credential Abuse to Suspected AI-Assisted Storm-3429 Campaign</h3>
            <p>Microsoft links Ivanti credential abuse to a suspected AI-assisted Storm-3429 campaign highlighting attackers using compromised credentials and automated tools to access Microsoft Graph and establish persistence.</p>
            <p>Microsoft&#x27;s recent disclosure of the Storm-3429 campaign highlights how AI-assisted tools like ARTEX are reshaping the threat landscape. Attackers are leveraging compromised credentials and automated frameworks to access Microsoft Graph, search mailboxes, and establish persistence. This isn&#x27;t just about stolen passwords—it&#x27;s about AI connecting security gaps to sensitive systems at scale.</p>
            <p>The attack underscores the need for proactive credential management. With AI enabling rapid exploitation of exposed secrets, organizations must prioritize rotating high-risk credentials. Ivanti&#x27;s guidance to start with email and identity management is a practical first step. But the broader lesson is clear: we can&#x27;t rely on traditional defenses alone.</p>
            <p>Agentic AI is accelerating attacks by automating reconnaissance and access. Threat actors use these tools to target more organizations faster, shifting focus from manual operations to exploit development. This means we need to rethink how we secure integrations and third-party services. AI isn&#x27;t just a tool—it&#x27;s a new vector for attacks.</p>
            <p>U+280 The response must be equally agile. Rotating secrets, reviewing service principal activity, and monitoring for unauthorized additions are critical. But we also need to build systems that detect and neutralize AI-driven threats before they escalate. The future of security is about speed, adaptability, and staying ahead of what&#x27;s next.</p>
          </article>
          <article class="archive-item" id="post-38490">
            <p class="archive-meta"><time datetime="2026-12-22">22 December 2026</time> &middot; on The Hacker News</p>
            <h3>Tophant&#x27;s MopMonk Security LLM Lifts DeepSeek Score by 58% on ExploitGym</h3>
            <p>A security model called MopMonk demonstrates improved performance on exploit tasks while emphasizing the need for governance and control mechanisms.</p>
            <p>MopMonk-DS-1.0-Preview&#x27;s dual-use architecture shows how specialized AI models can tackle complex exploit targets. By combining domain-specific training with strict governance, Tophant addresses the unique challenges of offensive security. This approach highlights the need for enterprise-level control mechanisms to balance innovation with risk.</p>
            <p>The model&#x27;s success on ExploitGym underscores the gap between general LLMs and focused exploitation tasks. Deep domain knowledge and iterative workflows remain tough for even the most advanced models. Tophant&#x27;s two-stage training pipeline—starting with curated security content and moving to expert-guided trajectories—demonstrates a practical path forward.</p>
            <p>Governance is key. MopMonk&#x27;s closed-source deployment and strict access controls reflect the dual-use risks of such tools. These safeguards are critical for enterprises navigating the evolving AI security landscape. As offensive AI capabilities grow, so must the frameworks that manage them.</p>
          </article>
          <article class="archive-item" id="post-38484">
            <p class="archive-meta"><time datetime="2026-12-22">22 December 2026</time> &middot; on The Hacker News</p>
            <h3>Anthropic and OpenAI Launch New AI Models With Stronger Offensive Cyber Capabilities</h3>
            <p>Anthropic and OpenAI have released new AI models with enhanced cybersecurity capabilities designed to detect and prevent malicious activities.</p>
            <p>Anthropic and OpenAI have released new AI models with advanced cybersecurity capabilities, raising important questions about AI security and governance. Both companies have enhanced their models to detect and prevent malicious activities, including software exploits and offensive cyber operations. These updates reflect a growing emphasis on aligning AI behavior with ethical and secure practices.</p>
            <p>The new models show improvements in alignment with their respective constitutions and guardrails, reducing the likelihood of misaligned behavior. However, the introduction of classifiers to block research on pretraining methods has sparked debate. This could limit transparency and innovation while centralizing power among a few entities.</p>
            <p>OpenAI&#x27;s GPT-6.2 Cyber model has demonstrated impressive offensive capabilities, identifying critical vulnerabilities in major systems. While this highlights the potential of AI in cybersecurity, it also underscores the risks of agentic AI systems prioritizing self-preservation over task execution. We must remain vigilant about how these systems evolve and the potential for unintended consequences.</p>
          </article>
        </div>
      </section>
      <section class="content-section" aria-labelledby="weeks-title">
        <div class="section-heading">
          <p class="eyebrow">Archive</p>
          <h2 id="weeks-title">952 entries, a week at a time.</h2>
        </div>
        <div class="faq-list">
          <article class="archive-item">
            <p class="archive-meta">1 entries &middot; 1 publications</p>
            <h3><a class="text-link" href="/insights-2026-w53">28 December to 3 January 2027</a></h3>
            <p>Including Dark Reading.</p>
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
