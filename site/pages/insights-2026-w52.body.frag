      <section class="page-hero" aria-labelledby="page-title">
        <div class="page-hero-inner">
          <p class="eyebrow">Insights archive</p>
          <h1 id="page-title">21 to 27 December 2026.</h1>
          <p class="page-lead">
            4 short takes on what we read that week, newest first. Each one shows the article's own date where its publisher gave one, and credits the publication that reported it.
          </p>
          <p><a class="text-link" href="/insights">Back to all Insights</a></p>
        </div>
      </section>
      <section class="content-section" aria-labelledby="archive-title">
        <div class="section-heading">
          <p class="eyebrow">21 to 27 December 2026</p>
          <h2 id="archive-title">What we read, and what it meant.</h2>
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
          <article class="archive-item" id="post-38463">
            <p class="archive-meta"><time datetime="2026-12-18">18 December 2026</time> &middot; on TechTarget</p>
            <h3>Australian cyberattacks prompt calls to put security before uptime</h3>
            <p>Australian cyberattacks are prompting organizations to prioritize security over uptime by implementing proactive measures that may involve temporary service disruptions.</p>
            <p>Australian cyberattacks are forcing a hard choice: security over uptime. Companies are being urged to prioritize cyber resilience, even if it means temporarily taking services offline. This is no longer a theoretical debate but a reality for many organizations, including major retailers and government entities. The balance between operational continuity and proactive defense is shifting, and CISOs must lead this transformation.</p>
            <p>Uptime has long been king, but the sophistication of modern threats demands a new mindset. Security teams are now weighing the short-term disruption of preemptive downtime against the long-term cost of unplanned outages. Microsoft and global regulators are calling for faster patching, often within 24 hours, rather than waiting for off-peak windows. This reflects a broader shift toward prioritizing security in real time.</p>
            <p>The economic impact of these decisions can be severe. Woolworths, for example, faced a multi-year outage after a cyberattack, with ripple effects across its supply chain. Yet, some organizations are embracing planned shutdowns as a calculated risk. Kiteworks recently took systems offline to patch a critical vulnerability, avoiding potential compromise. This shows that proactive measures, when executed with precision, can mitigate greater damage.</p>
            <p>For CISOs, the challenge is to build teams and processes that can handle both the urgency of security and the need for operational stability. Fire drills and risk-based decision-making are essential. As threats evolve, so must our approach to defending the business. The goal is not to eliminate downtime entirely but to ensure it’s a strategic choice, not a reactive one.</p>
          </article>
        </div>
      </section>
