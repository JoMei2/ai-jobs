// Every on-screen graphic for the eight videos. Words in *stars* get the teal highlight.
const V1 = '01-ai-training-platforms', V2 = '02-ai-interview', V3 = '03-ai-certificates', V4 = '04-ai-agents',
  V5 = '05-claude-beginners', V6 = '06-gemini-notebook', V7 = '07-health-professionals', V8 = '08-ai-governance';

const card = (video, id, name, rows, foot) => ({ video, id, type: 'table', eyebrow: 'Platform', title: name, cols: ['', ''], rows, foot, gap: 2.4 });

module.exports = [
  // ---------- 01 AI training platforms ----------
  { video: V1, id: '01-title', type: 'title', eyebrow: 'Honest tier list', title: 'I compared *5* AI training platforms', sub: 'Outlier · DataAnnotation · Handshake AI · Mercor · Prolific' },
  { video: V1, id: '02-tier-key', type: 'steps', eyebrow: 'How I ranked them', title: 'For a UK professional who wants *steady* side income', gap: 2.6, items: [
    { k: 'S', label: 'Start here', text: 'Your expertise is worth something and the pay shows it' },
    { k: 'A', label: 'Worth adding', text: 'Good when it works, but not fully in your control' },
    { k: 'B', label: 'Only if it fits you', text: 'Fine as a backup, don\'t build plans around it' },
    { k: 'C', label: 'Skip for now', text: 'Not open to most UK people right now' }] },
  card(V1, '03-outlier', 'Outlier', [['Run by', 'Scale AI'], ['Who', 'Generalists and specialists'], ['UK pay', 'About *$12 to $35* an hour on generalist listings'], ['Paid', 'Weekly, through PayPal or AirTM'], ['Watch out', 'Weeks with *no tasks* at all']], 'Source: Outlier generalist page and UK job listings, December 2026. Rates vary by project.'),
  card(V1, '04-dataannotation', 'DataAnnotation', [['Open to', 'US, Canada, *UK*, Ireland, Australia, NZ'], ['Pay', 'From *$20* an hour, experts *$50 to $100+*'], ['Getting in', 'One starter assessment, about an hour'], ['Watch out', '*One attempt only*, and you may never hear back']], 'Source: DataAnnotation website and company profile, December 2026.'),
  card(V1, '05-handshake', 'Handshake AI', [['Who', 'Experts and postgraduates'], ['Pay', 'Set per project, roughly *$17 to $150* an hour'], ['Open to', 'Mostly people with *US* work authorisation'], ['Watch out', 'Check every listing for your country']], 'Source: Handshake AI support pages and listings, November 2026.'),
  card(V1, '06-mercor', 'Mercor', [['Who', 'Professionals and experts'], ['Getting in', 'CV, a *20 minute* AI interview, sometimes a test'], ['Paid', 'Every Wednesday, US dollars through Stripe'], ['Watch out', 'First payment is *held for 7 days*']], 'Full walkthrough on the channel.'),
  card(V1, '07-prolific', 'Prolific', [['Started as', 'Paid research studies'], ['Now', 'Studies plus *AI training* tasks'], ['Pay', 'Minimum hourly rate set by Prolific, AI tasks often pay more'], ['Good for', 'Finding out if you *enjoy* this work']], 'Covered in "Is Mercor Legit?" on the channel.'),
  { video: V1, id: '08-tier-list', type: 'tier', title: 'My tier list', gap: 1.9, rows: [
    { tier: 'S', color: '#2fe3c4', items: ['Mercor'], note: 'Expertise actually pays' },
    { tier: 'A', color: '#7be3a0', items: ['DataAnnotation'], note: 'Open to the UK, if they say yes' },
    { tier: 'B', color: '#ffd23f', items: ['Outlier', 'Prolific'], note: 'Good backups' },
    { tier: 'C', color: '#ff8a65', items: ['Handshake AI'], note: 'Mostly US only for now' }] },
  { video: V1, id: '09-this-week', type: 'flow', eyebrow: 'If I were starting this week', title: 'Keep it *simple*', nodes: [
    { ic: 'Pick', label: '1 expert platform', text: 'that fits your background' },
    { ic: 'Add', label: '1 easier platform', text: 'so you\'re not just waiting' },
    { ic: 'Track', label: '1 simple note', text: 'applied, heard back, paid' }], foot: 'After a month you\'ll know which one is *worth your time*.' },
  { video: V1, id: '10-mistakes', type: 'bullets', eyebrow: 'Mistakes to avoid', title: 'Don\'t do *these*', gap: 2.6, items: [
    'Signing up to everything at once', 'Rushing the one-shot assessment', 'Applying to roles you can\'t take from the UK', 'Paying anyone to "get you in"'] },
  { video: V1, id: '11-never-pay', type: 'statement', text: 'Real platforms *never* charge you to join', sub: 'If someone on WhatsApp offers to get you through, walk away.' },

  // ---------- 02 AI interview ----------
  { video: V2, id: '01-title', type: 'title', eyebrow: 'AI interviews', title: 'How to pass an *AI interview*', sub: 'What it\'s actually scoring you on, and how to prepare in an hour' },
  { video: V2, id: '02-how-it-works', type: 'flow', eyebrow: 'What happens behind the screen', title: 'It\'s a *marking sheet*', nodes: [
    { ic: 'Step 1', label: 'You speak' }, { ic: 'Step 2', label: 'Turned into text' }, { ic: 'Step 3', label: 'Compared to the job' }, { ic: 'Step 4', label: 'Ranked' }],
    foot: 'HireVue says its AI scores the *transcript only*, not your face, body language or background.' },
  { video: V2, id: '03-three-things', type: 'bullets', eyebrow: 'What it looks for', title: 'Three things get you *ticks*', gap: 3.2, items: [
    { label: 'Relevance', text: 'Did you answer the question they actually asked?' },
    { label: 'Specific examples', text: 'Real situations, real numbers, real outcomes' },
    { label: 'Clear structure', text: 'A beginning, a middle and an end' }] },
  { video: V2, id: '04-vague-vs-specific', type: 'compare', title: 'Same skill, *different score*', gap: 2, left: { head: 'Hard to score', items: ['"I\'m good with people"', '"I\'m very organised"'] },
    right: { head: 'Easy to score', items: ['"I trained four new starters and wrote the induction guide we still use"', '"I cut our clinic admin by moving bookings to one shared system"'] } },
  { video: V2, id: '05-clear', type: 'steps', eyebrow: 'The CLEAR method', title: 'Use it for *any* question', gap: 3.4, items: [
    { k: 'C', label: 'Context', text: 'Where you were and what was going on' },
    { k: 'L', label: 'Load', text: 'The problem or challenge you faced' },
    { k: 'E', label: 'Effort', text: 'What *you* did. Say "I", not "we"' },
    { k: 'A', label: 'Answer', text: 'The result, with a number if you have one' },
    { k: 'R', label: 'Relevance', text: 'One line linking it to *this* role' }] },
  { video: V2, id: '06-practice-prompt', type: 'prompt', eyebrow: 'Step 1: practise', title: 'Turn AI into your *practice interviewer*', label: 'Paste the job description, then type', cps: 32,
    prompt: 'Here is a job description. List the five most important skills for this role, then give me eight interview questions that test those skills. Ask me them one at a time and wait for my answer.',
    mark: 'Ask me them one at a time and wait for my answer.' },
  { video: V2, id: '07-feedback-prompt', type: 'prompt', eyebrow: 'Step 3: get feedback', title: 'Ask it to *score* you', label: 'After each answer', cps: 32,
    prompt: 'Score my answer out of ten for how well it shows those five skills. Tell me which example would make it stronger.',
    reply: ['Score: 6/10', 'Clear context, but the result is missing', 'Add the number: how much time did it save?'] },
  { video: V2, id: '08-on-the-day', type: 'bullets', check: true, eyebrow: 'On the day', title: 'Quick *checklist*', gap: 2.4, items: [
    'Quiet room, plain background, light in front of you', 'Headphones with a mic for clean audio', 'Three second pause before each answer', '"Let me think of the best example for that"', 'No reading from a script'] },
  { video: V2, id: '09-mistakes', type: 'bullets', eyebrow: 'Mistakes to avoid', title: 'Don\'t do *these*', gap: 2.6, items: [
    'Skipping the free practice interview', 'Talking for three minutes on one answer', 'Saying "we" for everything', 'Forgetting to link it back to the role'] },
  { video: V2, id: '10-recap', type: 'statement', size: 92, text: 'The *CLEAR* method', sub: 'Context · Load · Effort · Answer · Relevance' },

  // ---------- 03 AI certificates ----------
  { video: V3, id: '01-title', type: 'title', eyebrow: 'Honest answer', title: 'Are AI certificates *worth it*?', sub: 'Which ones I\'d do, which I\'d skip, and what I\'d do instead' },
  { video: V3, id: '02-receipt', type: 'statement', text: 'A certificate is a *receipt*', sub: 'It proves you paid attention. It doesn\'t show anyone what you built.' },
  { video: V3, id: '03-when-they-help', type: 'bullets', eyebrow: 'To be fair', title: 'When certificates *do* help', gap: 3.2, items: [
    { label: 'You need structure', text: 'A course and a deadline get you moving' },
    { label: 'An employer asks for one', text: 'Some public sector and large organisations do' },
    { label: 'Confidence', text: 'Feeling allowed to talk about AI at work' }] },
  { video: V3, id: '04-courses', type: 'table', eyebrow: 'The ones people ask me about', title: 'Four worth *knowing*', cols: ['Course', 'Best for', 'Cost', 'Time'], acc: 2, gap: 2.6, rows: [
    ['Anthropic AI Fluency', 'Anyone using AI at work', 'Free', '3 to 4 hours'],
    ['Google AI Essentials', 'Complete beginners', 'Coursera subscription', 'Under 10 hours'],
    ['Google AI Professional Certificate', 'Using AI day to day, with a project', '$49/month (US)', 'About 8 to 13 hours'],
    ['Microsoft Azure AI Fundamentals', 'Microsoft workplaces', 'Free learning, paid exam', 'Exam is now AI-901']],
    foot: 'Checked December 2026. UK prices can differ. AI-901 replaced AI-900 in June 2026.' },
  { video: V3, id: '05-so-what', type: 'statement', text: 'The *"so what"* test', sub: 'By the end, what will I have *made* that I can show someone?' },
  { video: V3, id: '06-cert-vs-project', type: 'compare', title: 'What people *ask you about*', gap: 1.8, left: { head: 'Certificate only', items: ['A PDF on LinkedIn', '"I did a course"', 'Easy to forget'] },
    right: { head: 'Certificate + project', items: ['A real task from your work', '"Here\'s what I tried and what happened"', 'Something to talk about in interviews'] } },
  { video: V3, id: '07-ranking', type: 'bullets', eyebrow: 'My ranking', title: 'Where I\'d put my *time*', gap: 3.2, items: [
    { label: 'A small real project', text: 'Free, specific to you, and what people want to hear about' },
    { label: 'A short free course + project', text: 'Structure, as long as you build as you go' },
    { label: 'A paid certificate', text: 'Only if an employer asks, or you need the deadline' }] },
  { video: V3, id: '08-this-week', type: 'flow', eyebrow: 'This week', title: 'One course, *one real task*', nodes: [
    { ic: '1', label: 'Pick a free course' }, { ic: '2', label: 'Write down one real task' }, { ic: '3', label: 'Do module one' }, { ic: '4', label: 'Try it on the task' }] },

  // ---------- 04 AI agents ----------
  { video: V4, id: '01-title', type: 'title', eyebrow: 'No coding needed', title: 'AI agents, *explained simply*', sub: 'What they are, what they\'re not, and the skill you already have' },
  { video: V4, id: '02-recipe-vs-dinner', type: 'compare', title: 'A recipe vs *cooking dinner*', gap: 1.8, left: { head: 'Chatbot', items: ['Tells you the steps', 'You do the shopping', 'You do the cooking'] },
    right: { head: 'Agent', items: ['Checks the fridge', 'Gets what\'s missing', 'Cooks and tells you when it\'s ready'] } },
  { video: V4, id: '03-how-it-works', type: 'flow', eyebrow: 'What an agent does', title: 'Give it a *goal*, not a question', nodes: [
    { ic: '1', label: 'Goal' }, { ic: '2', label: 'Plans steps' }, { ic: '3', label: 'Uses tools', text: 'email, calendar, files, web' }, { ic: '4', label: 'Checks in' }, { ic: '5', label: 'Done' }] },
  { video: V4, id: '04-talks-acts', type: 'statement', text: 'A chatbot *talks*. An agent *acts*.' },
  { video: V4, id: '05-agent-instruction', type: 'compare', title: 'How you *ask* changes', gap: 2.2, left: { head: 'Chatbot', items: ['"Write an email rescheduling the team meeting"'] },
    right: { head: 'Agent', items: ['"Find a time next week when the four of us are free, send the invite, and tell me if anyone declines"'] } },
  { video: V4, id: '06-examples', type: 'bullets', eyebrow: 'Already happening at work', title: 'Agents you\'d *recognise*', gap: 3.2, items: [
    { label: 'Sort', text: 'Read customer emails, draft the easy replies, flag the tricky ones' },
    { label: 'Summarise', text: 'Pull numbers from three spreadsheets into a weekly report' },
    { label: 'Book', text: 'Check your calendar, compare trains, send tickets for approval' }] },
  { video: V4, id: '07-tools', type: 'table', eyebrow: 'Where you\'ll find them', title: 'In tools you *already use*', cols: ['Tool', 'Agent feature', 'What it does'], gap: 2.6, rows: [
    ['Microsoft 365 Copilot', 'Copilot Cowork', 'Multi-step tasks across Outlook, Word, Excel and Teams'],
    ['Claude', 'Claude Cowork', 'Works through tasks on your computer and files'],
    ['ChatGPT', 'Agent tasks', 'Hand over a bigger job with a clear outcome']],
    foot: 'Names change often. Check what your workplace has approved.' },
  { video: V4, id: '08-intern', type: 'statement', text: 'Think of it as a very keen *new intern*', sub: 'Fast and tireless, but vague instructions get filled in with guesses.' },
  { video: V4, id: '09-brief', type: 'steps', eyebrow: 'The BRIEF checklist', title: 'How to *manage* an agent', gap: 3.4, items: [
    { k: 'B', label: 'Boundaries', text: 'What it can touch, and what it can\'t' },
    { k: 'R', label: 'Result', text: 'What done looks like, exactly' },
    { k: 'I', label: 'Information', text: 'What it needs to know that it can\'t guess' },
    { k: 'E', label: 'Escalation', text: 'When it must stop and ask you' },
    { k: 'F', label: 'Feedback', text: 'How you\'ll check it and improve it' }] },
  { video: V4, id: '10-start', type: 'flow', eyebrow: 'Where to start', title: 'One *boring* task', nodes: [
    { ic: '1', label: 'Pick a low-risk task' }, { ic: '2', label: 'Write a BRIEF' }, { ic: '3', label: 'Try it' }, { ic: '4', label: 'Watch it closely' }] },

  // ---------- 05 Claude for beginners ----------
  { video: V5, id: '01-title', type: 'title', eyebrow: 'No coding needed', title: 'Claude for *complete beginners*', sub: 'Four real work tasks, step by step' },
  { video: V5, id: '02-tour', type: 'bullets', eyebrow: 'Quick tour', title: 'What you\'re *looking at*', gap: 3, marks: ['💬', '📁', '📎', '⚙'], items: [
    { label: 'The chat box', text: 'Where you type, just like ChatGPT' },
    { label: 'Projects', text: 'A folder with a memory. Free accounts get up to *five*' },
    { label: 'Upload files', text: 'PDFs, Word documents, notes' },
    { label: 'Settings', text: 'Tell Claude about you once, so you don\'t repeat it' }] },
  { video: V5, id: '03-privacy', type: 'statement', text: 'No *confidential* data', sub: 'No patient details, client names or anything your workplace hasn\'t approved.' },
  { video: V5, id: '04-task1-tidy', type: 'prompt', eyebrow: 'Task 1', title: 'Tidy a *messy document*', label: 'Upload the document, then type', cps: 34,
    prompt: 'Please rewrite this so it\'s clear for someone reading it for the first time. Keep all the important facts, cut the repetition, and use short headings. Before you start, tell me who you think the reader is, and check with me.',
    mark: 'Before you start, tell me who you think the reader is, and check with me.' },
  { video: V5, id: '05-task2-roleplay', type: 'prompt', eyebrow: 'Task 2', title: 'Rehearse a *difficult conversation*', label: 'Type', cps: 34,
    prompt: 'I need to tell my manager I want to reduce my hours. Play my manager, who is supportive but worried about cover. Ask me one question at a time and push back where a real manager would.',
    mark: 'push back where a real manager would.' },
  { video: V5, id: '06-task2-debrief', type: 'prompt', eyebrow: 'Task 2', title: 'Then ask for *honest feedback*', label: 'When you\'re done', cps: 34,
    prompt: 'What did I say that worked, and where did I sound unsure?' },
  { video: V5, id: '07-task3-plan', type: 'prompt', eyebrow: 'Task 3', title: 'Turn notes into a *plan*', label: 'Paste your notes, then type', cps: 34,
    prompt: 'Turn these notes into a simple plan for the next four weeks. For each week, give me no more than three actions, and flag anything that depends on someone else.',
    mark: 'no more than three actions' },
  { video: V5, id: '08-task4-interview', type: 'prompt', eyebrow: 'Task 4 (my favourite)', title: 'Let Claude *interview you*', label: 'Type', cps: 34,
    prompt: 'I want to write a short bio for LinkedIn. Interview me with one question at a time until you have enough to write it. Ask at least eight questions.',
    mark: 'Interview me with one question at a time' },
  { video: V5, id: '09-instructions', type: 'prompt', eyebrow: 'Setting 1', title: 'Tell Claude *how you like it*', label: 'Settings → Instructions for Claude', cps: 34,
    prompt: 'Write in plain, warm British English. Avoid corporate jargon. Keep answers short unless I ask for detail.' },
  { video: V5, id: '10-styles', type: 'bullets', eyebrow: 'Setting 2', title: 'Pick a *style*', gap: 2.4, marks: ['A', 'B', 'C', 'D'], items: [
    { label: 'Formal', text: 'Clear and polished' }, { label: 'Concise', text: 'Shorter and more direct' },
    { label: 'Explanatory', text: 'Good when you\'re learning something new' }, { label: 'Custom', text: 'Built from a sample of *your* writing' }] },
  { video: V5, id: '11-try-four', type: 'statement', text: 'Try task *four* first', sub: 'Ask Claude to interview you about something you need to write this week.' },

  // ---------- 06 Gemini Notebook (NotebookLM) ----------
  { video: V6, id: '01-title', type: 'title', eyebrow: 'Free AI tool', title: 'Turn any document into a *podcast*', sub: 'NotebookLM, now called Gemini Notebook' },
  { video: V6, id: '02-renamed', type: 'statement', text: 'NotebookLM is now *Gemini Notebook*', sub: 'Same tool, new name. Google renamed it in July 2026.' },
  { video: V6, id: '03-difference', type: 'compare', title: 'Why it\'s *different*', gap: 1.8, left: { head: 'ChatGPT or Claude', items: ['Answers from everything it learned', 'Hard to see where an answer came from'] },
    right: { head: 'Gemini Notebook', items: ['Answers only from *your* documents', 'Shows the exact sentence it used'] } },
  { video: V6, id: '04-setup', type: 'flow', eyebrow: 'Setting it up', title: 'One notebook = *one ring binder*', nodes: [
    { ic: '1', label: 'Sign in', text: 'with a Google account' }, { ic: '2', label: 'New notebook' }, { ic: '3', label: 'Add sources' }, { ic: '4', label: 'Ask or listen' }] },
  { video: V6, id: '05-sources', type: 'bullets', check: true, eyebrow: 'What you can add', title: 'Sources', gap: 2.2, items: [
    'PDFs and uploaded files', 'Google Docs', 'Website links', 'YouTube videos', 'Text you paste in'] },
  { video: V6, id: '06-limits-free', type: 'statement', text: 'Free plan: up to *50 sources* per notebook', sub: 'Each source can be up to 500,000 words. Only upload what you\'re allowed to share.' },
  { video: V6, id: '07-audio-prompt', type: 'prompt', eyebrow: 'Use 1: audio overview', title: 'Tell it *who\'s listening*', label: 'Customise before you generate', cps: 32,
    prompt: 'Focus on what\'s changed since the last version and what it means for someone working in a small team. Keep it practical.', mark: 'Keep it practical.' },
  { video: V6, id: '08-citations', type: 'statement', text: 'Click the number, *see the source*', sub: 'Always click through on anything you\'re going to act on.' },
  { video: V6, id: '09-quiz-prompt', type: 'prompt', eyebrow: 'Use 3: learn something new', title: 'Make it *quiz you*', label: 'In the chat', cps: 32,
    prompt: 'Quiz me with five questions on the most important points, one at a time. Tell me what I missed after each answer.' },
  { video: V6, id: '10-sunday', type: 'flow', eyebrow: 'A simple weekly routine', title: 'The *Sunday notebook*', nodes: [
    { ic: 'Sunday', label: 'Add this week\'s reading' }, { ic: 'Sunday', label: 'Make an audio overview' }, { ic: 'Monday', label: 'Listen on the go' }, { ic: 'Any day', label: 'Check details in chat' }] },
  { video: V6, id: '11-limits', type: 'bullets', eyebrow: 'Be honest about it', title: 'What it\'s *not* good at', gap: 3, items: [
    { label: 'Confident hosts', text: 'They can sound sure even when they\'ve slightly misread something' },
    { label: 'Only as good as your sources', text: 'Out of date in, out of date out' },
    { label: 'No replacement for reading', text: 'Still read the parts you\'ll act on' }] },

  // ---------- 07 Health professionals ----------
  { video: V7, id: '01-title', type: 'title', eyebrow: 'No coding needed', title: 'AI jobs for *nurses, pharmacists* and health professionals', sub: 'It\'s not just doctors' },
  { video: V7, id: '02-satnav', type: 'compare', title: 'The map vs *the driver*', gap: 1.8, left: { head: 'The textbook', items: ['Technically correct', 'Same for every ward', 'Misses real life'] },
    right: { head: 'You', items: ['Know what "a bit off" means', 'Know which interactions catch people out', 'Know where a system slows people down'] } },
  { video: V7, id: '03-six-roles', type: 'steps', eyebrow: 'Six roles to know', title: 'Where you *fit*', gap: 2.8, items: [
    { k: '1', label: 'Clinical AI trainer or evaluator', text: 'Review AI answers to health questions' },
    { k: '2', label: 'Medical data annotator', text: 'Label clinical information' },
    { k: '3', label: 'Clinical safety', text: 'Check health software is safe to use' },
    { k: '4', label: 'Clinical informatics', text: 'Choose, set up and improve digital systems' },
    { k: '5', label: 'Medicines AI', text: 'Check AI that gives medicines advice' },
    { k: '6', label: 'Health tech product', text: 'Test features and train staff' }] },
  { video: V7, id: '04-cso', type: 'statement', size: 88, text: 'UK Clinical Safety Officer: any *registered clinician*', sub: 'Registered with a professional body like the NMC, GPhC or HCPC, plus CSO training. It\'s not just for doctors.' },
  { video: V7, id: '05-fit', type: 'steps', eyebrow: 'The FIT check', title: 'Which one suits *you*?', gap: 3.4, items: [
    { k: 'F', label: 'Flexibility', text: 'A few evenings a month, or something bigger?' },
    { k: 'I', label: 'Interest', text: 'Spotting errors, or fixing systems and teaching?' },
    { k: 'T', label: 'Track record', text: 'What have you already done that counts?' }] },
  { video: V7, id: '06-already-counts', type: 'bullets', check: true, eyebrow: 'Write these down', title: 'This *already counts*', gap: 2.4, items: [
    'Being a link nurse or champion for a new system', 'Leading an audit', 'Writing a protocol or guideline', 'Training students or new starters', 'Spotting a safety issue and getting it fixed'] },
  { video: V7, id: '07-start', type: 'flow', eyebrow: 'Where I\'d start', title: 'Three things *this week*', nodes: [
    { ic: '1', label: '1 platform', text: 'that accepts your profession' }, { ic: '3', label: '3 LinkedIn profiles', text: 'nurse informaticist, CSO, clinical lead' }, { ic: '1', label: '1 list', text: 'of every system you helped bring in' }] },
  { video: V7, id: '08-dont-leave', type: 'statement', text: 'You don\'t have to *leave* your profession', sub: 'Most people start with a few hours on the side.' },

  // ---------- 08 AI governance ----------
  { video: V8, id: '01-title', type: 'title', eyebrow: 'No coding needed', title: 'AI governance: the AI job *nobody talks about*' },
  { video: V8, id: '02-highway-code', type: 'compare', title: 'The *highway code* for AI', gap: 1.8, left: { head: 'Engineers', items: ['Build the car'] },
    right: { head: 'Governance', items: ['Write the highway code', 'Set the speed limits', 'Do the MOT', 'Investigate the crash'] } },
  { video: V8, id: '03-four-words', type: 'bullets', check: true, eyebrow: 'The whole job, in four words', title: 'Making AI', gap: 2.2, items: ['Safe', 'Fair', 'Legal', 'Accountable'] },
  { video: V8, id: '04-eu-ai-act', type: 'table', eyebrow: 'Why it\'s growing', title: 'The EU AI Act *timeline*', cols: ['When', 'What'], acc: 0, gap: 2.4, rows: [
    ['Feb 2025', 'Banned uses of AI come into force'], ['Aug 2025', 'Rules for general-purpose AI models'], ['Dec 2027', 'Stand-alone high-risk AI, like hiring or education tools'], ['Aug 2028', 'High-risk AI built into regulated products, like medical devices']],
    foot: 'High-risk dates delayed under a deal provisionally agreed in May 2026. Check for the latest.' },
  { video: V8, id: '05-roles', type: 'steps', eyebrow: 'Five groups of roles', title: 'Titles vary, the *work* doesn\'t', gap: 2.8, items: [
    { k: '1', label: 'Policy and governance', text: 'Write the rules for using AI' },
    { k: '2', label: 'Risk and compliance', text: 'Assess what could go wrong' },
    { k: '3', label: 'Safety and assurance', text: 'Test and keep a record of risks' },
    { k: '4', label: 'Ethics and responsible AI', text: 'Fairness and bias' },
    { k: '5', label: 'Training and adoption', text: 'Help people use AI responsibly' }] },
  { video: V8, id: '06-who-fits', type: 'bullets', check: true, eyebrow: 'Who fits best', title: 'You might *already* do this', gap: 2.2, items: [
    'Clinical safety and quality improvement', 'HR and recruitment', 'Compliance, audit, legal and data protection', 'Education and safeguarding', 'Public sector policy'] },
  { video: V8, id: '07-question', type: 'statement', size: 92, text: '"What could go wrong, who could get hurt, and how do we *show* we\'ve thought about it?"', sub: 'That habit of mind is the core skill.' },
  { video: V8, id: '08-safe', type: 'steps', eyebrow: 'The SAFE start', title: 'Build towards it *without quitting*', gap: 3.4, items: [
    { k: 'S', label: 'Spot it at work', text: 'How is AI used, and is there a policy?' },
    { k: 'A', label: 'Ask to help', text: 'Join the group, or write a simple team guide' },
    { k: 'F', label: 'Find the language', text: 'Read one plain-English guide to AI risk' },
    { k: 'E', label: 'Evidence it', text: 'A short note every time you do something related' }] },
  { video: V8, id: '09-safely', type: 'statement', text: '"Have we thought about how we\'re using this *safely*?"', sub: 'Be the person at work who asks.' }
];
