// English copy. Same shape as es.jsx. Inline links point to the /en pages.

const hl = text => <span className="gradient-text">{text}</span>

export default {
  ids: {
    servicios: 'services',
    proceso: 'process',
    audiencia: 'who-we-work-with',
    contacto: 'contact',
    faq: 'faq',
    comoFunciona: 'how-it-works',
    contactoDiag: 'contact-assessment',
    queEs: 'what-it-covers',
    modalidades: 'formats',
    equipo: 'team',
    escribinos: 'write-to-us',
    suri: 'suri',
  },

  nav: {
    services: 'Services',
    how: 'How we work',
    forWhom: 'Who it’s for',
    diag: 'Assessment',
    cta: 'Let’s talk',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    switchLabel: 'ES',
    switchAria: 'Leer esta página en español',
  },

  footer: {
    tagline: 'Process automation and AI for businesses.',
    location: 'Buenos Aires, Argentina',
    servicesTitle: 'Services',
    services: {
      automatizacion: 'Process automation',
      capacitacion: 'AI training',
      diagnostico: 'Digital maturity assessment',
    },
    about: 'About us',
    contactTitle: 'Contact',
    rights: 'All rights reserved.',
    motto: 'Made with intention, not just with AI.',
  },

  faqDefault: {
    eyebrow: 'FAQ',
    title: <>Frequently asked {hl('questions')}</>,
  },

  contact: {
    eyebrow: 'Ready to scale?',
    title: 'Let’s start working together.',
    subtitle: 'Choose how you’d like to get in touch.',
    scheduleTitle: 'Book a call',
    scheduleText: 'Pick a time in our calendar for a 30-minute call. No commitment, no forms.',
    scheduleBullets: ['30 minutes, no commitment', 'We’ll show you how we can help', 'We’ll answer all your questions'],
    scheduleCta: 'Let’s talk →',
    writeTitle: 'Write to us',
    writeText: 'We reply within one business day.',
    name: 'Name',
    namePh: 'Your name',
    email: 'Email',
    emailPh: 'you@company.com',
    message: 'Message',
    messagePh: 'Tell us briefly about your situation...',
    ok: '✓ Message sent. We’ll be in touch soon!',
    error: 'Something went wrong. Please try again or email us at ',
    sending: 'Sending...',
    send: 'Send message',
  },

  home: {
    hero: {
      tags: ['AI', 'AUTOMATION', 'PROCESSES'],
      title: 'Smart automation for companies that want to scale',
      subtitle: 'We turn manual processes into automated systems that are efficient and built to scale, without the technical complexity. Based in Buenos Aires, working with companies across Latin America and beyond.',
      primary: 'Let’s talk',
      secondary: 'See services',
    },
    problem: {
      eyebrow: 'The problem',
      title: <>Companies grow.<br />{hl('Their processes don’t always keep up.')}</>,
      subtitle: 'Manual tasks, heavy operations and overloaded teams end up slowing down the growth your organization needs.',
      items: [
        { title: 'Wasted time', desc: 'Hours go into repetitive tasks that add no strategic value.' },
        { title: 'Costly operations', desc: 'Day-to-day operations take more time and resources than they should.' },
        { title: 'Scattered information', desc: 'Data lives in disconnected systems, which makes decisions harder.' },
        { title: 'Resistance to change', desc: 'Adopting new ways of working creates internal friction that stalls transformation.' },
      ],
    },
    what: {
      eyebrow: 'What we’re here for',
      title: hl('We help organizations run better.'),
      text: 'SURI helps companies automate repetitive tasks with smart workflows and applied artificial intelligence. AI is a means to an end, and a powerful one when it’s applied with strategic judgment.',
      label: 'Scalable processes',
      pillars: [
        { title: 'Simple', desc: 'Solutions the whole team can understand and use.' },
        { title: 'Frictionless', desc: 'Fits naturally with your systems, without technical complexity.' },
        { title: 'Fast', desc: 'Quick rollout with measurable results from day one.' },
      ],
    },
    services: {
      eyebrow: 'Services',
      title: <>How can we {hl('help?')}</>,
      more: '↓ Show more detail',
      less: '↑ Show less',
      items: [
        {
          title: 'AI Training',
          tagline: 'We teach by doing, not by lecturing.',
          summary: 'We train your team with an 80% hands-on approach, using examples from their own day-to-day work.',
          details: [
            { label: 'General course', desc: 'Applied AI fundamentals for the whole organization.' },
            { label: 'Custom courses', desc: 'Tailored training for a specific area or team in your company.' },
            { label: 'Resource kit', desc: 'Tips, tools and ideas the team can put to use right away.' },
          ],
          cta: 'Train my team',
        },
        {
          title: 'Implementation',
          tagline: 'Real automations, running in your operation.',
          summary: 'We build and deploy the automated workflows. We can also coach your team if they’d rather build them themselves.',
          details: [
            { label: 'Built by SURI', desc: 'We design, build and deploy the automation.' },
            { label: 'Technical mentoring', desc: 'Your team builds the automation and we support them along the way.' },
            { label: 'Ongoing maintenance', desc: 'We make sure everything SURI implements keeps working.' },
          ],
          cta: 'Start implementing',
        },
        {
          title: 'Assessment',
          tagline: 'We understand your operation before proposing any change.',
          summary: 'We interview your team, measure how much AI and automation are really being used, and identify opportunities with a concrete ROI.',
          details: [
            { label: 'AI Readiness Score', desc: 'A measure of your organization’s current level of AI adoption.' },
            { label: 'Opportunity map', desc: 'Processes that can be automated, with the estimated impact of each project.' },
            { label: 'Implementation plan', desc: 'A prioritized roadmap: name, description, ROI, timeline and suggested start date.' },
            { label: 'Executive report', desc: 'A document with summary, background, strengths, weaknesses and actionable recommendations.' },
          ],
          cta: 'Assess my operation',
        },
      ],
    },
    how: {
      eyebrow: 'Methodology',
      title: <>How we {hl('work')}</>,
      subtitle: 'A clear, three-step process. Organized, measurable and with no surprises.',
      steps: [
        { title: 'We find the repetitive tasks', desc: 'We analyze how you operate today and map every process that takes time without adding real value.' },
        { title: 'We design smart workflows', desc: 'We lay out the automation architecture: what gets automated, how it connects and which metrics we’ll track.' },
        { title: 'We implement and scale with AI', desc: 'We put the workflows live, measure the impact and scale what works. Every deliverable is tangible and easy to evaluate.' },
      ],
      footerTitle: 'Clear · Organized · Measurable',
      footerText: 'Every project has defined metrics, concrete timelines and tangible deliverables you can evaluate.',
    },
    forWhom: {
      eyebrow: 'Our clients',
      title: <>Who is<br />{hl('SURI for?')}</>,
      text: 'We work with companies that want to modernize how they operate without losing focus on the business.',
      traits: [
        { title: 'They value a consultative approach', desc: 'They’d rather have a strategic partner than a technology vendor.' },
        { title: 'They see efficiency as strategic', desc: 'They know that running a leaner operation is key to competing.' },
        { title: 'They want to modernize their operation', desc: 'They want to update processes without disrupting day-to-day work.' },
        { title: 'They want to make budgets go further', desc: 'They need to do more with the resources they already have.' },
        { title: 'They need to scale', desc: 'They want to grow without a big increase in fixed costs.' },
      ],
    },
    faq: {
      eyebrow: 'FAQ',
      title: <>What people {hl('ask us most')}</>,
    },
  },

  diag: {
    hero: {
      tags: ['ASSESSMENT', 'DIGITAL MATURITY', 'SMBs'],
      title: 'How ready is your company for the digital world?',
      subtitle: 'Our digital maturity assessment evaluates 6 key dimensions of your organization, measures how much technology and AI are really being adopted, and gives you a concrete action plan to improve.',
      primary: 'Request an assessment',
      secondary: 'See how it works',
      imgAlt: 'Radar chart with the technology adoption score for each dimension',
    },
    queEs: {
      eyebrow: 'The assessment',
      title: <>A professional assessment,<br />{hl('with concrete actions')}</>,
      subtitle: 'A complete evaluation that combines quantitative data, from a questionnaire answered at several levels of the organization, with qualitative analysis by our team through in-depth interviews.',
      dimensions: [
        'Operations and Execution',
        'Marketing and Sales',
        'Resource Management',
        'Digital Maturity and Readiness for Change',
        'Knowledge Management and Internal Communication',
        'Security and Compliance',
      ],
      note: 'Each dimension is weighted according to its real impact on Latin American SMBs.',
    },
    como: {
      eyebrow: 'Methodology',
      title: <>How we {hl('do it')}</>,
      subtitle: 'Four clear, organized steps with no surprises.',
      steps: [
        { title: 'Setup', desc: 'We load your company’s details and decide who takes part: leadership, middle management and operational staff.' },
        { title: 'Data gathering', desc: 'Each participant fills in an online questionnaire adapted to their role (15–20 min). The SURI team holds live interviews with key people.' },
        { title: 'Analysis', desc: 'We process the answers, calculate scores by dimension and organizational level, and analyze the critical gaps.' },
        { title: 'Delivery', desc: 'You receive a full report with the assessment, findings and a prioritized roadmap of improvement initiatives.' },
      ],
      footerTitle: 'Clear · Organized · Measurable',
      footerText: 'Every stage has clear owners and concrete deliverables you can evaluate.',
    },
    entregables: {
      eyebrow: 'The deliverable',
      title: <>What you’ll {hl('get')}</>,
      subtitle: 'Every finding comes with a concrete recommendation. We never stop at a negative diagnosis.',
      items: [
        { title: 'Overall technology adoption score', desc: 'Level 1 to 4, with what it means for your organization.' },
        { title: 'Radar chart by dimension', desc: 'Scores across the 6 dimensions, at a glance.' },
        { title: 'Leadership vs. operations gap analysis', desc: 'Differences in perception between levels of the hierarchy.' },
        { title: 'Qualitative findings', desc: 'Anonymized voices from the organization that enrich the analysis.' },
        { title: 'Roadmap in 3 horizons', desc: 'Prioritized initiatives for 0–3, 3–9 and 9–18 months.' },
        { title: 'Tailored training plan', desc: 'Recommendations matched to the profile and gaps we found.' },
      ],
      cta: 'Request an assessment',
      imgAlt: 'Assessment report with the score breakdown by dimension',
    },
    auto: {
      eyebrow: 'Our approach',
      title: <>More than a {hl('self-assessment')}</>,
      subtitle: 'Self-assessment questionnaires are a good first step, but they have a limit: they show how a company sees itself, and that view doesn’t always match reality. That’s why our assessment combines three perspectives.',
      views: [
        { title: 'Role-based questionnaire', desc: 'Leadership, middle management and operational staff answer separately, and we compare their answers.' },
        { title: 'In-depth interviews', desc: 'Our team talks with key people to understand the why behind the numbers.' },
        { title: 'Outside analysis', desc: 'We cross-check everything against our experience to spot gaps that are hard to see from the inside.' },
      ],
      closing: 'The result isn’t a score to file away. It’s a roadmap with prioritized initiatives.',
    },
    contact: {
      eyebrow: 'Ready to measure?',
      title: 'Ready to measure your technology adoption?',
      subtitle: 'Get in touch to schedule your company’s assessment. In less than a month, we’ll be changing the way your company works.',
      startTitle: 'Take the initial assessment',
      startText: 'Answer a few initial questions about your company and get a map of your technology adoption in minutes. No meetings, no commitment.',
      startBullets: ['Less than 20 minutes', 'Instant, personalized results', 'No sign-up or payment details'],
      startCta: 'Start the assessment →',
      messagePh: 'Tell us briefly about your company and situation...',
      send: 'Request an assessment',
    },
  },

  automatizacion: {
    hero: {
      tags: ['IMPLEMENTATION'],
      title: 'AI-powered process automation for growing businesses',
      subtitle: 'We turn the manual tasks that slow your team down into automated workflows that run on their own. You tell us what you want to solve; we design it, build it and leave it running.',
      primary: 'I want to automate',
      secondary: 'See how we work',
    },
    problem: {
      eyebrow: 'The problem',
      title: <>Your team shouldn’t be {hl('copying data from one place to another')}</>,
      paragraphs: [
        'Most small and mid-sized companies lose hours every day on tasks that don’t need human judgment: moving orders from one system to another, entering invoices, answering the same questions again and again, building the same report every Monday. These tasks are necessary, but they don’t grow the business.',
        'Automating them doesn’t mean replacing all your systems or hiring a technical team. It means understanding the process well, choosing the right tool and connecting it to what you already use.',
      ],
    },
    areas: {
      eyebrow: 'What we automate',
      title: <>Processes we automate in {hl('companies like yours')}</>,
      items: [
        { title: 'Admin and invoicing', desc: 'Entering receipts, reconciliations, payment reminders and reports that are still built by hand.' },
        { title: 'Sales and CRM', desc: 'Automatic lead capture, opportunity follow-up and routing each inquiry to the right salesperson.' },
        { title: 'Customer service', desc: 'First responses to common questions, routing to the right team and AI assistants.' },
        { title: 'Operations', desc: 'Stock alerts, spreadsheet updates and syncing between systems that don’t talk to each other today.' },
        { title: 'Documents and internal information', desc: 'Document classification, data extraction from PDFs and emails, and automatic AI summaries.' },
        { title: 'Reporting', desc: 'Dashboards that update themselves, instead of merging spreadsheets every week.' },
      ],
      toolsLabel: 'We work with tools like',
    },
    modes: {
      eyebrow: 'Ways of working',
      title: <>We build it, {hl('or we coach your team')}</>,
      items: [
        { title: 'Built by SURI', desc: 'We design, build and deploy the automation end to end. You get the workflow running, documented and measured.' },
        { title: 'Technical mentoring', desc: 'If your company has people eager to build their own automations, we support them: we review the design, help them get unstuck and pass on what we know so the team becomes self-sufficient.' },
        { title: 'Ongoing maintenance', desc: 'Automations need adjusting when processes or tools change. We make sure everything we implement keeps working.' },
      ],
    },
    steps: {
      eyebrow: 'Methodology',
      title: <>A clear process {hl('in three steps')}</>,
      items: [
        { title: 'We find the repetitive tasks', desc: 'We analyze your operation and map the processes that take time without adding real value. We prioritize by impact and ease of implementation.' },
        { title: 'We design smart workflows', desc: 'We define what gets automated, how it connects to your current systems and which metrics will tell us it worked.' },
        { title: 'We implement and scale', desc: 'We put the workflows into production, measure the real impact and scale what works.' },
      ],
      footerTitle: 'Clear · Organized · Measurable',
      footerText: 'Every project has defined metrics, concrete timelines and deliverables you can evaluate.',
    },
    callout: {
      title: 'Not sure where to start?',
      text: 'If you’re not yet sure what to automate first, the [Digital maturity assessment](/en/diagnostic) gives you an opportunity map with the estimated impact of each one.',
    },
    contact: {
      eyebrow: 'Shall we start?',
      title: 'Tell us which task you want off your team’s plate',
      subtitle: 'Book a 30-minute call with no commitment, or write to us and we’ll reply within one business day.',
    },
  },

  capacitacion: {
    hero: {
      tags: ['AI TRAINING'],
      title: 'Artificial intelligence training for companies',
      subtitle: 'We teach by doing, not by lecturing. We train your team to use AI in their everyday work, with real examples from your company.',
      primary: 'Train my team',
      secondary: 'See formats',
    },
    problem: {
      eyebrow: 'The problem',
      title: <>Everyone talks about AI. {hl('Few teams know how to use it well.')}</>,
      paragraphs: [
        'Most people have already tried ChatGPT or another AI tool, but few use it consistently to work better. Without guidance, everyone experiments on their own, results are uneven and the company misses out on what AI can already do today.',
        'Good training isn’t a talk about the future of technology. It’s a working session your team leaves knowing how to get specific tasks done faster.',
      ],
    },
    approach: {
      eyebrow: 'Our approach',
      title: <>80% hands-on, {hl('with your own cases')}</>,
      items: [
        { title: 'Examples from your team’s daily work', desc: 'Before each training we learn what every area does, so people practice on real tasks instead of generic examples.' },
        { title: 'Tools that are already at hand', desc: 'We work with widely used generative AI assistants, such as ChatGPT and Claude.' },
        { title: 'Judgment, not just tricks', desc: 'We teach when AI is worth using, when it isn’t, and how to check what it produces. Includes good practices for privacy and responsible use of company information.' },
        { title: 'Put it to use right away', desc: 'Every participant leaves with ideas and resources to use the next day.' },
      ],
    },
    formats: {
      eyebrow: 'Formats',
      title: <>Training {hl('formats')}</>,
      subtitle: 'In person in Buenos Aires or online, depending on what your team needs. Groups of up to 15 people so everyone gets to practice.',
      items: [
        { title: 'General applied AI course', desc: 'Artificial intelligence fundamentals for the whole organization: what it is, what it can do today, how to write good instructions and how to bring it into daily work. The core course runs over 3 sessions.' },
        { title: 'Custom courses by area', desc: 'Training for a specific team or department (admin, sales, marketing, HR, operations), designed around its processes and challenges.' },
        { title: 'Resource kit', desc: 'Tips, tools and ideas the team can apply right away and come back to after the training.' },
      ],
    },
    forWhom: {
      eyebrow: 'Who it’s for',
      title: <>Designed for {hl('non-technical teams')}</>,
      text: 'No coding skills or prior AI experience needed. The training is designed for business teams, leaders who want to understand how to apply AI in their area, and companies that want adoption to be organized rather than improvised.',
    },
    callout: {
      title: 'After the training',
      text: 'If the training uncovers processes worth automating, we can help you [implement them](/en/process-automation). And if you want to measure the whole organization’s starting point, the [Digital maturity assessment](/en/diagnostic) includes a tailored training plan.',
    },
    contact: {
      eyebrow: 'Shall we start?',
      title: 'Train your team to work with AI',
      subtitle: 'Book a 30-minute call or write to us and we’ll put together a proposal for your team.',
    },
  },

  nosotros: {
    hero: {
      tags: ['ABOUT US'],
      title: 'About us',
      subtitle: 'SURI was founded so companies can use artificial intelligence with good judgment: where it adds value, measured, and explained so the team understands it.',
      primary: 'Let’s talk',
      secondary: 'Meet the team',
    },
    problem: {
      eyebrow: 'Why SURI exists',
      title: <>AI is a means, {hl('not an end')}</>,
      paragraphs: [
        'SURI started in 2025 in Buenos Aires. We saw many companies that wanted to use AI but didn’t know where to start, or tried scattered tools that never really became part of how they operate. So we built a consultancy that first understands how each team works, and then proposes concrete, measurable solutions.',
      ],
    },
    principles: {
      eyebrow: 'How we think',
      title: <>Clear, organized {hl('and measurable')}</>,
      items: [
        { title: 'Clear', desc: 'We explain what we’ll do and why, without technical jargon.' },
        { title: 'Organized', desc: 'Every project has defined stages, timelines and deliverables.' },
        { title: 'Measurable', desc: 'We agree from the start how we’ll know it worked.' },
      ],
    },
    team: {
      eyebrow: 'Team',
      title: <>The people {hl('behind SURI')}</>,
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Shall we talk?',
      subtitle: 'Tell us what you want to solve and we’ll tell you how we can help.',
    },
  },
}
