      <section class="page-hero" aria-labelledby="page-title">
        <div class="page-hero-inner">
          <p class="eyebrow">Insights archive</p>
          <h1 id="page-title">7 to 13 December 2026.</h1>
          <p class="page-lead">
            6 short takes on what we read that week, newest first. Each one shows the article's own date where its publisher gave one, and credits the publication that reported it.
          </p>
          <p><a class="text-link" href="/insights">Back to all Insights</a></p>
        </div>
      </section>
      <section class="content-section" aria-labelledby="archive-title">
        <div class="section-heading">
          <p class="eyebrow">7 to 13 December 2026</p>
          <h2 id="archive-title">What we read, and what it meant.</h2>
        </div>
        <div class="faq-list">
          <article class="archive-item" id="post-34482">
            <p class="archive-meta"><time datetime="2026-12-04">4 December 2026</time> &middot; on Openmeasures</p>
            <h3>Increased AI Usage in Dark Web Markets Appears to Be Eroding Buyer Confidence</h3>
            <p>Buyers in dark web markets are losing trust as AI adoption increases, raising concerns about authenticity, security, and governance.</p>
            <p>Increased AI use in dark web markets is creating friction for buyers. As more sellers adopt AI to automate listings and customer interactions, trust is eroding. Users are questioning the authenticity of automated reviews and the security of AI-generated marketplaces. This shift highlights a growing challenge in these illicit ecosystems.</p>
            <p>Buyers are now more cautious. They’re skeptical of AI-driven content that mimics human reviews and worry about the security of transactions on platforms built with minimal oversight. One user noted, “How can I trust a market to be secure, if they market with posts written entirely by AI?” This sentiment reflects a broader concern about the reliability of AI-generated content in these spaces.</p>
            <p>The implications stretch beyond trust. AI tools used to build dark web sites may introduce vulnerabilities. Without proper checks, these platforms could expose users to risks, including law enforcement scrutiny. As AI becomes more integrated, the need for robust governance and security practices grows.</p>
            <p>This trend underscores the importance of AI security and governance. Whether in regulated industries or illicit markets, the same principles apply: transparency, accountability, and risk mitigation. As we monitor these spaces, we must also rethink how we secure and govern AI-driven systems.</p>
          </article>
          <article class="archive-item" id="post-34430">
            <p class="archive-meta"><time datetime="2026-12-04">4 December 2026</time> &middot; on Unmitigatedrisk</p>
            <h3>Why your CA is about to have a busy December</h3>
            <p>Chrome will phase out P-256 certificates by March 2027 requiring CAs to transition to P-384 or RSA to maintain cryptographic resilience.</p>
            <p>Chrome’s decision to phase out P-256 certificates by March 2027 is a clear signal that the web is moving to stronger classical algorithms. This isn’t just about key size it’s about cryptographic resilience in the face of emerging threats. The move affects nearly a quarter of all unexpired certificates on the web and forces CAs to switch to P-384 or RSA before a critical deadline. It’s a practical step toward post-quantum readiness, even if the exact nature of the risk remains undisclosed.</p>
            <p>The implications for supply chain security are significant. CAs with P-256 issuing certificates must transition to alternative chains, often involving new hardware security modules and audited key ceremonies. This is a test of preparedness for the broader shift to post-quantum cryptography. The NSA’s push for faster migration underscores the urgency, even if the specifics of the threat aren’t fully shared.</p>
            <p>For operators, the key is to ensure your certificate chain is up to date. If your CA is handling renewals, you’ll likely be fine. But if you’re managing certificates manually or relying on pinned intermediates, now is the time to check. This is a reminder that cryptographic practices are evolving rapidly, and staying ahead of the curve is essential for maintaining trust and security.</p>
          </article>
          <article class="archive-item" id="post-34417">
            <p class="archive-meta"><time datetime="2026-12-04">4 December 2026</time> &middot; on Risky</p>
            <h3>Risky Bulletin: AI labs broke P256 cryptography—because tech firms are rushing to drop it</h3>
            <p>AI labs identified a critical weakness in P-256 cryptography prompting tech firms to rapidly phase it out as they transition to post-quantum algorithms.</p>
            <p>The shift away from P-256 cryptography is accelerating. AI labs like Anthropic and OpenAI found a critical weakness in ECDSA P-256, prompting tech firms to rapidly phase it out. This isn&#x27;t just a technical change—it&#x27;s a signal that the future of security is post-quantum. The NSA&#x27;s advisory and the swift actions by Chrome, Mozilla, and Cloudflare show how urgent this transition is.</p>
            <p>The implications for supply chain security are clear. P-256 is still widely used, but its deprecation timeline is tight. Certificate authorities are facing a deadline to stop issuing TLS certs with ECDSA 256-bit keys. This creates a ripple effect across industries, from cloud providers to financial institutions. It’s a wake-up call for teams to evaluate their cryptographic dependencies and plan for a smooth migration.</p>
            <p>Organizations must act now. Moving to PQC algorithms isn&#x27;t just about staying ahead of quantum threats—it&#x27;s about securing the infrastructure that supports modern digital operations. Teams need to collaborate across security, operations, and development to ensure compliance and resilience. The lessons here are practical: prioritize transparency, plan for the unexpected, and lead with urgency.</p>
          </article>
          <article class="archive-item" id="post-34523">
            <p class="archive-meta"><time datetime="2026-12-03">3 December 2026</time> &middot; on F5</p>
            <h3>F5 to acquire AI agent security leader Zenity</h3>
            <p>F5&#x27;s acquisition of Zenity aims to enhance AI security by integrating intent-based control across the AI workflow to manage autonomous agent behavior.</p>
            <p>F5&#x27;s acquisition of Zenity marks a clear step toward securing agentic AI. Agents act autonomously, which means their behavior can diverge from original intent. This creates new risks that traditional security tools can&#x27;t address. Zenity&#x27;s intent-based approach learns what each agent is meant to do and enforces boundaries dynamically. F5 can now extend that control across the entire AI workflow, from user input to final output.</p>
            <p>This integration is critical for governance and audit. Enterprises need to understand not just what agents do, but why they do it. Zenity’s behavioral models provide context, while F5’s platform ensures control at every stage. Together, they offer a way to protect against unintended actions without stifling innovation. The result is a more secure and compliant AI environment.</p>
            <p>The move also highlights the growing importance of intent in AI security. Traditional rules are too rigid for agents that evolve in real time. Zenity’s approach aligns with frameworks like NIST CSF and ISO 27001, which emphasize risk management and continuous monitoring. This acquisition positions F5 as a leader in securing the next generation of applications.</p>
          </article>
          <article class="archive-item" id="post-34434">
            <p class="archive-meta"><time datetime="2026-12-03">3 December 2026</time> &middot; on Xda Developers</p>
            <h3>Google rushed to replace its P-256 signing key in Chrome 11 days before the NSA&#x27;s AI cryptography warning</h3>
            <p>Google updated Chrome to use hybrid signatures combining post-quantum ML-DSA-44 with ECDSA P-256 due to urgent cryptographic modernization needs.</p>
            <p>Google&#x27;s sudden shift to hybrid signatures in Chrome&#x27;s remote configuration, combining post-quantum ML-DSA-44 with ECDSA P-256, underscores the urgency of cryptographic modernization in enterprise environments. The move, pushed through multiple release channels in under 24 hours, highlights the need for proactive updates to avoid reliance on vulnerable algorithms. This is not just about security but about supply chain resilience and the broader implications of cryptographic trust.</p>
            <p>The transition to hybrid signing, which permanently distrusts the old P-256 key once a hybrid-signed seed is accepted, signals a one-way migration. This approach ensures that even if a key is compromised, the system remains protected. It also demonstrates the complexity of updating legacy systems, especially when the stakes involve the security of remote configuration mechanisms that affect millions of users.</p>
            <p>The timing of this change, just days after the NSA and CISA urged a faster shift to post-quantum cryptography, raises questions about the broader context. While no direct link has been made, the speed and scale of the rollout suggest a high level of concern. Enterprises must take this as a call to action, not just for compliance but for safeguarding their infrastructure against emerging threats.</p>
          </article>
          <article class="archive-item" id="post-34514">
            <p class="archive-meta"><time datetime="2026-11-30">30 November 2026</time> &middot; on Orca</p>
            <h3>composer2shell: The PHP Package Manager can get you Hacked (CVSS 8.8)</h3>
            <p>A vulnerability in Composer allows attackers to execute arbitrary code by tricking users into listing packages, posing a critical supply chain risk.</p>
            <p>composer2shell is a high-severity code execution flaw in Composer that lets attackers run arbitrary code by tricking a user into listing packages in a malicious project. Even a simple command like composer show can trigger the issue. This is a critical supply chain risk because CI/CD pipelines that run Composer on untrusted code can be compromised, exposing secrets and allowing unauthorized actions.</p>
            <p>The vulnerability stems from how Composer processes the installed.php file. An attacker can craft a project that bypasses safety checks, leading to code execution with the user’s permissions. This isn’t just about outdated software—it’s about how we handle untrusted inputs in our workflows.</p>
            <p>The fix is straightforward: upgrade to Composer 2.11.3 or 2.2.33 and review CI/CD pipelines that run Composer on pull requests from forks. Many runners still ship vulnerable versions, so self-update is key. Treat untrusted projects as untrusted code and limit what CI can access.</p>
          </article>
        </div>
      </section>
