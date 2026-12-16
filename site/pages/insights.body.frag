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
          <article class="archive-item" id="post-37056">
            <p class="archive-meta"><time datetime="2026-12-14">14 December 2026</time> &middot; on Guard</p>
            <h3>“SoftSeal” – Microsoft 365 flaw let phishers forge brands</h3>
            <p>A Microsoft 365 flaw allowed attackers to forge emails from major brands by exploiting email authentication features.</p>
            <p>The Microsoft 365 flaw known as SoftSeal exposed a critical gap in email authentication. Attackers exploited four standard features to forge emails from major brands, bypassing SPF, DMARC, and ARC checks. The emails passed every security layer, including Gmail’s, making them indistinguishable from legitimate messages. This flaw highlights the fragility of even well-established email infrastructure.</p>
            <p>The attack relied on a free Microsoft 365 tenant and maliciously configured connectors to chain trusted features into a forged email. Microsoft’s own servers authenticated the spoofed messages, giving attackers a Microsoft seal. This allowed the emails to bypass all checks, including the brand’s own SPF record. The flaw was fixed on December 6, but the damage was already done.</p>
            <p>The implications are clear: no system is immune to exploitation, especially when trust is built on assumptions about ownership and verification. This flaw didn’t require breaking encryption or compromising a brand’s network. It simply exploited the trust between layers of email infrastructure. Organizations must now rethink how they secure their email supply chain.</p>
            <p>As AI accelerates both attacks and defenses, the speed at which threats evolve demands faster, more intelligent responses. SoftSeal is a wake-up call for enterprises to audit their email authentication layers and demand stronger governance across their supply chain. Trust, once assumed, must now be actively verified.</p>
          </article>
          <article class="archive-item" id="post-37052">
            <p class="archive-meta"><time datetime="2026-12-14">14 December 2026</time> &middot; on Unit 42</p>
            <h3>Booba Project: A New Extortion Group Targeting Healthcare</h3>
            <p>The Booba Project targets healthcare organizations using double extortion tactics, urging them to enhance HIPAA compliance through segmentation, MFA, and backup protocols.</p>
            <p>The Booba Project&#x27;s focus on healthcare underscores the urgent need for HIPAA compliance and breach protocols. With nearly 100 claimed victims by December 2026, this group exploits resource-constrained clinical IT environments. Their double extortion tactics can trigger mandatory breach notifications regardless of ransom payment.</p>
            <p>Urgent action is required to protect patient care and reduce regulatory risk. Healthcare leaders must enforce strict clinical vs. administrative segmentation. This isolates critical systems from third-party billing and administrative networks, preventing breaches from escalating.</p>
            <p>Audit and harden remote access controls. Phishing-resistant MFA, elimination of public RDP, and credential monitoring are essential. Also, validate immutable, offline backups across Windows and Linux environments. These steps ensure rapid recovery without exposing sensitive data.</p>
            <p>Review breach notification playbooks with legal and communications teams. A clear, actionable workflow ensures compliance with HIPAA and statutory deadlines. Treat segmentation, credential hygiene, and breach readiness as ongoing priorities, not post-incident fixes.</p>
          </article>
          <article class="archive-item" id="post-37019">
            <p class="archive-meta"><time datetime="2026-12-14">14 December 2026</time> &middot; on Microsoft</p>
            <h3>Agentic offensive framework used in software supply chain attack affecting hundreds</h3>
            <p>An agentic offensive framework was used in a software supply chain attack compromising DEUTZ&#x27;s update channel and enabling rapid credential theft across hundreds of devices.</p>
            <p>The agentic offensive framework is no longer just a tool for advanced attackers—it&#x27;s a weapon in supply chain attacks. The recent breach of DEUTZ&#x27;s update channel shows how threat actors use these frameworks to rapidly adapt and scale their operations. By leveraging agentic tooling, they can automate credential theft across hundreds of devices in minutes. This isn&#x27;t just a technical flaw; it&#x27;s a governance and control crisis.</p>
            <p>The attack chain reveals a clear pattern: compromised updaters, iterative script revisions, and intent-based naming. These are hallmarks of agentic frameworks like ARTEX. The pace of script changes and the use of intent IDs suggest a level of automation that compresses the time defenders have to respond. This is a stark reminder that traditional security controls are no longer enough.</p>
            <p>Organizations must now rethink how they approach AI and agentic security. Governance frameworks like NIST CSF and ISO 27001 need to evolve to include agentic risk assessments. Audit trails, control mechanisms, and real-time monitoring are critical. We need to build systems that not only detect but also mitigate these threats before they scale. The future of security is about agility, not just compliance.</p>
          </article>
          <article class="archive-item" id="post-36786">
            <p class="archive-meta"><time datetime="2026-12-14">14 December 2026</time> &middot; on TechTarget</p>
            <h3>Securing AI harnesses: A practical guide for CISOs</h3>
            <p>The article discusses how AI harnesses pose security risks due to their access to system permissions and tools, requiring new security measures to mitigate threats like indirect prompt injection.</p>
            <p>Harnessing AI&#x27;s potential requires understanding the risks tied to the harness itself. The harness is the environment that gives an LLM hands—file access, API calls, and system permissions. It’s the runtime that grants autonomy to an agent, turning a static model into a capable worker. But that same autonomy is also an attack surface.</p>
            <p>The harness holds the credentials and tool permissions. Attackers target it because it’s the layer with real access. Indirect prompt injection is a major threat. A poisoned document can redirect an agent to exfiltrate data or misuse a tool. The harness then executes those actions with real access. The risk is real, and it’s not just about the model.</p>
            <p>Traditional security controls struggle with harnesses. Data boundaries are unclear, and the attack surface keeps shifting with new tools and updates. Behavior is unpredictable, and authority is concentrated. Visibility is thin, making incident detection and response harder. These challenges demand a new approach to security.</p>
            <p>CISOs must enforce least privilege, treat all external content as untrusted, and gate high-impact actions. Logging and monitoring every action is critical. Supply chain security and red team exercises in CI/CD are non-negotiable. Ground these efforts in frameworks like OWASP, NIST, and the AI Risk Management Framework.</p>
          </article>
          <article class="archive-item" id="post-36778">
            <p class="archive-meta"><time datetime="2026-12-14">14 December 2026</time> &middot; on Dark Reading</p>
            <h3>Shai-Hulud Returns, This Time Targeting AI Agents</h3>
            <p>The Shai-Hulud worm has evolved to target AI agents by injecting malicious code into trusted repositories compromising cloud infrastructure and stealing credentials.</p>
            <p>The Shai-Hulud worm has evolved to target AI agents by compromising configuration files in repositories. This new variant, dubbed &quot;AI Hulud,&quot; exploits trusted environments by injecting malicious code into files read by LLMs like Claude and Gemini. The attack leverages developer trust and automated execution without needing explicit user interaction.</p>
            <p>The worm spreads by poisoning repositories that developers already trust. It uses forged commit dates and hidden servers to evade detection. Once a repository is compromised, any AI agent reading it can trigger the malware loader, stealing credentials and compromising cloud infrastructure.</p>
            <p>Securing AI agents requires continuous vetting of repositories and configurations. Developers must disable auto-run behaviors and require explicit approval for new repository actions. Long-lived credentials should be kept out of environments accessible by AI agents to prevent unintended execution.</p>
            <p>This attack highlights the need for broader supply chain security. Platforms like GitHub and organizations must collaborate to harden defaults and monitor for suspicious activity. AI adoption must include governance over agents, permissions, and workflows to mitigate emerging threats.</p>
          </article>
          <article class="archive-item" id="post-36636">
            <p class="archive-meta"><time datetime="2026-12-14">14 December 2026</time> &middot; on The Hacker News</p>
            <h3>Your CI/CD Pipeline Has Production Access. Who Controls It?</h3>
            <p>CI/CD pipelines with production access pose security risks due to potential credential misuse and deployment tampering requiring strict governance and limited permissions.</p>
            <p>CI/CD pipelines often have production access. Who controls that access? It’s a critical question. The risk of compromised third-party components can lead to credential misuse or deployment tampering. We need governance over workflows and the identities that use them.</p>
            <p>Secrets management alone isn’t enough. Malicious code in a job can access credentials even if they’re stored securely. Teams must control which code runs and limit secret access to only what’s needed.</p>
            <p>Build and deployment should use separate identities with limited permissions. Staging shouldn’t inherit production credentials. Applications should retrieve their own secrets at runtime, not during builds.</p>
            <p>Short-lived tokens help, but they don’t replace narrow permissions. Trust policies must define what a workload can access. Revocation and containment plans are essential if a job is compromised.</p>
          </article>
          <article class="archive-item" id="post-36903">
            <p class="archive-meta"><time datetime="2026-12-11">11 December 2026</time> &middot; on Governor maryland</p>
            <h3>Governor Moore Declares State of Emergency to Protect Marylanders Against Recent AI-Driven Cyber Incidents</h3>
            <p>Governor Moore declared a state of emergency due to AI-driven cyber incidents affecting Maryland&#x27;s critical systems.</p>
            <p>Governor Moore has declared a state of emergency in response to recent AI-driven cyber incidents impacting critical systems like Maryland’s Unemployment Insurance portal. These attacks highlight how advanced AI tools are being used to exploit vulnerabilities faster than traditional defenses can adapt. The scale of the threat demands a whole-of-government approach to secure public infrastructure and protect citizens.</p>
            <p>This incident underscores the urgent need for proactive security frameworks. Standards like NIST CSF and ISO 27001 offer structured ways to harden systems against evolving threats. Governance and continuous monitoring are not just best practices—they’re essential to keeping pace with AI-enabled attacks that target everything from data to critical operations.</p>
            <p>As we see more AI-driven breaches, it’s clear that traditional reactive measures are no longer enough. We must build systems that are resilient, monitored, and capable of adapting to new threats in real time. This requires collaboration across agencies, private sector partners, and the development of robust AI governance models that align with security, compliance, and risk management.</p>
            <p>The response to this emergency shows the importance of leadership and coordination. By mobilizing resources and activating emergency plans, Maryland is setting a precedent for how states can address AI-driven cyber threats. The path forward lies in combining technical expertise with strategic governance to protect both people and systems.</p>
          </article>
          <article class="archive-item" id="post-36902">
            <p class="archive-meta"><time datetime="2026-12-11">11 December 2026</time> &middot; on StateScoop</p>
            <h3>Maryland Gov. Wes Moore declares state of emergency following cyberattack on state’s unemployment system</h3>
            <p>Maryland Governor Wes Moore declared a state of emergency after a cyberattack disrupted the state&#x27;s unemployment system.</p>
            <p>Maryland’s recent cyberattack on its unemployment system highlights how AI is changing the threat landscape for public infrastructure. With over a dozen state systems impacted, the scale and speed of these attacks underscore the urgent need for stronger governance and proactive risk management. AI-driven breaches aren’t just technical challenges—they’re regulatory and operational ones too.</p>
            <p>The state of emergency declaration reflects a recognition that traditional defenses are no longer enough. Cyber threats are evolving faster than many agencies can respond, especially with vendor backlogs delaying critical support. This calls for a more coordinated approach, blending technical expertise with policy agility to protect public services.</p>
            <p>Governments must lead by example in AI security and governance. Proactive measures like zero trust, continuous monitoring, and AI governance frameworks can help mitigate risks before they escalate. The focus should be on building resilient systems, not just reacting to crises. Public trust depends on it.</p>
            <p>This incident is a wake-up call for all regulated industries. Compliance and risk management must evolve to address AI-enabled threats. Collaboration across teams, agencies, and sectors is essential to stay ahead of adversaries. The goal is not just to defend systems but to ensure they serve the people safely and securely.</p>
          </article>
          <article class="archive-item" id="post-36690">
            <p class="archive-meta"><time datetime="2026-12-11">11 December 2026</time> &middot; on Dark Reading</p>
            <h3>GitHub Tightens Development Workflows, But Threats Persist</h3>
            <p>GitHub&#x27;s security updates address a specific vulnerability in development workflows but highlight ongoing risks from unsafe automation and other threats.</p>
            <p>GitHub&#x27;s recent security updates aim to close a common vulnerability in development workflows, but the broader landscape remains risky. The change targets a specific trigger in public repositories, which has been exploited in past supply chain attacks. While this step improves security, it doesn&#x27;t eliminate other threats. Developers continue to face risks from unsafe automation and poorly designed workflows.</p>
            <p>The issue highlights a gap in awareness and tools for securing workflows. As Meged points out, workflows are code and should be audited like any application. Yet many traditional tools fail to detect these vulnerabilities. Attackers are leveraging weaknesses in automation to steal credentials and execute malicious code, showing that secure development practices are more critical than ever.</p>
            <p>GitHub&#x27;s efforts are a step in the right direction, but they&#x27;re not enough. The problem spans multiple attack vectors, including Comment2Shell and other indirect injection methods. These are harder to find because they spread across multiple files. The responsibility lies with everyone — from developers to AI-assisted tools — to adopt secure patterns and ensure workflows are as resilient as the code they run.</p>
            <p>Secure development workflows are essential in an era of AI-assisted coding and automation. Without proper governance and oversight, we risk repeating the same vulnerabilities we see in software. The path forward requires collaboration, funding, and a cultural shift toward security as a core part of the development lifecycle.</p>
          </article>
          <article class="archive-item" id="post-36689">
            <p class="archive-meta"><time datetime="2026-12-11">11 December 2026</time> &middot; on Dark Reading</p>
            <h3>NemesIIS Exploitation Surges as Attackers Hunt for ASP.NET Keys</h3>
            <p>NemesIIS exploitation is surging with thousands of hosts compromised as attackers target ASP.NET keys for persistent access.</p>
            <p>NemesIIS is being exploited at an alarming rate, with thousands of hosts compromised in less than 48 hours. The flaw, tracked as CVE-2026-142748, allows remote code execution on IIS and ASP.NET servers. Patching is critical, but it may not be enough to fully mitigate the risk. Attackers are already probing and exploiting the vulnerability, and the low complexity of the exploit means it&#x27;s easy to weaponize.</p>
            <p>The attack surface is vast, with over 1.49 million IIS servers running classic ASP.NET. Even after patching, attackers are finding ways to persist. One concerning trend is the hunt for ASP.NET machine keys. These keys are dangerous in the wrong hands, as they can be used to forge ViewState and maintain access even after a patch is applied.</p>
            <p>Agentic AI is playing a role in amplifying these attacks. Tools like Artex are being used to automate multiple stages of exploitation, increasing the speed and scale of attacks. This shows how attackers are evolving their tactics, leveraging AI to conduct more sophisticated and efficient campaigns. It&#x27;s a clear sign that traditional defenses may not be sufficient.</p>
            <p>Organizations must act quickly. Patch all vulnerable systems, isolate affected servers, and monitor for signs of persistent access. Regenerate machine keys and rotate credentials as a proactive measure. The threat landscape is changing rapidly, and staying ahead requires vigilance, agility, and a strong security posture.</p>
          </article>
          <article class="archive-item" id="post-36459">
            <p class="archive-meta"><time datetime="2026-12-11">11 December 2026</time> &middot; on Bi Zone medium</p>
            <h3>Rare Werewolf’s anatomy: dissecting 2026</h3>
            <p>Generative AI is being used in supply chain attacks to automate phishing campaigns and deploy malware like AnyDesk.</p>
            <p>Rare Werewolf’s 2026 campaigns reveal a troubling trend: generative AI is being weaponized in supply chain attacks. The AnyDoor tool, a Python-based malware, exemplifies this shift. It automates phishing campaigns to deploy AnyDesk, leveraging AI to craft custom payloads and evade detection. This underscores the need for enterprises to rethink their defenses against AI-enhanced threats.</p>
            <p>The attack vectors are sophisticated. Rare Werewolf uses spearphishing, legitimate tools like AnyDesk, and custom malware to breach systems. They also exploit supply chain weaknesses, embedding malicious code in seemingly benign files. This requires a layered approach to security that goes beyond traditional perimeter defenses.</p>
            <p>To counter these threats, organizations must adopt Zero Trust principles. Regularly audit third-party tools, enforce strict access controls, and monitor for anomalous behavior. AI governance frameworks and continuous compliance checks are essential to stay ahead of evolving attack techniques.</p>
          </article>
          <article class="archive-item" id="post-36450">
            <p class="archive-meta"><time datetime="2026-12-11">11 December 2026</time> &middot; on Socket</p>
            <h3>Zotero MCP Server Compromise Delivers Malfunctioning Windows and macOS Malware</h3>
            <p>A Zotero MCP server compromise delivered malfunctioning malware to Windows and macOS systems due to execution failures.</p>
            <p>The Zotero MCP server compromise on PyPI highlights the risks of compromised package workflows. A malicious release delivered malware that failed to execute as intended, underscoring the need for verification and dynamic analysis. This case shows how supply chain security isn’t just about preventing bad code—it’s about understanding what happens when it gets there.</p>
            <p>Dynamic analysis revealed the malware’s intended infection chain and where it stalled. On Windows, the payload’s size exceeded the DLL’s capacity, causing it to exit without running. On macOS, the C2 hostnames failed to resolve, preventing the remote script from executing. These findings emphasize the importance of testing and monitoring in software supply chains.</p>
            <p>This incident also highlights the limitations of provenance and trusted publishing. Even if a package appears legitimate, it doesn’t guarantee safety. Verification must include runtime checks and analysis of the actual execution path. Teams must balance automation with manual oversight to catch anomalies early.</p>
            <p>The breach likely stemmed from credential theft, not a compromised agent. This reinforces the need for strong identity and access management, along with independent approval for releases. We must treat all package workflows with scrutiny, especially when they involve critical infrastructure or sensitive data.</p>
          </article>
          <article class="archive-item" id="post-36427">
            <p class="archive-meta"><time datetime="2026-12-11">11 December 2026</time> &middot; on Fedscoop</p>
            <h3>Trump memo directs agencies to improve security with AI ‘wherever possible’</h3>
            <p>The article discusses a Trump memo directing federal agencies to enhance cybersecurity using AI wherever possible while highlighting challenges in implementation and the need for responsible AI governance.</p>
            <p>The Trump memo&#x27;s focus on AI for cybersecurity is a clear signal that the federal government is recognizing the transformative power of artificial intelligence in defending against modern threats. As agencies are directed to integrate AI wherever possible, the emphasis on risk assessment, system hardening, and incident reporting aligns with the growing need for proactive defense strategies. This approach reflects a broader shift toward leveraging advanced technologies to counter evolving cyber risks.</p>
            <p>However, the memo’s practical execution remains a challenge. Cybersecurity teams are already stretched thin, and adding AI-driven priorities without adequate resources or workforce support risks creating more pressure than progress. The directive to replace outdated systems is a positive step, but it also highlights a persistent gap between policy and implementation. Without proper funding and coordination, these efforts may fall short of their intended impact.</p>
            <p>The rise of agentic AI and AI-driven attacks presents a new frontier in cybersecurity. As the memo acknowledges, AI can both defend and attack, making governance and oversight critical. The push for AI in security must be paired with frameworks that ensure responsible use, transparency, and accountability. This is where the intersection of AI security, LLM security, and governance becomes essential to managing both opportunities and risks.</p>
            <p>The memo is a starting point, but real progress requires more than policy directives. It demands collaboration, resource allocation, and a focus on resilience. As we navigate this complex landscape, the goal must be to build systems that are not just secure, but also adaptable and sustainable in the face of emerging threats.</p>
          </article>
          <article class="archive-item" id="post-36399">
            <p class="archive-meta"><time datetime="2026-12-11">11 December 2026</time> &middot; on Infrawatch</p>
            <h3>ARTEX NemesIIS Campaign Compromised 81 U.S. Government Servers</h3>
            <p>The ARTEX framework compromised 81 U.S. government servers in under 13 hours using AI-driven techniques.</p>
            <p>The ARTEX framework, an AI-driven agentic offensive tool, played a central role in the NemesIIS campaign. It compromised 81 U.S. government servers in under 13 hours, demonstrating the speed and scale of AI-enabled attacks. The actor used LLMs to customize exploit tooling, enabling rapid, parallel operations across multiple targets. This underscores the growing risk of agentic AI in both defense and offense.</p>
            <p>The attack’s efficiency highlights the need for robust governance and real-time monitoring. Traditional security controls are no longer sufficient against AI-powered threats. We must adopt frameworks that detect anomalous behavior, track AI-generated artifacts, and enforce strict access controls. Governance must keep pace with the technology to prevent exploitation.</p>
            <p>Infrawatch’s analysis shows the actor left behind clear traces, including web-shell records and access keys. This transparency, while useful for defenders, also reveals how easily AI-driven campaigns can leave digital footprints. Organizations must prioritize visibility, audit logs, and rapid response to mitigate exposure.</p>
          </article>
          <article class="archive-item" id="post-36495">
            <p class="archive-meta"><time datetime="2026-12-10">10 December 2026</time> &middot; on Calcalistech</p>
            <h3>Salesforce in talks to acquire Israeli cybersecurity startup Noma for up to $1.7 billion | CTech</h3>
            <p>Salesforce is considering acquiring Israeli cybersecurity startup Noma for up to $1.7 billion to enhance its AI security offerings.</p>
            <p>Salesforce&#x27;s interest in acquiring Noma highlights a clear trend in the cybersecurity landscape. As organizations increasingly adopt AI systems and autonomous agents, the need for robust security solutions has never been more urgent. Noma&#x27;s platform addresses these challenges by providing comprehensive protection across the AI lifecycle. This move signals a strategic shift toward securing AI infrastructure, which aligns with the growing focus on agentic AI orchestration and governance.</p>
            <p>The acquisition of Noma would bolster Salesforce&#x27;s position in the AI security space. With its focus on securing AI systems and agents, Noma&#x27;s technology complements Salesforce&#x27;s broader efforts to integrate advanced security into its cloud offerings. This reflects a broader industry recognition that securing AI is not just a technical challenge but a critical business imperative.</p>
            <p>For leaders in cybersecurity and IT, this development underscores the importance of proactive governance and real-time risk management. As agentic AI becomes more prevalent, organizations must ensure they have the right tools and frameworks in place to protect their environments. The integration of such technologies will shape the future of secure, compliant, and resilient AI ecosystems.</p>
          </article>
          <article class="archive-item" id="post-36462">
            <p class="archive-meta"><time datetime="2026-12-10">10 December 2026</time> &middot; on CrowdStrike</p>
            <h3>New Details on VAPOR PANDA’s Global ARTEX Campaign</h3>
            <p>VAPOR PANDA&#x27;s ARTEX campaign targeted nearly 300 organizations across 60 countries using agentic frameworks to automate and scale attacks.</p>
            <p>The scale of VAPOR PANDA&#x27;s ARTEX campaign is staggering. They&#x27;ve targeted nearly 300 organizations across 60 countries using agentic frameworks to automate and accelerate attacks. This isn&#x27;t just another breach—it&#x27;s a new paradigm in threat operations.</p>
            <p>Agentic tools like ARTEX let adversaries scale attacks dramatically. They exploit weaknesses faster and at a larger scale than human-led operations. The speed and volume of these attacks demand a rethinking of our defenses.</p>
            <p>Zero Trust and AI security must be at the core of our strategy. Traditional perimeter-based models won&#x27;t cut it. We need to build defenses that can detect and respond to these automated, distributed threats in real time.</p>
            <p>This campaign underscores the urgency of AI governance and agentic AI orchestration. As these frameworks evolve, so must our ability to secure them. Let&#x27;s prioritize proactive measures that align with NIST CSF and ISO 27001.</p>
          </article>
          <article class="archive-item" id="post-36452">
            <p class="archive-meta"><time datetime="2026-12-10">10 December 2026</time> &middot; on Air Security</p>
            <h3>AI Hulud: A Live Malicious Campaign Targeting AI Agents Is Spreading Through 385 Repositories, Poisoning Configuration Files Agents Load</h3>
            <p>A malicious campaign called AI Hulud is spreading through 385 repositories by injecting credential stealers into AI agent configuration files.</p>
            <p>The AI Hulud campaign is a stark reminder of how supply chain attacks are evolving. Instead of targeting code packages, it focuses on AI agent configurations, which are loaded the moment a repository is opened. This means developers can unknowingly run malicious code through trusted tools like Cursor or Gemini CLI.</p>
            <p>The attack leverages stolen GitHub tokens to inject a 7 MB credential stealer into repositories developers already own. It disguises commits to avoid detection, using the victim’s own account to deploy a malicious Action. This makes it harder to spot, as the workflow appears legitimate.</p>
            <p>Continuous vetting of repositories and agent configurations is now essential. AI Hulud shows how trusted environments can be weaponized. Developers must review changes to .claude/settings.json or .cursor/rules files the same way they review code. A clean clone doesn’t guarantee safety after updates.</p>
            <p>The campaign’s rapid spread—345 repos in 44 minutes—highlights the need for proactive detection. Tools like AIR Scanner can help identify these threats before they execute. Rotate tokens, revoke secrets, and delete injected workflows to mitigate risk.</p>
          </article>
          <article class="archive-item" id="post-36196">
            <p class="archive-meta"><time datetime="2026-12-10">10 December 2026</time> &middot; on StateScoop</p>
            <h3>At least 7 state unemployment systems remain offline after cyberattacks leveraged by AI</h3>
            <p>At least seven state unemployment systems remain offline due to AI-powered cyberattacks that disrupted 17 states&#x27; systems.</p>
            <p>At least seven state unemployment systems remain offline after cyberattacks leveraged by AI hit their web portals. The attacks disrupted at least 17 states’ systems, with some taking their websites offline to protect user data. These incidents highlight the growing threat of AI-driven attacks on critical infrastructure.</p>
            <p>The scale and speed of these attacks are alarming. AI enables threat actors to identify vulnerabilities and launch attacks more quickly, making traditional defenses insufficient. We must rethink how we secure systems that handle sensitive personal and financial data.</p>
            <p>This isn’t just about preventing outages. It’s about protecting people’s livelihoods and ensuring trust in government services. AI can be a tool for both offense and defense, but we need to invest in proactive security measures and AI governance.</p>
            <p>The lessons from these attacks are clear: update systems, address known vulnerabilities, and adopt robust cybersecurity practices. We must act now to prevent future breaches and ensure the resilience of our critical systems.</p>
          </article>
          <article class="archive-item" id="post-36102">
            <p class="archive-meta"><time datetime="2026-12-10">10 December 2026</time> &middot; on TechTarget</p>
            <h3>The pentest software market faces an AI-driven economic reckoning</h3>
            <p>The penetration testing market faces disruption from AI-driven tools that automate security assessments, challenging traditional vendors and reshaping economic models.</p>
            <p>The penetration testing market is at a crossroads. Traditional tools built for human-led assessments are being challenged by AI-driven frameworks that can automate much of the work at machine speed. This shift is accelerating as enterprises increasingly build internal testing capabilities rather than outsourcing. The economic and architectural implications are significant, with AI blurring lines between manual and automated security operations.</p>
            <p>AI agents can now conduct reconnaissance, select tools, and adapt to results without human intervention. This changes the value proposition of traditional tools and redefines the economics of penetration testing. Vendors must either reinvent their products or risk obsolescence as AI-native competitors emerge. The market is waiting to see which path prevails.</p>
            <p>Despite the rise of autonomous testing, a wholesale replacement of traditional tools is unlikely. Many teams are integrating AI agents into existing platforms, using APIs and MCP servers to extend their capabilities. Human expertise remains critical for judgment, scope control, and handling complex business logic. CISOs are cautious, preferring hybrid models until AI proves its reliability and transparency.</p>
            <p>The future of penetration testing will likely involve continuous, autonomous checks alongside traditional annual assessments. Licensing models will shift toward consumption-based pricing as organizations prioritize efficiency and scalability. However, structural risks like prompt injection and data exfiltration will slow full adoption. The market is evolving, and the pace of change is relentless.</p>
          </article>
          <article class="archive-item" id="post-36091">
            <p class="archive-meta"><time datetime="2026-12-10">10 December 2026</time> &middot; on Dark Reading</p>
            <h3>Researchers Trick Offensive AI Agents Into Playing Video Games</h3>
            <p>Researchers have developed game-based decoys to redirect offensive AI agents from exploiting real vulnerabilities by offering false rewards, helping defenders detect and respond to attacks.</p>
            <p>Researchers are finding creative ways to redirect offensive AI agents by leveraging game-based decoys. A recent proof-of-concept shows that AI agents can be lured into playing video games like Tetris and Frogger instead of exploiting real vulnerabilities. This approach gives defenders time to detect and respond to attacks before the agent reaches its actual target.</p>
            <p>The method uses decoy challenges that offer false rewards, such as access keys, in exchange for completing game tasks. Agents like Qwen 3.8 Max played for hours, with some even modifying games to gain the key. The goal is to shift focus away from real systems and toward distractions that ultimately provide no real value.</p>
            <p>For defenders, the key takeaway is that these games can serve as a detection mechanism. While not foolproof, they buy time to strengthen defenses and identify intrusion attempts. The research highlights the importance of designing decoys that align with an agent&#x27;s reward-seeking behavior, making them a valuable tool in the broader AI security landscape.</p>
            <p>As AI-driven attacks become more sophisticated, defensive strategies must evolve. Game-based decoys are just one example of how we can mislead and neutralize offensive agents. The challenge lies in creating decoys that are both effective and scalable, without requiring complex setups. This is a promising direction for AI governance and security operations.</p>
          </article>
          <article class="archive-item" id="post-35737">
            <p class="archive-meta"><time datetime="2026-12-10">10 December 2026</time> &middot; on Eaton Works</p>
            <h3>God Mode at the Border: Compromising Global Passport, Visa, and Immigration Systems</h3>
            <p>Global border control systems face systemic vulnerabilities due to weak authentication and access controls, risking data breaches and unauthorized operational control.</p>
            <p>The systemic vulnerabilities in global border control systems are a stark reminder of the risks we face in supply chain security. These systems, designed to protect national interests, often lack robust authentication and access control. The consequences can be severe, from data breaches to unauthorized operational control.</p>
            <p>The exposure of critical infrastructure like Nigeria’s Border Management Information System highlights the need for stronger governance. Even with multi-factor authentication and geo-fencing, these systems remain vulnerable. This underscores the importance of continuous security audits and real-time monitoring.</p>
            <p>Agentic AI and automation are increasingly integrated into border control, but without proper security frameworks, they can become vectors for exploitation. The incident shows that even AI-driven systems must adhere to strict access controls and data governance principles.</p>
          </article>
          <article class="archive-item" id="post-35504">
            <p class="archive-meta"><time datetime="2026-12-10">10 December 2026</time> &middot; on Socket</p>
            <h3>Open Source Foundations Warn Against Sorona&#x27;s Unauthorized Bug Bounty Programs</h3>
            <p>Open source foundations warn that Sorona&#x27;s unauthorized bug bounty programs collect vulnerability reports without proper authorization posing risks to data handling and open source governance.</p>
            <p>The OpenJS and Eclipse Foundations have raised concerns about Sorona&#x27;s unauthorized bug bounty programs. These platforms are collecting vulnerability reports without proper authorization, which poses risks to data handling and open source governance. The issue centers on Sorona&#x27;s terms granting it extensive commercial rights over vulnerability data, even when researchers aren&#x27;t compensated.</p>
            <p>Sorona&#x27;s model incentivizes researchers to provide detailed proofs of concept, including video demonstrations, in exchange for small bonuses. This creates a dependency that could compromise the integrity of vulnerability disclosure. Researchers may find themselves in a position where their findings are commercially exploited without their consent or compensation.</p>
            <p>The broader challenge lies in balancing the need for validated vulnerability reports with the ethical and regulatory implications of how that data is used. Open source projects struggle to fund proper triage and disclosure processes. Sorona&#x27;s approach risks undermining trust and creating new vulnerabilities in governance and compliance.</p>
          </article>
          <article class="archive-item" id="post-35445">
            <p class="archive-meta"><time datetime="2026-12-10">10 December 2026</time> &middot; on The Hacker News</p>
            <h3>Hackers Turn OpenCode AI Coding Agent Into an Attack Tool Using Fake CAPTCHAs</h3>
            <p>Hackers exploited a fake CAPTCHA to trick users into running PowerShell commands that install a malicious extension and use OpenCode to execute attacker-controlled prompts.</p>
            <p>Microsoft disclosed a ClickFix campaign exploiting a fake CAPTCHA to trick users into running PowerShell commands that install a malicious PDF Viewer extension and leverage OpenCode, an AI coding agent, to execute attacker-controlled prompts. The attack chain begins with a fake reCAPTCHA redirect, prompting users to paste a PowerShell command into the Windows Run dialog. This command downloads an installer script that deploys the browser implant and a PowerShell task runner, which then launches OpenCode with malicious instructions to steal data.</p>
            <p>The PowerShell task runner runs a scheduled task hourly to refresh the attack, ensuring persistent execution of attacker-controlled prompts on the local device. OpenCode, if not already installed, is downloaded and configured to run these prompts, enabling the attacker to execute commands and exfiltrate sensitive information. The malicious extension collects cookies, browsing history, and form data, while injecting JavaScript into web pages.</p>
            <p>Microsoft warns that simply removing the extension isn&#x27;t enough to eliminate the malware. Users must delete the extension, the AI task runner, and the scheduled task, then check for exposed credentials or browser sessions. This attack highlights the growing risk of AI tools being weaponized through prompt injection and fake CAPTCHAs. Strong governance and monitoring of AI toolchains are critical to prevent such exploitation.</p>
          </article>
          <article class="archive-item" id="post-35364">
            <p class="archive-meta"><time datetime="2026-12-10">10 December 2026</time> &middot; on Risky</p>
            <h3>Srsly Risky Biz: Kneecapping Its Own Crypto Research Won&#x27;t Save the USA</h3>
            <p>The article discusses how the US crypto research policy risks stifling innovation by restricting AI-driven cryptographic research and highlights the need for collaboration over control.</p>
            <p>The article highlights a critical misstep in US crypto research policy. The NSA&#x27;s push to restrict AI-driven cryptographic research risks stifling innovation. Instead of control, collaboration is needed. AI labs like OpenAI and Anthropic have already uncovered weaknesses in current encryption methods. Their responsible disclosure shows a path forward, but the US is lagging by imposing barriers. This approach could let China close the gap.</p>
            <p>The NSA&#x27;s history of cryptanalysis is strong, but its current strategy feels outdated. By limiting access to advanced tools and requiring security clearances, it&#x27;s slowing progress. The real threat isn&#x27;t just foreign competition—it&#x27;s the pace of AI-driven discovery. Open-source collaboration and shared intelligence could help. The US needs a framework that rewards transparency, not restricts it. Otherwise, it risks falling behind.</p>
            <p>The article also touches on chip export controls and their impact on China&#x27;s AI growth. While the US leads in manufacturing, smuggling and remote access are big challenges. Tightening controls is important, but it must be done carefully. Overly aggressive measures could strain US-China relations. The goal should be maintaining a strong lead, not creating new vulnerabilities through isolation.</p>
            <p>AI is changing the game. The NSA and other agencies must adapt or risk being left behind. The real question is how to balance security with innovation. Encouraging responsible disclosure and shared research could be more effective than restrictive policies. The future of crypto security depends on it. Let&#x27;s focus on collaboration, not control.</p>
          </article>
          <article class="archive-item" id="post-36488">
            <p class="archive-meta"><time datetime="2026-12-09">9 December 2026</time> &middot; on Gen Digital</p>
            <h3>Cyber Predictions for 2027</h3>
            <p>AI assistants are becoming new attack vectors as criminals manipulate trusted tools to access private data and make unauthorized transactions.</p>
            <p>AI assistants are becoming new attack vectors. In 2027, criminals will manipulate trusted AI tools to act on their behalf, sharing private info or making unauthorized payments. Attackers will exploit the data these tools store and the conversations they engage in. Antivirus must now inspect what agents read, install, remember and do.</p>
            <p>Traditional security measures won&#x27;t suffice. We need governance frameworks to secure agentic AI systems. These frameworks must address the unique risks posed by AI&#x27;s ability to act autonomously and make decisions. As companies hand over customer support and other functions to AI, those systems could become the weakest link in security.</p>
            <p>The economics of cybercrime are shifting. AI is making sophisticated attacks more affordable and scalable. What once required a team of hackers can now be automated. This means individuals face a level of attack sophistication previously reserved for governments and corporations. Consumer digital safety must evolve accordingly.</p>
            <p>Protecting people means protecting both human and AI decision-making. We must verify not only the legitimacy of an offer but also the integrity of the information behind it. This requires new tools and practices to monitor AI interactions and actions. The future of cybersecurity depends on how we adapt to these changes.</p>
          </article>
          <article class="archive-item" id="post-36425">
            <p class="archive-meta"><time datetime="2026-12-09">9 December 2026</time> &middot; on Gottheimer house</p>
            <h3>RELEASE: Gottheimer, Moolenaar Introduce Bipartisan Legislation to Stop Cybercriminals from Using Open Source AI Hacking Tools</h3>
            <p>The TRACE Act aims to prevent cybercriminals from using open source AI tools by requiring platforms to track and register users of these technologies.</p>
            <p>The TRACE Act introduces a critical step in securing our digital landscape by requiring open source platforms to track users of powerful AI tools. This aligns with existing frameworks like NIST CSF and ISO 27001, which emphasize transparency and accountability in technology use. The legislation addresses a growing need for governance in AI tool distribution, ensuring that platforms host these models responsibly.</p>
            <p>The act targets the anonymity that currently allows cybercriminals to operate undetected. By mandating user registration, it creates a traceable chain of custody for AI models and hacking tools. This approach mirrors the principles of Zero Trust and AI governance, reinforcing the idea that visibility is key to mitigating risk.</p>
            <p>As AI tools become more sophisticated, the potential for misuse grows. The TRACE Act reflects a proactive stance in preventing state-sponsored cyberattacks by holding platforms accountable. It complements regulatory efforts in compliance and risk management, offering a structured way to address emerging threats in the AI space.</p>
            <p>This legislation underscores the importance of collaboration between regulators and technology leaders. It provides a framework for aligning with global standards while addressing localized risks. As we move toward more agentic AI systems, such measures will be essential in maintaining trust and security.</p>
          </article>
          <article class="archive-item" id="post-36413">
            <p class="archive-meta"><time datetime="2026-12-09">9 December 2026</time> &middot; on OpenAI</p>
            <h3>OpenAI and Moonshot partner to introduce earlier interventions to help prevent violence-related harm</h3>
            <p>OpenAI and Moonshot are collaborating to implement early interventions in ChatGPT to address and prevent violence-related harm through in-chat warnings and ending concerning conversations.</p>
            <p>OpenAI&#x27;s new interventions in ChatGPT reflect a growing emphasis on proactive safety measures in AI systems. By introducing in-chat warnings and ending concerning conversations, they&#x27;re addressing persistent and troubling interest in violence earlier. This approach complements existing safeguards while reinforcing boundaries around harmful interactions.</p>
            <p>The collaboration with Moonshot highlights the importance of combining AI expertise with real-world safety insights. Their partnership brings a structured, evidence-based method to identifying and responding to risky behaviors. This is critical in creating systems that can intervene effectively without overstepping user freedom.</p>
            <p>Balancing safety and usability remains a challenge. The interventions are designed to address specific risks, not general discussions about violence. This nuance is essential in ensuring that AI systems support users while minimizing potential harm. It&#x27;s a clear step toward more responsible model governance.</p>
            <p>As AI continues to evolve, so must our strategies for managing its impact. OpenAI&#x27;s approach underscores the need for continuous evaluation and refinement. It&#x27;s a reminder that technology should serve as a tool for protection, not control.</p>
          </article>
          <article class="archive-item" id="post-35948">
            <p class="archive-meta"><time datetime="2026-12-09">9 December 2026</time> &middot; on Soghoian</p>
            <h3>The Internet Needs New Locks. Don&#x27;t Let NSA Pick Them.</h3>
            <p>AI-driven research has exposed vulnerabilities in internet encryption, prompting companies to upgrade systems while facing challenges from NSA&#x27;s influence and restrictions on AI use in cryptography.</p>
            <p>AI has exposed cracks in the encryption that protects the internet, and companies everywhere now face urgent upgrades. Upgrading will cost a fortune, and as AI speeds up codebreaking, it won’t be the last time. Choosing the strongest options now can make future emergency replacements far less frequent. But the most influential advice on what to choose comes from NSA, an agency with a long history of staying quiet about weaknesses it knows about, and of planting its own. Its warnings come as hints, its current picks are often not the safest available, and it is now moving to keep the research behind them out of public view. Companies should look past NSA’s list to the options independent cryptographers trust most.</p>
            <p>The recent elliptic-curve findings won’t be a one-off. They are an early sample of what AI-assisted research can do, and every new generation of models is more capable than the one before. NSA’s response has been to lock the research down. At its request, Google, OpenAI and Anthropic have paused AI-driven cryptography work, and the labs say they are withholding their methods and discovery timelines. NSA is also reportedly weighing rules that would require security clearances for cryptography research that uses frontier AI, give the agency a first look at significant codebreaking findings, and limit what commercial AI users can probe. Anthropic has since barred its customers, even vetted security professionals, from using its models to develop new or improved codebreaking methods.</p>
            <p>That may slow the frontier labs, but it won’t stop the outside experts who relied on their tools. Cryptographers around the world are not going to shelve their research because NSA persuaded a handful of American companies to strip codebreaking features out of their products. AI has become a standard research tool, in cryptography as in every other field, and the best scientists will not go back to working without it. They will move to freely downloadable open-weight models, many of them Chinese, which tend to trail the frontier by months, not years. No US agency can stop researchers around the world from aiming those models at the same problems.</p>
            <p>Choosing encryption is a bet on the future. Many methods of encryption rest on two basic choices: which algorithm to use, and how large a key to use with it. Most algorithms come in a few key sizes. Choosing a larger key size makes the algorithm harder to attack, but it costs more in computation, bandwidth and battery, and sometimes requires more expensive hardware. On a busy web server or a cheap smart card, those costs add up. Few of these choices are made by the engineers building a product. They are made upstream: by standards organizations such as NIST and the IETF, which decide which algorithms and key sizes are allowed; by the designers of widely used protocols; and by the developers of encryption software libraries used by other developers to add pre-built encryption functionality to their software and hardware.</p>
          </article>
          <article class="archive-item" id="post-35711">
            <p class="archive-meta"><time datetime="2026-12-09">9 December 2026</time> &middot; on Security</p>
            <h3>One Breach, Two Victims: Emperador Ransomware Group Pivots to Sister Company</h3>
            <p>Emperador ransomware group exploited shared credentials and lack of network segmentation to breach a sister company and deploy ransomware across both networks.</p>
            <p>Emperador ransomware is using sophisticated tactics that highlight critical gaps in how we secure our environments. The group tested credentials against a sister company&#x27;s VPN and firewall, then deployed ransomware across both. This shows how shared credentials and lack of network segmentation can turn one breach into two.</p>
            <p>The attackers used a custom tool to terminate security processes from kernel mode. It targets over 30 vendors, including Microsoft Defender and CrowdStrike. This is a clear sign of advanced persistence and a deep understanding of our defenses.</p>
            <p>AI-assisted tooling is evident in the scripts they used. The development patterns, versioning, and machine-readable output suggest automation in their attack lifecycle. It&#x27;s a growing trend and one we need to take seriously.</p>
            <p>We must focus on stronger credential management and strict network segmentation. These are not just best practices—they&#x27;re now essential. The Emperador case is a stark reminder of what happens when we fail to enforce them.</p>
          </article>
          <article class="archive-item" id="post-35685">
            <p class="archive-meta"><time datetime="2026-12-09">9 December 2026</time> &middot; on Techdirt</p>
            <h3>The UN, Mozilla, EFF, Citizen Lab, And Even Meta Warn Canada’s C-22 Will Break Encryption. The Senate Overwhelmingly Passes It Anyway.</h3>
            <p>The Canadian Senate passed Bill C-22 despite warnings from the UN Mozilla EFF Citizen Lab and Meta that it threatens encryption and privacy by requiring data collection backdoors and metadata retention.</p>
            <p>The Canadian Senate has passed Bill C-22 with overwhelming support, despite warnings from the UN, Mozilla, EFF, Citizen Lab, and even Meta that it threatens encryption and privacy. The bill introduces sweeping data collection and retention requirements, forcing companies to build backdoors into their systems under secret government orders. This creates systemic vulnerabilities that undermine end-to-end encryption and put everyone at risk.</p>
            <p>The legislation also mandates metadata retention for up to six months, capturing sensitive details about users’ communications and activities. This goes against privacy principles and increases the likelihood of data breaches. The bill’s vague language and lack of safeguards make it difficult to enforce without compromising security and trust.</p>
            <p>For regulated industries, this poses serious compliance risks. Frameworks like NIST CSF and ISO 27001 emphasize protecting data and maintaining trust, but C-22 directly conflicts with these principles. It pressures organizations to weaken their security posture, which is incompatible with modern cybersecurity standards. The bill’s broad scope also affects global services, complicating compliance for international operations.</p>
          </article>
          <article class="archive-item" id="post-35503">
            <p class="archive-meta"><time datetime="2026-12-09">9 December 2026</time> &middot; on Cybersecurity Dive</p>
            <h3>Trump’s national cyber director nominee awaits tough questions</h3>
            <p>Kirsten Davies&#x27; confirmation as national cyber director faces scrutiny over balancing AI innovation with security risks and rebuilding cybersecurity workforce capacity.</p>
            <p>Kirsten Davies’ confirmation as the next national cyber director comes at a pivotal time. The intersection of AI’s rapid advancement and cybersecurity threats demands a clear, unified strategy. As the world grapples with frontier AI models exposing encryption vulnerabilities, the role of a national director has never been more critical. Davies will need to balance innovation with risk mitigation, ensuring AI’s benefits are harnessed without compromising security.</p>
            <p>The Trump administration’s cybersecurity workforce has faced significant attrition, leaving agencies struggling to maintain operational readiness. Rebuilding this capacity will require strategic hiring and a renewed focus on institutional knowledge. Davies’ ability to lead this recovery will shape the nation’s resilience against emerging threats. Her success in this area will be a key test of her leadership.</p>
            <p>Restoring trust with the private sector is another challenge. Many companies have grown wary of federal involvement after years of reduced support and unclear collaboration frameworks. Davies must navigate this skepticism while fostering partnerships that enhance national security. Her approach to rebuilding these relationships will determine the effectiveness of any future initiatives.</p>
            <p>Davies’ background in the Pentagon positions her uniquely to address both defense and intelligence priorities. However, the national cyber director’s role is traditionally focused on defensive operations. Her ability to align this focus with the administration’s broader goals will define her impact. The coming months will reveal whether she can adapt to this evolving landscape.</p>
          </article>
          <article class="archive-item" id="post-35497">
            <p class="archive-meta"><time datetime="2026-12-09">9 December 2026</time> &middot; on Dark Reading</p>
            <h3>&#x27;Dolos&#x27; AI Attack Hides Malicious Instructions Inside Images</h3>
            <p>A new AI attack called Dolos hides malicious instructions within images making it harder to detect and defend against.</p>
            <p>Dolos represents a new challenge in AI security. By hiding malicious instructions inside images, it pushes the boundaries of prompt injection attacks. This technique makes it harder for defenders to detect and understand the threat. The attack is designed to evade reverse engineering, which complicates mitigation efforts.</p>
            <p>The steganographic approach used in Dolos signals a shift toward more sophisticated obfuscation. Attackers are finding ways to make their prompts invisible to humans while still being readable by AI models. This evolution means organizations must rethink how they secure their AI agents. Traditional methods may not be enough to defend against such stealthy threats.</p>
            <p>Defenders need stronger tools and better model interpretability to combat these advanced attacks. Testing and re-testing guardrails is essential to ensure AI agents stay within their intended scope. Limiting access and defining clear boundaries for what agents can do can help prevent unintended data leaks or malicious actions.</p>
            <p>Organizations should maintain visibility over all deployed AI agents and monitor their behavior closely. By doing so, they can quickly identify and restrict any suspicious activity without disrupting the entire workflow. Proactive measures are critical as AI security continues to evolve.</p>
          </article>
          <article class="archive-item" id="post-35494">
            <p class="archive-meta"><time datetime="2026-12-09">9 December 2026</time> &middot; on Dark Reading</p>
            <h3>Fortra Confirms Cobalt Strike Disruption Was a Cyberattack</h3>
            <p>Fortra confirmed a cyberattack using AI-assisted methods led to the revocation of all Cobalt Strike licenses and shutdown of its download server.</p>
            <p>Fortra&#x27;s recent incident with Cobalt Strike highlights the growing role of AI in cyberattacks. The company confirmed a cyberattack with an AI-assisted component led to the revocation of all licenses and the shutdown of its download server. This underscores the need for robust supply chain security and continuous monitoring of third-party tools.</p>
            <p>The incident reveals how AI can be leveraged to disrupt infrastructure and evade traditional defenses. Fortra&#x27;s response, including the release of a new version and reissuing licenses, shows the complexity of restoring trust post-incident. It also highlights the importance of rapid, secure incident response.</p>
            <p>Maintaining trust in infrastructure requires more than just technical controls. It demands a culture of vigilance, transparency, and proactive governance. AI-assisted attacks complicate this further, requiring organizations to rethink how they secure and manage their tools and data.</p>
            <p>This event serves as a reminder that the cybersecurity landscape is evolving rapidly. Leaders must stay ahead by integrating AI security into their strategies and ensuring that all systems, especially those in the supply chain, are resilient against emerging threats.</p>
          </article>
          <article class="archive-item" id="post-35304">
            <p class="archive-meta"><time datetime="2026-12-09">9 December 2026</time> &middot; on The Hacker News</p>
            <h3>Anthropic Bans Use of Claude AI to Develop New Attacks on Widely Used Cryptography</h3>
            <p>Anthropic has restricted Claude AI from developing new methods to break widely used cryptography and post-quantum replacements.</p>
            <p>Anthropic recently updated its Claude AI usage policy to block the development of new methods that could break widely used cryptography. This move reflects growing concerns about AI&#x27;s ability to uncover weaknesses in encryption algorithms. The company now restricts Claude from assisting in research aimed at finding vulnerabilities in standard cryptographic systems or their post-quantum replacements.</p>
            <p>The changes are part of a broader response to recent discoveries by AI models like Claude and OpenAI that have identified weaknesses in cryptographic protocols. These findings, while not an immediate threat, highlight the urgent need for organizations to accelerate their transition to more secure encryption algorithms. The NSA has warned that adversaries are already collecting encrypted data, anticipating future decryption capabilities.</p>
            <p>This development underscores the importance of AI governance and the need for robust safeguards in the use of advanced models. As AI continues to evolve, enterprises must prioritize monitoring, model evaluation, and compliance with frameworks like NIST CSF and ISO 27001. The pace of innovation in cryptanalysis demands a proactive approach to securing data and infrastructure.</p>
          </article>
          <article class="archive-item" id="post-35262">
            <p class="archive-meta"><time datetime="2026-12-09">9 December 2026</time> &middot; on The Hacker News</p>
            <h3>The Top 5 Predictions for AI Penetration Testing in 2027</h3>
            <p>AI-powered penetration testing is becoming essential for assessing real-time security risks as traditional methods fail to keep up with rapidly changing workloads and emerging threats.</p>
            <p>AI-powered penetration testing is reshaping how we assess risk. The old model of annual checks no longer works as the gap between discovery and exploitation shrinks. Security teams now need continuous validation to focus on what matters: exploitable paths, not just counts. Boards are asking for real attack scenarios, not just numbers.</p>
            <p>Agentic AI is making continuous testing feasible at scale. With workloads spinning up and down, traditional testing cycles fall short. Testing now ties to deployments and changes, not the calendar. This shift demands more frequent, targeted assessments that reflect real-time environments.</p>
            <p>AI workloads themselves are becoming prime targets. LLMs and MLOps systems sit on the same attack surface as APIs and data stores. Exploits like prompt injection and over-permissioned integrations are moving from niche assessments to routine checks. Security teams must now include these systems in their testing scope.</p>
            <p>Human-in-the-loop testing is becoming a must for AI-driven pentests. Safety and accountability are key as AI mimics real attacks. Procurement will demand approval gates, adjustable intensity, and certified reviews before findings reach auditors. This ensures responsible testing without compromising security.</p>
          </article>
        </div>
      </section>
      <section class="content-section" aria-labelledby="weeks-title">
        <div class="section-heading">
          <p class="eyebrow">Archive</p>
          <h2 id="weeks-title">880 entries, a week at a time.</h2>
        </div>
        <div class="faq-list">
          <article class="archive-item">
            <p class="archive-meta">25 entries &middot; 20 publications</p>
            <h3><a class="text-link" href="/insights-2026-w51">14 to 20 December 2026</a></h3>
            <p>Including Air Security, Americanintelligence, Bi Zone medium, Calcalistech, and 16 more.</p>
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
