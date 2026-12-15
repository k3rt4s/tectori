      <section class="page-hero" aria-labelledby="page-title">
        <div class="page-hero-inner">
          <p class="eyebrow">Insights archive</p>
          <h1 id="page-title">14 to 20 December 2026.</h1>
          <p class="page-lead">
            14 short takes on what we read that week, newest first. Each one shows the article's own date where its publisher gave one, and credits the publication that reported it.
          </p>
          <p><a class="text-link" href="/insights">Back to all Insights</a></p>
        </div>
      </section>
      <section class="content-section" aria-labelledby="archive-title">
        <div class="section-heading">
          <p class="eyebrow">14 to 20 December 2026</p>
          <h2 id="archive-title">What we read, and what it meant.</h2>
        </div>
        <div class="faq-list">
          <article class="archive-item" id="post-36636">
            <p class="archive-meta"><time datetime="2026-12-14">14 December 2026</time> &middot; on The Hacker News</p>
            <h3>Your CI/CD Pipeline Has Production Access. Who Controls It?</h3>
            <p>CI/CD pipelines with production access pose security risks due to potential credential misuse and deployment tampering requiring strict governance and limited permissions.</p>
            <p>CI/CD pipelines often have production access. Who controls that access? It’s a critical question. The risk of compromised third-party components can lead to credential misuse or deployment tampering. We need governance over workflows and the identities that use them.</p>
            <p>Secrets management alone isn’t enough. Malicious code in a job can access credentials even if they’re stored securely. Teams must control which code runs and limit secret access to only what’s needed.</p>
            <p>Build and deployment should use separate identities with limited permissions. Staging shouldn’t inherit production credentials. Applications should retrieve their own secrets at runtime, not during builds.</p>
            <p>Short-lived tokens help, but they don’t replace narrow permissions. Trust policies must define what a workload can access. Revocation and containment plans are essential if a job is compromised.</p>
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
          <article class="archive-item" id="post-36421">
            <p class="archive-meta"><time datetime="2026-11-27">27 November 2026</time> &middot; on Americanintelligence</p>
            <h3>Air Force’s Platform One Uses Code from Chinese Military Companies</h3>
            <p>The U.S. Air Force&#x27;s Platform One uses code from Chinese military companies in its cloud infrastructure posing security risks through hidden dependencies and outdated software.</p>
            <p>The supply chain is the new attack surface. Platform One’s Iron Bank, a cornerstone of the Department of War’s cloud infrastructure, embeds code from Chinese military companies into hardened containers. These dependencies, often hidden in open-source projects, pose a silent risk. Iron Bank pulls images from public repositories, and those images include modules from Alibaba, Tencent, Huawei, and Baidu—companies on the Section 1260H list. The code is baked into the final image, and even if the manifest doesn’t name the source, it’s there.</p>
            <p>The problem isn’t just about who is involved—it’s about how easily these dependencies can be exploited. Sixteen images use versions with actively exploited flaws, and forty rely on software past its end-of-life. A malicious update from any of these vendors could slip through a routine dependency upgrade. Vulnerability scans won’t catch it, because the code has no CVE. The risk isn’t in use—it’s in execution. Every package compiled into a binary runs on startup, whether or not it’s called.</p>
            <p>This isn’t a theoretical threat. The code is already in the infrastructure. Platforms like Big Bang ship binaries with these modules, and the next release could introduce new risks. The supply chain is a complex web of dependencies, and we need rigorous auditing at every layer. We must ask: who is building what, and how do those components interact? The answer isn’t in a single tool—it’s in a culture of continuous scrutiny and transparency.</p>
          </article>
        </div>
      </section>
