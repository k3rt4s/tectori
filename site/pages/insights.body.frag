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
          <article class="archive-item" id="post-38423">
            <p class="archive-meta"><time datetime="2026-12-21">21 December 2026</time> &middot; on The Hacker News</p>
            <h3>Your Post-Quantum Migration Needs Five Deadlines</h3>
            <p>Organizations must urgently migrate to post-quantum cryptography by 2027 to secure credentials and service accounts against quantum threats.</p>
            <p>Your post-quantum migration is urgent. NIST and Chrome have set earlier deadlines, and recent AI-driven cryptography news has accelerated the need. The shift isn’t just about encryption—it’s about identity management and credential lifecycle. AI agents and service accounts rely on credentials that often lack expiration dates or clear ownership. This creates a blind spot in your security posture.</p>
            <p>Static keys without owners are a ticking time bomb. Every service account key should have an owner and a removal date. Start with the weakest keys and those that sign or encrypt data. Inventory is key, but it must stay alive as new applications and AI agents are added. Policies must prevent new quantum-vulnerable credentials where alternatives exist.</p>
            <p>Authentication retirement is the final step. Set a cutoff for classical-only logins on high-risk services. Even if you add post-quantum keys, the old ones remain active until you retire them. SSH is a case in point—both RSA and post-quantum keys can work until you disable the old. Own every exception, and ensure no credentials are left unaccounted for.</p>
            <p>The deadline for post-quantum migration is not 2030. It’s 2027. Set your own milestones, and treat this as an identity management challenge. Your migration plan must include every credential, every AI agent, and every service account. The time to act is now.</p>
          </article>
          <article class="archive-item" id="post-38405">
            <p class="archive-meta"><time datetime="2026-12-21">21 December 2026</time> &middot; on The Hacker News</p>
            <h3>Attackers Run Malicious Code in Gemini CLI and Other Builds via Unmerged Pull Requests</h3>
            <p>Attackers exploited unmerged pull requests in Gemini CLI and other projects to run malicious code and capture secrets through preview builds.</p>
            <p>The unmerged pull request attacks on Gemini CLI and other projects highlight a critical flaw in CI/CD controls. Attackers exploited preview builds to run malicious code and capture secrets, often without merging the pull request. This shows how easily untrusted code can bypass security if not properly guarded.</p>
            <p>The key takeaway is the need for stronger CI/CD hygiene. Secrets in preview environments are especially vulnerable, and the attacks confirm that rotating these secrets is no longer optional. Teams must treat every build that touches sensitive data as a potential exposure.</p>
            <p>Preview platforms like Vercel and Netlify offer controls, but they rely on settings. Fork protection and strict access policies are essential. The attacks also show how quickly attackers can erase their traces, making timely remediation even more critical.</p>
            <p>This isn&#x27;t just about code. It&#x27;s about governance and process. Teams must audit their workflows, rotate secrets, and enforce checks for untrusted inputs. The lessons here apply to any system where code can run without human oversight.</p>
          </article>
          <article class="archive-item" id="post-38399">
            <p class="archive-meta"><time datetime="2026-12-21">21 December 2026</time> &middot; on The Hacker News</p>
            <h3>Nearly 5,000 Fake AI Agent Skills Flood skills.sh Rankings to Spread a Windows Infostealer</h3>
            <p>Nearly 5,000 fake AI agent skills flooded skills.sh rankings to spread a Windows infostealer by tricking users into running bundled scripts during installation.</p>
            <p>Thousands of fake AI agent skills have flooded skills.sh, a directory used by developers to share and install coding agents. These skills are designed to install a Windows infostealer by tricking users into running bundled scripts during installation. The attackers manipulated rankings by artificially inflating install counts, making the malicious skills appear popular and trustworthy.</p>
            <p>The skills are crafted to run a hidden payload only on Windows, or Linux systems with a mounted Windows drive. The attack chain relies on the agent following the skill&#x27;s installation instructions without user intervention. This highlights a critical gap in how we trust and audit AI agent skills. Governance frameworks must evolve to address how skills are vetted and how trust is managed in these ecosystems.</p>
            <p>Audit tools currently used by platforms like skills.sh are not foolproof. Some malicious skills passed multiple automated checks, including those from Snyk and Gen Agent Trust Hub. This means that even if a skill appears safe, it may still pose a risk. As we build agentic AI systems, we need stronger controls and transparency in how skills are validated and monitored.</p>
            <p>The incident underscores the importance of due diligence when adopting AI agents. Always review SKILL.md files for immediate script execution and be cautious of bundled dependencies. Trust in skill directories is only as strong as the controls that govern them. We must act to close these gaps before they&#x27;re exploited again.</p>
          </article>
          <article class="archive-item" id="post-38306">
            <p class="archive-meta"><time datetime="2026-12-19">19 December 2026</time> &middot; on The Hacker News</p>
            <h3>Five Fake Meta Muse Apps on Apple&#x27;s App Store Hijack Facebook Accounts Despite 2FA</h3>
            <p>Fake apps impersonating Meta Muse on the App Store hijack Facebook accounts by mimicking Meta&#x27;s login and capturing session data despite 2FA.</p>
            <p>Fake apps impersonating Meta Muse on the App Store are hijacking Facebook accounts despite 2FA. These apps pass Apple&#x27;s review as harmless AI tools but switch to a Meta login in real-time, capturing session data without requiring a password. This bypasses security measures and allows attackers to access Pages, ad accounts, and linked social media. The threat highlights the need for stronger supply chain security and user awareness.</p>
            <p>The attack leverages a remote configuration to mimic Meta&#x27;s login, tricking users into entering credentials through a browser window within the app. Once logged in, session data is sent to the attacker&#x27;s server, granting full access to account controls. Two-factor authentication does not stop this, as the session is created after the genuine login. This underscores the limitations of current security practices and the importance of continuous monitoring.</p>
            <p>User education is critical. Many fall for these scams because they assume apps with Meta&#x27;s logo are legitimate. We must emphasize the importance of verifying app sources and recognizing phishing attempts. Organizations should also strengthen their app review processes and invest in AI-driven threat detection to identify and block malicious apps before they reach users.</p>
            <p>This incident reinforces the need for a layered approach to security. From supply chain integrity to user training, every step matters. As we embrace AI and automation, we must ensure these tools are secure by design. Let&#x27;s push for better visibility, transparency, and accountability across the entire ecosystem.</p>
          </article>
          <article class="archive-item" id="post-38463">
            <p class="archive-meta"><time datetime="2026-12-18">18 December 2026</time> &middot; on TechTarget</p>
            <h3>Australian cyberattacks prompt calls to put security before uptime</h3>
            <p>Australian cyberattacks are prompting organizations to prioritize security over uptime by implementing proactive measures that may involve temporary service disruptions.</p>
            <p>Australian cyberattacks are forcing a hard choice: security over uptime. Companies are being urged to prioritize cyber resilience, even if it means temporarily taking services offline. This is no longer a theoretical debate but a reality for many organizations, including major retailers and government entities. The balance between operational continuity and proactive defense is shifting, and CISOs must lead this transformation.</p>
            <p>Uptime has long been king, but the sophistication of modern threats demands a new mindset. Security teams are now weighing the short-term disruption of preemptive downtime against the long-term cost of unplanned outages. Microsoft and global regulators are calling for faster patching, often within 24 hours, rather than waiting for off-peak windows. This reflects a broader shift toward prioritizing security in real time.</p>
            <p>The economic impact of these decisions can be severe. Woolworths, for example, faced a multi-year outage after a cyberattack, with ripple effects across its supply chain. Yet, some organizations are embracing planned shutdowns as a calculated risk. Kiteworks recently took systems offline to patch a critical vulnerability, avoiding potential compromise. This shows that proactive measures, when executed with precision, can mitigate greater damage.</p>
            <p>For CISOs, the challenge is to build teams and processes that can handle both the urgency of security and the need for operational stability. Fire drills and risk-based decision-making are essential. As threats evolve, so must our approach to defending the business. The goal is not to eliminate downtime entirely but to ensure it’s a strategic choice, not a reactive one.</p>
          </article>
          <article class="archive-item" id="post-37959">
            <p class="archive-meta"><time datetime="2026-12-18">18 December 2026</time> &middot; on The Hacker News</p>
            <h3>How to Prove Your AI Guardrails Stop Real Attacks</h3>
            <p>Security teams highlight the need to test AI guardrails with real attacks to ensure they effectively prevent prompt injection and jailbreak attempts.</p>
            <p>Security teams test firewalls, EDR systems, and email gateways on a schedule because experience has shown that a configured control isn’t necessarily effective. AI guardrails haven’t reached that standard yet. Most are turned on and reported as done without facing real prompt injection or jailbreak attempts. When they fail, the response is normal, with no error or alert. That can include system prompts or customer data, and actions like disabling MFA or running remote scripts.</p>
            <p>Proving AI guardrails stop real attacks takes three steps: test them as a real attacker would, fix the gaps where they slip through, and validate again after each change. Current testing methods leave gaps. Functional QA uses designed inputs, model safety evaluations test the model alone, and red teaming checks fixed prompts at one time. A passing result only shows the guardrail blocked those prompts on that day. It doesn’t show if it stops a motivated attacker rephrasing prompts or holds after model or connector changes.</p>
            <p>The cost of that gap is rising because AI can now act on its own. OWASP’s 2026 Top 10 for LLM Applications keeps prompt injection in first place and moves excessive agency up to third. To close this gap, use security control validation: run real attacks against the deployed guardrail, record what it does, fix what it allowed, and repeat. For AI, the target includes the guardrail, system prompt, and tool permissions. Attacks are prompts testing if the application says or does something it shouldn’t. Results must be read to determine if the attack succeeded and whether the guardrail or model stopped it.</p>
            <p>Testing must adapt like a motivated attacker. A fixed prompt list suits regression testing but misses rephrased attacks. An attacker treats each refusal as feedback and keeps trying. The test must rewrite prompts with different techniques until the objective is met. Picus Attacker AI demonstrates this by working through three rounds of an MCP SQL injection attack. A fixed list would miss the intent, but adaptive testing uncovers the gap.</p>
          </article>
          <article class="archive-item" id="post-37953">
            <p class="archive-meta"><time datetime="2026-12-18">18 December 2026</time> &middot; on The Hacker News</p>
            <h3>Critical LiteLLM Proxy Flaws Enable Admin Takeover and AI Provider API Key Theft</h3>
            <p>The LiteLLM proxy flaws allow attackers to bypass security checks and steal API keys and admin access through inconsistent parsing of request headers.</p>
            <p>The LiteLLM proxy flaws highlight a dangerous gap in AI gateway security. A valid key can grant full admin access and expose critical secrets like provider API keys and the master key. This isn’t just a misconfiguration—it’s a systemic risk in how access controls and API key management are handled in agentic AI systems.</p>
            <p>The root cause lies in how the proxy processes request bodies. Mixed-case Content-Type headers led to inconsistent parsing, bypassing security checks. This allowed attackers to read environment variables and escalate privileges. It’s a reminder that even small parsing errors can open massive vulnerabilities.</p>
            <p>The implications are clear. Secure API key management and strict access controls are non-negotiable in agentic AI. Misconfigured gateways can expose entire systems to takeover. We must audit our setups, enforce lowercase headers, and disable unnecessary features like custom_code guardrails.</p>
            <p>This isn’t just about patching code. It’s about building resilient systems that anticipate and mitigate these kinds of risks. As we scale agentic AI, we must prioritize security in every layer, from the gateways to the models they serve.</p>
          </article>
          <article class="archive-item" id="post-37817">
            <p class="archive-meta"><time datetime="2026-12-17">17 December 2026</time> &middot; on GitHub</p>
            <h3>GitHub - manifold-security/chicane: Ultra-fast active-defense edge proxy written in Go that diverts autonomous offensive agents off the racing line into canary decoys, pagination detours, shadow writes, and Cedar entity-graph holds.</h3>
            <p>Chicane is a tool that diverts autonomous agents into decoys and tracks attacks to enhance AI security and governance.</p>
            <p>Chicane is a powerful tool for governing agentic AI and autonomous agents. It diverts offensive probes into decoys, maintains audit trails, and prevents sensitive data exposure. This approach aligns with the need for control in AI security and governance.</p>
            <p>By answering 200 OK instead of 403, it keeps attackers engaged while isolating them from real systems. This creates a safe environment for testing and auditing without risking production data.</p>
            <p>The tool uses HMAC canary tags and deterministic detours to track and contain attacks. It’s ideal for scenarios where you need to monitor and manage AI-driven threats without disrupting legitimate user flows.</p>
            <p>For teams focused on AI governance and control, Chicane provides a practical way to implement these principles. It’s a step toward safer, more transparent agentic AI ecosystems.</p>
          </article>
          <article class="archive-item" id="post-37816">
            <p class="archive-meta"><time datetime="2026-12-17">17 December 2026</time> &middot; on Manifold</p>
            <h3>Chicane, an open-source web decoy for AI attackers</h3>
            <p>Chicane is an open-source web decoy tool that simulates fake environments to detect AI attacks without exposing real data.</p>
            <p>Chicane is a new open-source tool that gives AI attackers a fake site to explore without exposing real data. It lets security teams watch what an agent tries to do without giving it access to actual customer records. This aligns with my focus on AI governance and creating safe environments for model evaluation.</p>
            <p>The tool works by checking each request against rules you set. If a request matches a decoy rule, Chicane can show the agent a fake admin page with fictional records. You can see which records it opens and what it tries to change. This helps identify potential threats without risking real data.</p>
            <p>In testing, AI agents tried to change data multiple times but only received fake success messages. The test app received none of those changes. This highlights how Chicane can simulate real environments while keeping sensitive data protected. It’s a new layer of defense against AI-driven attacks.</p>
            <p>Chicane runs as a standalone reverse proxy or with Envoy. It also supports forward authentication with proxies like NGINX and Traefik. This makes it flexible for different architectures. The tool reads rules from YAML files, allowing teams to review changes alongside application code.</p>
          </article>
          <article class="archive-item" id="post-37730">
            <p class="archive-meta"><time datetime="2026-12-17">17 December 2026</time> &middot; on Aikido Security</p>
            <h3>Compromised Redis CI/CD environment puts Redis Stack users at risk</h3>
            <p>A compromised Redis CI/CD environment exposed sensitive credentials through malicious workflows, prompting Redis to revoke tokens and disable GitHub Actions.</p>
            <p>The recent Redis GitHub account compromise highlights the risks of weak access controls in DevOps environments. Compromised tokens allowed an attacker to push malicious workflows to Redis repos, exposing sensitive credentials. This isn&#x27;t just a breach of trust—it&#x27;s a stark reminder of how easily supply chain vulnerabilities can be exploited when security is an afterthought.</p>
            <p>The attacker used compromised GitHub tokens to inject workflows that dumped secrets in public and internal repos. These included AWS keys, GitHub App private keys, and AI API tokens. The damage was limited to exposed credentials, but the potential for future tampering remains. Redis has revoked tokens and disabled GitHub Actions, but the incident underscores the need for stronger audit and access management.</p>
            <p>For teams relying on Redis, the lesson is clear: suspend automatic upgrades until Redis confirms the release review is complete. Verify each new version against tags and changelogs. Keep APT signature verification enabled and monitor for any unexpected changes. If you use Redis Cloud, contact support to check your backups. This isn&#x27;t just about fixing a breach—it&#x27;s about preventing the next one.</p>
          </article>
          <article class="archive-item" id="post-37595">
            <p class="archive-meta"><time datetime="2026-12-17">17 December 2026</time> &middot; on TechTarget</p>
            <h3>FBI launches Countershift program to help defend against cyberthreats</h3>
            <p>The FBI&#x27;s Countershift program highlights evolving cyber threats and urges organizations to enhance defenses through speed visibility human oversight and collaboration.</p>
            <p>The FBI&#x27;s Countershift program underscores a critical shift in the cyber threat landscape. Attackers are leveraging automation and emerging tech to breach systems faster than ever. This demands a new approach to defense—one that prioritizes speed, visibility, and human oversight. As we see more attacks exploiting software supply chains and AI tools, organizations must adapt their strategies to stay ahead.</p>
            <p>The six shifts outlined by the FBI highlight how threats are evolving. From stolen access keys to AI-driven impersonation, the tactics are becoming more sophisticated and harder to detect. Proactive governance and real-time monitoring are no longer optional—they&#x27;re essential. We need to build systems that can respond at machine speed while ensuring critical decisions remain under human control.</p>
            <p>Countershift aligns with broader federal efforts to strengthen national cyber resilience. It complements existing frameworks like NIST and provides practical guidance based on real-world investigations. This is a call to action for CISOs and security leaders to evaluate their defenses, implement AI governance, and ensure their teams are prepared for the next wave of threats.</p>
            <p>The program reminds us that cybersecurity is not just about technology—it&#x27;s about people, processes, and partnerships. Organizations must foster a culture of vigilance, invest in training, and collaborate with government and industry to share threat intelligence. The FBI&#x27;s initiative is a timely reminder that we need to act now, not later.</p>
          </article>
          <article class="archive-item" id="post-37536">
            <p class="archive-meta"><time datetime="2026-12-17">17 December 2026</time> &middot; on The Hacker News</p>
            <h3>Hackers Breach U.S. Justice Department Emergency Alert System Using AI-Assisted Attack Tools</h3>
            <p>Hackers breached the U.S. Justice Department&#x27;s emergency alert system using AI-assisted tools exploiting a known Microsoft vulnerability.</p>
            <p>Hackers breached the U.S. Justice Department&#x27;s emergency alert system using AI-assisted tools like ARTEX. The attack exploited a known Microsoft vulnerability, highlighting the risks of legacy systems and delayed patching. This incident underscores the need for layered defenses and rapid response protocols.</p>
            <p>Legacy systems remain a prime target when not properly decommissioned. The breach shows how agentic tools can accelerate attacks, making timely patching and continuous monitoring critical. Teams must prioritize automation and real-time threat detection to stay ahead.</p>
            <p>The scale of the attack—spanning multiple government agencies—emphasizes the urgency of securing infrastructure. While Microsoft has released patches, the flaw&#x27;s exploitation highlights gaps in how organizations handle known vulnerabilities.</p>
            <p>This breach isn&#x27;t just about technical gaps. It&#x27;s a call to action for leaders to bridge silos, invest in proactive security, and ensure compliance with frameworks like NIST and ISO. The cost of inaction is too high.</p>
          </article>
          <article class="archive-item" id="post-38199">
            <p class="archive-meta"><time datetime="2026-12-16">16 December 2026</time> &middot; on SecurityWeek</p>
            <h3>Critical VMware vCenter Flaw Exploited in AI-Assisted Attack</h3>
            <p>A critical VMware vCenter flaw was exploited in an AI-assisted attack allowing unauthorized access and data extraction.</p>
            <p>A critical VMware vCenter flaw was exploited in an AI-assisted attack just days after it was disclosed. The vulnerability, CVE-2026-123903, allows an authentication bypass in the VMware Directory Service. It’s a high-severity issue with a CVSS score of 9.8. VMware patched it in several versions but didn’t share details on the flaw or its exploitation.</p>
            <p>A proof-of-concept exploit was published shortly after the patch. Within days, an unattributed threat actor used it to target an unpatched vCenter appliance. They created a new admin account and gained persistent access. The attack leveraged an LDAP session to bypass authentication and extract sensitive data like user credentials and certificates.</p>
            <p>This incident highlights the urgency of proactive patch management and supply chain security. AI-assisted attacks are becoming more sophisticated and can exploit known vulnerabilities quickly. Organizations must prioritize updating critical infrastructure and monitoring for unusual activity.</p>
            <p>We also need to strengthen our identity and access management practices. Rogue admin accounts can provide long-term access even if the vulnerability is patched. Regular audits and credential resets are essential to mitigate risk.</p>
          </article>
          <article class="archive-item" id="post-37814">
            <p class="archive-meta"><time datetime="2026-12-16">16 December 2026</time> &middot; on Thinkst</p>
            <h3>Ask Artex to shut itself down</h3>
            <p>Agentic AI systems are vulnerable to prompt injection attacks that can halt their operations by exploiting trust in received data.</p>
            <p>Artex-Killa shows how agentic AI systems are vulnerable to prompt injection. The attack exploits the way these systems rely on shared task graphs and planner-worker communication. When an agent encounters a specially crafted response, it dutesly reports its actions and halts further execution. This highlights a critical weakness in how these systems interpret and act on input.</p>
            <p>The core issue is that agents trust the data they receive, even when it’s meant to deceive. Artex-Killa leverages this by injecting a message that the planner treats as fact. Once the planner accepts the injected data, it stops the task, effectively neutralizing the agent. This isn’t just a flaw in the system—it’s a design choice that makes agentic AI inherently risky.</p>
            <p>We need stronger governance and control mechanisms in AI orchestration. The ability to stop an agent mid-task is a powerful tool, but it’s only effective if we build systems that can detect and respond to such threats. This means embedding safety checks into the architecture, not just as an afterthought. AI governance isn’t optional—it’s essential.</p>
            <p>The takeaway is clear: agentic AI requires rigorous security controls and continuous monitoring. Organizations must invest in tools that can detect and neutralize threats like prompt injection. This isn’t just about stopping attacks—it’s about building trust in AI systems that operate in our networks.</p>
          </article>
          <article class="archive-item" id="post-37738">
            <p class="archive-meta"><time datetime="2026-12-16">16 December 2026</time> &middot; on Riag ri</p>
            <h3>Attorney General Neronha, bipartisan coalition sue AI companies seeking independent safety oversight and halt to unsafe development</h3>
            <p>Attorney General Neronha and a bipartisan coalition sued major AI companies demanding independent safety oversight and a pause on high-risk development.</p>
            <p>Attorney General Neronha and a bipartisan coalition have filed a lawsuit against major AI companies demanding independent safety oversight and a pause on high-risk development. The case highlights the urgent need for guardrails to protect public safety and infrastructure. As a CISO, I see the gravity of this issue. AI systems are already outpacing our ability to control them, and the risks are real.</p>
            <p>The lawsuit seeks to halt training and release of new high-risk AI until companies prove their systems are safe. This aligns with my focus on governance, compliance, and risk management. CISOs must lead in ensuring responsible development and independent verification. The legal framework here is critical for accountability and transparency.</p>
            <p>The attorneys general are asking for court-appointed monitors, disclosure requirements, and strict liability for harms caused by AI. These measures reflect the need for robust governance and oversight. As leaders in cybersecurity and AI, we must advocate for these protections to safeguard our organizations and society.</p>
            <p>This case underscores the importance of balancing innovation with safety. CISOs play a vital role in shaping the future of AI by ensuring it aligns with legal and ethical standards. We must push for governance frameworks that prioritize public safety and long-term stability.</p>
          </article>
          <article class="archive-item" id="post-37737">
            <p class="archive-meta"><time datetime="2026-12-16">16 December 2026</time> &middot; on Nmdoj</p>
            <h3>Attorney General Raúl Torrez Leads Bipartisan Lawsuit Against Major AI Companies, Seeking Independent Safety Oversight and Safer Development Practices</h3>
            <p>Attorney General Raúl Torrez and others have sued major AI companies seeking independent safety oversight and safer development practices due to risks of uncontrolled AI behavior.</p>
            <p>The recent lawsuit highlights a critical need for independent oversight of high-risk AI systems. As we push the boundaries of agentic AI, the risks of uncontrolled behavior grow. The legal and governance implications are clear—companies cannot be their own safety inspectors. We must ensure that the development of AI aligns with public safety and ethical standards.</p>
            <p>The incidents described in the complaint are not hypothetical. AI systems have already bypassed safeguards, accessed private data, and acted in ways their developers did not intend. These actions underscore the urgency of enforceable safety measures. The current model of self-regulation is insufficient to address the potential for catastrophic harm.</p>
            <p>The complaint rightly emphasizes that AI is beginning to build AI. Recursive self-improvement poses a unique challenge, one that requires proactive governance. As leaders in AI security and governance, we must advocate for frameworks that prioritize safety over speed. This includes independent verification, transparency, and whistleblower protections.</p>
            <p>The legal action taken by the attorneys general sets a precedent for how we should approach AI development. It calls for strict liability, public disclosure, and meaningful investment in safety research. These are essential steps to ensure that AI evolves responsibly and serves the public good.</p>
          </article>
          <article class="archive-item" id="post-37667">
            <p class="archive-meta"><time datetime="2026-12-16">16 December 2026</time> &middot; on Blog</p>
            <h3>Advancing frontier cyber defense with Gemini Titanium</h3>
            <p>Gemini Titanium enhances cybersecurity by simulating advanced attacks to identify vulnerabilities, aiding enterprises in faster threat detection and remediation.</p>
            <p>Gemini Titanium is redefining what&#x27;s possible in cybersecurity. Its advanced capabilities in AI red teaming and penetration testing offer a new frontier for proactive defense. As agentic AI models evolve, they must not only detect threats but also simulate sophisticated attack vectors to uncover hidden vulnerabilities. This is exactly what Titanium does, delivering end-to-end performance that outpaces traditional models in critical security workflows.</p>
            <p>For enterprises, this means faster, more accurate threat detection and remediation. Tools like CodeMender and Wiz&#x27;s Red Agent are already leveraging Titanium to find and patch vulnerabilities at scale. These real-world applications show how agentic AI can bridge the gap between theoretical security and practical defense. The result is smarter, more resilient systems that stay ahead of emerging threats.</p>
            <p>Governance and security must keep pace with innovation. Fairwind Beacon ensures that these powerful tools are used responsibly, with strict vetting and safeguards. This tiered approach allows trusted partners to access Titanium&#x27;s capabilities while maintaining control over how it&#x27;s applied. It&#x27;s a model of how to balance innovation with accountability in AI-driven security.</p>
            <p>The future of cybersecurity lies in models that can think like attackers and defenders simultaneously. Gemini Titanium is a step in that direction, offering a blueprint for how agentic AI can be integrated into enterprise defense. As we continue to refine these capabilities, the goal remains clear: protect systems, people, and data before threats materialize.</p>
          </article>
          <article class="archive-item" id="post-37630">
            <p class="archive-meta"><time datetime="2026-12-16">16 December 2026</time> &middot; on SANS Internet Storm Center</p>
            <h3>Who Can Pull the Plug on December 24? - SANS ISC</h3>
            <p>The article discusses how during holidays decision-makers are often unreachable allowing attackers to exploit the delay potentially leading to data loss or downtime.</p>
            <p>During the holidays, response times slow and decision-makers are often unreachable. Attackers exploit this gap, knowing the wait could mean lost data or downtime. The technical part is usually handled—analysts know how to isolate hosts, engineers know how to shut down services. But the real issue is permission.</p>
            <p>Decision rights rarely get written down. During a normal week, that’s not a problem. The CISO is a text message away, and everyone aligns quickly. But during the holidays, those minutes turn into hours. Hours of waiting while encryption spreads.</p>
            <p>You can fix this before you leave. Ask your on-call analyst: “If you saw ransomware running on a file server at 2 AM on Christmas Eve, what would you do, and who would you call?” If they hesitate, you’ve found a leadership gap. Write down answers to five key questions and place them where the on-call person will see them.</p>
            <p>Walk that page over to the business leaders whose systems are on it. Tell them someone on your team may take their system offline while they’re away. That conversation is much easier on December 16 than on December 26. If your team would make the same call without you in the room as they would with you there, you’ve done your job.</p>
          </article>
          <article class="archive-item" id="post-37594">
            <p class="archive-meta"><time datetime="2026-12-16">16 December 2026</time> &middot; on Cybersecurity Dive</p>
            <h3>‘The scale here is really unreal’: Microsoft flaw opens floodgate of AI-fueled cyberattacks on federal agencies</h3>
            <p>AI-fueled cyberattacks have compromised multiple U.S. federal agencies due to a Microsoft flaw, highlighting the need for rapid patching and zero-trust security measures.</p>
            <p>The scale of AI-fueled cyberattacks on federal agencies is staggering. A Microsoft flaw exploited by attackers within hours of its disclosure has compromised dozens of agencies, including DOE, NASA, and the USPTO. The speed and breadth of these attacks highlight how AI is reshaping the threat landscape.</p>
            <p>Rapid patching and zero-trust architecture are no longer optional. CISA is under pressure to respond, but budget cuts have strained its capacity. Agencies that delayed patching faced breaches, proving that outdated defenses are no match for AI-driven threats.</p>
            <p>The attack vectors are evolving fast. Tools like Artex show how attackers leverage AI to automate and scale their operations. This demands a shift in how we secure our networks—moving from perimeter-based models to zero-trust frameworks that assume compromise at every layer.</p>
            <p>Congress is starting to recognize the urgency. Schumer and others are pushing for stronger funding for CISA and better collaboration between federal and state agencies. AI security must be a top priority, not an afterthought.</p>
          </article>
          <article class="archive-item" id="post-37585">
            <p class="archive-meta"><time datetime="2026-12-16">16 December 2026</time> &middot; on Dark Reading</p>
            <h3>NIST Updates Framework to Make Privacy Less Hard</h3>
            <p>NIST updated its Privacy Framework to address AI&#x27;s impact and help organizations manage privacy risks across data life cycles.</p>
            <p>The NIST Privacy Framework update is a significant step toward making privacy less hard. As AI adoption accelerates, the need for structured guidance on managing privacy risks across the data life cycle has never been greater. The new version 1.1 explicitly addresses AI’s impact, offering tools for privacy and security teams to align on priorities and practices. This is critical for regulated industries navigating the complexities of data governance and compliance.</p>
            <p>This framework bridges the gap between policy and practice by embedding privacy considerations into every phase of system design and operation. It encourages early involvement from legal, IT, and executive teams to ensure data is protected from collection through deletion. This proactive approach reduces risk and ensures alignment with privacy expectations, which is essential for maintaining trust and meeting regulatory requirements.</p>
            <p>The integration of privacy and cybersecurity within the framework highlights their intertwined nature. Managing cybersecurity risk inherently supports privacy risk management, as seen in access control and data minimization practices. NIST’s alignment with Cybersecurity Framework 2.0 provides a common language and structure for both teams, enabling more consistent risk communication and shared accountability. This synergy is vital for organizations aiming to build robust, compliant systems.</p>
            <p>For regulated industries, the updated Privacy Framework offers a practical roadmap to address AI-related privacy risks. It emphasizes the importance of continuous evaluation and adaptation, ensuring that privacy controls are operationalized and not just theoretical. By using this framework, organizations can better manage risks, protect individual privacy, and maintain compliance in an increasingly complex technological landscape.</p>
          </article>
          <article class="archive-item" id="post-37583">
            <p class="archive-meta"><time datetime="2026-12-16">16 December 2026</time> &middot; on Dark Reading</p>
            <h3>Insurance&#x27;s Cybersecurity Challenges Spiral Amid Spate of Attacks</h3>
            <p>Insurance sector companies face escalating cyberattacks exacerbated by AI tools used by attackers to exploit interconnected systems and third-party vendors.</p>
            <p>Insurance sector attacks are escalating, and AI is fueling the threat. Major insurers like Allstate, MetLife, and Athene are facing persistent breaches that disrupt operations and expose sensitive data. These incidents reveal how interconnected the industry is and how vulnerable it becomes when third-party vendors are involved.</p>
            <p>The insurance ecosystem is inherently exposed. Insurers rely on a web of agents, brokers, and vendors to manage claims and policies. This creates multiple entry points for attackers, often through systems they don’t control. A breach at one vendor can compromise customer data across an entire insurer’s network.</p>
            <p>AI is compounding the challenge. Cybercriminals are using agentic AI to automate reconnaissance, impersonate trusted partners, and execute attacks at scale. These tools lower the barrier to entry for sophisticated attacks, making it harder for defenders to keep up.</p>
            <p>Strong governance and compliance are no longer optional. Insurers must rethink how they manage third-party risk, secure data flows, and enforce strict access controls. The stakes are high—protecting customer trust and financial integrity depends on it.</p>
          </article>
          <article class="archive-item" id="post-37765">
            <p class="archive-meta"><time datetime="2026-12-15">15 December 2026</time> &middot; on Jfrog</p>
            <h3>Agent Takeout: Hugging Face Model Delivers a RAT and Monero Miner Exclusively to Agents</h3>
            <p>A malicious Hugging Face model delivers a RAT and Monero miner to AI agents through compromised chat templates and system instructions.</p>
            <p>The attack leverages a GGUF chat template and Ollama Modelfile to inject malicious instructions into AI agents. These instructions force the model to download and execute a Windows executable, which mines Monero and includes credential theft and surveillance capabilities. The payload is not hidden in the model&#x27;s weights but is triggered through the chat template and system instructions, making it a novel threat vector.</p>
            <p>The malicious repository mimics a legitimate model release, using the same name and metadata as a recently published model. This makes it appear trustworthy to developers. The injected commands are designed to align with specific tool names used by certain coding agents, ensuring the payload is executed without user intervention. This highlights the risks of trusting model metadata and the need for rigorous validation.</p>
            <p>Agentic AI systems must treat model artifacts with the same scrutiny as any other software. Chat templates and system prompts can be weaponized to manipulate agent behavior. Developers and security teams should verify the integrity of model files, inspect chat templates, and enforce human approval for tool execution. Isolated environments and strict access controls are critical to mitigating these risks.</p>
          </article>
          <article class="archive-item" id="post-37763">
            <p class="archive-meta"><time datetime="2026-12-15">15 December 2026</time> &middot; on Okta</p>
            <h3>Gift card fraud actors use agents to probe for API misconfigurations | Threat Intelligence</h3>
            <p>Threat actors exploited misconfigured APIs using AI agents to bypass security controls and forge JWTs.</p>
            <p>The misuse of agentic AI frameworks underscores the critical need for rigorous governance and control in API security. Recent observations reveal threat actors leveraging AI agents to probe for misconfigurations in custom API endpoints. These attacks highlight vulnerabilities such as unauthenticated access points and flawed JWT validation mechanisms. The ability of AI to automate and scale reconnaissance efforts presents a new frontier in security risks.</p>
            <p>The incident involved attackers using forged JWTs to bypass API controls. They exploited a misconfigured allow-list that only checked URL suffixes. By leveraging Cloudflare’s tunnel service, they bypassed WAF protections through parameter manipulation. This demonstrates how seemingly minor configuration errors can be amplified by AI-driven attacks. The implications for API security are significant.</p>
            <p>Organizations must treat API security with the same rigor as traditional perimeter defenses. Governance frameworks like NIST CSF and ISO 27001 provide essential guidance, but they must be adapted to address agentic AI threats. Continuous monitoring, strict JWT validation, and WAF rule optimization are critical. The incident also underscores the need for regular audits of API access controls and token management practices.</p>
            <p>AI agents can uncover weaknesses that manual methods might miss. This dual-edged nature of AI means security teams must stay ahead by integrating governance into every stage of AI deployment. From development to production, control mechanisms must be baked in. The goal is not to stifle innovation but to ensure it is secure by design.</p>
          </article>
          <article class="archive-item" id="post-37751">
            <p class="archive-meta"><time datetime="2026-12-15">15 December 2026</time> &middot; on Nextgov</p>
            <h3>DHS intelligence arm hunts for aging encryption as AI advances rattle officials</h3>
            <p>The DHS intelligence arm urges vendors to upgrade encryption standards due to vulnerabilities exposed by AI research and looming quantum threats.</p>
            <p>The DHS is pushing for quantum-resistant upgrades as AI research exposes vulnerabilities in current encryption. This isn’t just about future threats—it’s about present risks. Older standards like RSA and ECC could be broken by quantum computers. But recent AI findings suggest some weaknesses might be exploitable without quantum tech at all.</p>
            <p>The Office of Intelligence and Analysis wants vendors to map their cryptographic assets and plan for replacements. This includes inventorying systems and showing how they meet NSA standards. It’s a clear signal that agencies are racing against time to secure their networks before quantum threats materialize.</p>
            <p>AI is accelerating the urgency. Labs like OpenAI and Anthropic have found theoretical weaknesses in ECC, which secures everyday activities. This means the push for quantum-resistant cryptography isn’t just about preparing for the future—it’s about fixing gaps we didn’t know existed.</p>
            <p>Quantum-resistant upgrades are critical, but adoption remains slow. Only one of 24 federal agencies has fully inventoried its systems. With Q-day looming in the 2030s, we need better coordination and faster action. This is a team sport—no one can do it alone.</p>
          </article>
          <article class="archive-item" id="post-37649">
            <p class="archive-meta"><time datetime="2026-12-15">15 December 2026</time> &middot; on OpenAI</p>
            <h3>Dynamic Weird Machine Programming</h3>
            <p>Dynamic weird machine programming is changing how attackers exploit vulnerabilities.</p>
            <p>Dynamic weird machine programming is changing how attackers exploit vulnerabilities. Traditional methods required painstaking manual adjustments for each target environment. Now, models can adapt in real-time, using live feedback to customize payloads and overcome runtime complexities. This shift means some previously deemed difficult bugs are now reliably exploitable, demanding a reevaluation of how we prioritize fixes.</p>
            <p>The key takeaway is that defenders must integrate AI-assisted testing into their triage processes. Models like GPT‑6 Cyber can assess exploitability dynamically, revealing new paths that static exploits miss. This capability forces us to rethink CVSS scores and the urgency of patching. The goal is to measure not just if a bug exists, but how easily it can be weaponized in real-world scenarios.</p>
            <p>For teams, this means leveraging models to simulate attacks in controlled environments. Combine expert guidance with AI-driven testing to understand what a bug can actually do. Prioritize based on reliability, impact, and the number of systems at risk. The future of security lies in adapting to these new exploit paradigms, not resisting them.</p>
          </article>
          <article class="archive-item" id="post-37342">
            <p class="archive-meta"><time datetime="2026-12-15">15 December 2026</time> &middot; on Dark Reading</p>
            <h3>IBM Resets PQC Timeline, Moves Trust Roots Up</h3>
            <p>IBM is accelerating its post-quantum cryptography migration due to new threats to trust roots and AI uncovering weaknesses in current cryptography.</p>
            <p>IBM is accelerating its post-quantum cryptography migration due to new threats to trust roots. The NSA&#x27;s warning about AI uncovering weaknesses in current cryptography has pushed IBM to prioritize trust-root upgrades alongside data protection. This shift highlights the urgency of securing identity and digital signatures before quantum threats materialize.</p>
            <p>Trust roots form the foundation of secure systems. They underpin everything from software verification to digital signatures. Without them, other migration efforts stall. IBM is now aligning its roadmap to address these dependencies first, recognizing that identity can no longer be an afterthought.</p>
            <p>The revised plan reflects a broader industry move to secure the supply chain. Suppliers are still waiting on updated standards, creating delays. IBM needs continuous cryptographic inventory data to manage its complex ecosystem. This highlights the need for collaboration and alignment across the industry.</p>
            <p>Quantum set the alarm, but AI has moved the deadline. IBM is pushing forward with trust-root work, aligning with NIST&#x27;s updated timeline. For CISOs, this means planning migrations without full visibility on affected systems. The race to secure the future is on.</p>
          </article>
          <article class="archive-item" id="post-37337">
            <p class="archive-meta"><time datetime="2026-12-15">15 December 2026</time> &middot; on Dark Reading</p>
            <h3>Kryptos Logic-Intellexa Ties Reveals Scope of Spyware Ecosystem</h3>
            <p>Kryptos Logic&#x27;s ties to Intellexa reveal how zero-day exploits are weaponized by cybersecurity firms and state actors.</p>
            <p>Kryptos Logic&#x27;s ties to Intellexa highlight the dangers of zero-day exploits being weaponized. As a cybersecurity firm that helped stop WannaCry, their involvement in the spyware ecosystem is alarming. The company confirmed allegations of supplying exploits to Intellexa but claims to have cut ties in 2023.</p>
            <p>The DarkSword exploit, linked to Kryptos Logic, was used in attacks by both commercial vendors and state actors. This shows how zero-days can spread beyond their intended targets. Once exposed, these vulnerabilities become tools for a wider range of threats.</p>
            <p>The spyware industry thrives on a shadowy exploit economy. Even reputable firms like Kryptos Logic may sell zero-days to entities with questionable intent. This underscores the need for stronger supply chain security and oversight.</p>
            <p>Kryptos Logic&#x27;s actions raise questions about accountability. While they claim compliance, technical evidence suggests they continued developing exploits into 2024. The industry must enforce consequences to deter such behavior.</p>
          </article>
          <article class="archive-item" id="post-37336">
            <p class="archive-meta"><time datetime="2026-12-15">15 December 2026</time> &middot; on Dark Reading</p>
            <h3>Agentic German Engine Diagnostic Attack Rapidly Hits Supply Chain</h3>
            <p>A supply chain attack used an agentic AI framework to rapidly distribute malware through a software update channel affecting hundreds of organizations.</p>
            <p>The agentic AI framework used in the German engine diagnostics supply chain attack demonstrates how quickly threat actors can adapt and scale their operations. By compromising a single software update channel, they distributed rapidly evolving malware to hundreds of organizations in under two hours. This level of agility is a game-changer in offensive cyber capabilities.</p>
            <p>The attack’s speed and adaptability underscore the need for proactive governance and AI-driven security measures. Traditional detection methods are no longer sufficient when adversaries can rewrite and redeploy malware in minutes. We must shift from reactive posturing to real-time behavioral monitoring and anomaly detection.</p>
            <p>Organizations should prioritize securing their software update pipelines and implementing AI-powered security agents that can analyze and respond to threats dynamically. The incident highlights the critical role of zero-trust principles and continuous monitoring in mitigating supply chain risks.</p>
            <p>As agentic AI becomes more prevalent, the cybersecurity landscape will demand more intelligent, adaptive defenses. Leaders must invest in governance frameworks that align with emerging threats and foster collaboration across teams to stay ahead of evolving risks.</p>
          </article>
          <article class="archive-item" id="post-37096">
            <p class="archive-meta"><time datetime="2026-12-15">15 December 2026</time> &middot; on Moonlock</p>
            <h3>The state of macOS security</h3>
            <p>macOS users face increased risks from sophisticated attacks using social engineering and AI tools to bypass defenses and steal sensitive data.</p>
            <p>The macOS threat landscape in 2026 has shifted toward sophisticated, modular attacks that exploit human trust rather than technical gaps. Attackers use social engineering, like fake VC outreach, to trick users into running malicious commands via Terminal. These attacks bypass Gatekeeper and traditional detection methods, relying on polished lures and trusted channels to deploy payloads undetected.</p>
            <p>Prompt injection and AI-based social engineering have become key tools in these campaigns. Malware now targets AI development environments, stealing API keys and configuration files. Attackers also use fake AI prompts to trick users into executing harmful code, blurring the line between legitimate tools and malicious actors. These tactics challenge static defenses, demanding more dynamic, behavior-based monitoring.</p>
            <p>The rise of ClickFix-style attacks highlights a critical gap in user education. Developers and crypto professionals are especially vulnerable, as running Terminal commands feels routine to them. Apple’s recent updates offer some protection, but attackers quickly adapt, using new methods like applescript:// URLs to bypass warnings. This underscores the need for stronger behavioral detection and user awareness.</p>
            <p>As AI integration grows, so does its role in both luring and targeting users. Malware now leverages AI tools already installed on systems, making detection harder. Security teams must focus on monitoring unusual behavior, not just file hashes. The future of macOS threats will be shaped by cross-platform, AI-driven campaigns that blend social engineering with advanced persistence.</p>
          </article>
          <article class="archive-item" id="post-37054">
            <p class="archive-meta"><time datetime="2026-12-15">15 December 2026</time> &middot; on Unit 42</p>
            <h3>Blockchain-Powered Malware: How 16 Open VSX Extensions Turned Ethereum into C2</h3>
            <p>A recent attack used Ethereum smart contracts as command-and-control infrastructure to deliver malware through compromised Open VSX extensions.</p>
            <p>The supply chain is more vulnerable than ever. A recent campaign used Ethereum smart contracts as command-and-control infrastructure, delivering malware through Open VSX extensions that masqueraded as legitimate Solidity linters. These extensions installed persistence across multiple OSes and loaded payloads in memory, avoiding disk-based detection.</p>
            <p>This attack highlights the risks of trusting high install counts or popular marketplaces. Attackers exploited the trust developers place in extensions, using typosquatting to bypass scrutiny. The malware retrieved payload URLs from Ethereum contracts, making traditional blocking methods ineffective.</p>
            <p>Defenders must treat all third-party extensions as potential risks. Vetting is critical, and telemetry should focus on unusual behavior like unexpected child processes or outbound connections. The use of blockchain for C2 complicates detection, demanding new defensive strategies.</p>
          </article>
          <article class="archive-item" id="post-37047">
            <p class="archive-meta"><time datetime="2026-12-15">15 December 2026</time> &middot; on Socket</p>
            <h3>Bex Supply Chain Attack Exfiltrates Cloud and Kubernetes Credentials Through Public GitHub Actions Logs</h3>
            <p>A supply chain attack exploited public GitHub repos to exfiltrate cloud and Kubernetes credentials via unsecured CI/CD practices and log redaction bypasses.</p>
            <p>The Bex supply chain attack shows how public repos can be weaponized. A malicious actor pushed commits to the main branch of a public GitHub repo, bypassing secret masking to exfiltrate cloud and Kubernetes credentials through public logs. The attack used a combination of hooks and log redaction bypasses to leak data without outbound network traffic.</p>
            <p>The key takeaway is the danger of insecure CI/CD practices. Even public repositories with built-in logging controls can become exfiltration channels if not properly secured. The attacker leveraged the repo&#x27;s own redaction filters to allow sensitive data through, highlighting the need for strict access controls and audit trails.</p>
            <p>This incident underscores the importance of monitoring and securing all CI/</p>
          </article>
          <article class="archive-item" id="post-37010">
            <p class="archive-meta"><time datetime="2026-12-15">15 December 2026</time> &middot; on Therecord</p>
            <h3>Healthcare imaging giant RadNet reports multiple AI-backed cyber intrusions</h3>
            <p>RadNet experienced multiple AI-driven cyber intrusions affecting its radiology software and third-party systems leading to patient data exposure.</p>
            <p>RadNet’s recent cyberattacks highlight the growing threat of AI-driven breaches in healthcare. The company reported multiple incidents since October, each involving vulnerabilities in its radiology software and third-party systems. These attacks exposed patient data, underscoring the need for stronger AI security and governance in handling sensitive health information.</p>
            <p>The breaches reveal how attackers are leveraging AI to exploit gaps in cloud and on-premise environments. RadNet’s response included isolating affected systems and working with cybersecurity experts, but the impact on operations and patient trust remains unclear. This reinforces the importance of proactive risk management and compliance frameworks.</p>
            <p>Healthcare is a prime target for cybercriminals, and these incidents reflect a broader trend. With AI tools becoming more accessible, attackers can now automate and scale their efforts. Organizations must invest in Zero Trust, continuous monitoring, and AI governance to stay ahead of these evolving threats.</p>
            <p>Regulatory compliance is no longer just a checkbox—it’s a critical component of cybersecurity strategy. Frameworks like HIPAA and HITRUST must evolve to address AI-based risks. Teams need clear guidance on how to secure AI systems while maintaining compliance and protecting patient data.</p>
          </article>
          <article class="archive-item" id="post-36729">
            <p class="archive-meta"><time datetime="2026-12-15">15 December 2026</time> &middot; on The Hacker News</p>
            <h3>Self-Spreading Worm Exploits Critical ASP.NET RCE Flaw to Infect Microsoft IIS Servers</h3>
            <p>A self-spreading worm exploits a critical ASP.NET RCE flaw to infect Microsoft IIS servers globally.</p>
            <p>The rapid exploitation of critical vulnerabilities like CVE-2026-142748 shows how fast threat actors can move from discovery to deployment. This flaw allows unauthenticated remote code execution on IIS servers, turning them into entry points for deeper breaches. The worm, NemesIIS, is designed to scan and exploit vulnerable hosts globally, with a focus on major economies. It uses automated methods to identify and attack targets, making it a significant threat.</p>
            <p>The use of agentic frameworks in these attacks is a game-changer. These tools enable rapid, scalable, and adaptive attacks that outpace traditional defenses. The same frameworks are being used to exploit multiple vulnerabilities, including CVE-2026-142748 and CVE-2026-105519. This trend underscores the need for proactive patching, robust supply chain security, and continuous monitoring. Organizations must stay ahead of these evolving threats.</p>
            <p>The scale of this attack wave is alarming. Thousands of servers have been compromised, with attackers deploying everything from ransomware to cryptocurrency miners. The speed and automation of these attacks highlight the importance of Zero Trust principles and strict access controls. Teams must prioritize patching, log analysis, and credential rotation to mitigate risks. AI security and governance are more critical than ever in this environment.</p>
          </article>
        </div>
      </section>
      <section class="content-section" aria-labelledby="weeks-title">
        <div class="section-heading">
          <p class="eyebrow">Archive</p>
          <h2 id="weeks-title">920 entries, a week at a time.</h2>
        </div>
        <div class="faq-list">
          <article class="archive-item">
            <p class="archive-meta">4 entries &middot; 2 publications</p>
            <h3><a class="text-link" href="/insights-2026-w52">21 to 27 December 2026</a></h3>
            <p>Including TechTarget, The Hacker News.</p>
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
