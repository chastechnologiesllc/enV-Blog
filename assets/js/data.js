/* enV Blog — content data
   ------------------------------------------------------------------
   Everything editorial lives here, separate from behaviour:
     CATEGORIES        the ten tool categories
     ARTICLES          the 12 guides (search / filter / reader)
     YOUTUBE_TUTORIALS paste each tool's YouTube video ID here and
                       that tutorial card becomes a live embed
     TUTORIALS         the six tool-tutorial cards
     SHOWCASE_STYLES   Scene Studio style tabs in the hero
   Loaded before assets/js/main.js (classic scripts, no modules),
   so these vars are available to main.js. */

var CATEGORIES = [
  { name: "Developer", blurb: "JSON, encoding, APIs, configs, and code utilities.", icon: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>' },
  { name: "Design", blurb: "Markup, styles, layout checks, and interface building blocks.", icon: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.2 2.2M16.9 16.9l2.2 2.2M19.1 4.9l-2.2 2.2M7.1 16.9l-2.2 2.2"/>' },
  { name: "Business", blurb: "Documents, admin, and the numbers behind small teams.", icon: '<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>' },
  { name: "Finance & Calculators", blurb: "Calculators with clear units, assumptions, and checks.", icon: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01"/>' },
  { name: "Audio", blurb: "Record, clean, convert, and prepare sound for publishing.", icon: '<path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/>' },
  { name: "Video & Animation", blurb: "Animated scenes, clips, captions, and visual explainers.", icon: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3V9Z"/>' },
  { name: "Files & Data", blurb: "Zip, convert, encode, and organise files and data.", icon: '<path d="M4 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z"/>' },
  { name: "AI Tools", blurb: "Focused AI micro-tools, and how to check what they produce.", icon: '<path d="M12 3l1.8 4.6L18 9l-4.2 1.4L12 15l-1.8-4.6L6 9l4.2-1.4L12 3Z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/>' },
  { name: "Productivity", blurb: "Notes, shortcuts, and calmer ways to get through the day.", icon: '<path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z"/>' },
  { name: "Everyday Tools", blurb: "Conversions, calculations, and small jobs, handled plainly.", icon: '<path d="M4 10.5 12 3l8 7.5M6 9.5V21h12V9.5"/>' }
];

var ARTICLES = [
  {
    id: "start-here", category: "Productivity", date: "Dec 23, 2026", read: "6 min read",
    title: "One workspace for the small jobs that interrupt your day",
    excerpt: "Converting a file, checking a calculation, formatting JSON, trimming a clip — small jobs are where the day leaks away. Keep them in one calm place instead.",
    tags: "getting started workspace shortcuts productivity everyday",
    ctaTitle: "Build your shortcut list in enV",
    ctaText: "Open the tools you reach for most, and enV keeps them close for next time.",
    ctaLabel: "Open enV tools", ctaHref: "https://envtools.store/tools",
    takeaways: ["Small, scattered tasks cost more time than the task itself.", "Shortcuts to your most-used tools remove the daily search.", "Check each tool page to see whether it runs on your device."],
    body: [
      ["Why small jobs feel so expensive", "A two-minute conversion rarely takes two minutes. You search for a site, wait for it to load, dismiss pop-ups, wonder whether uploading your file is safe, then find your way back to what you were doing. The task was small; the detour was not. Multiply that by a week of calculations, file fixes, and format checks, and the lost time is real."],
      ["Keep the toolkit in one place", "enV brings workspaces and online tools for technical, creative, business, and everyday work into a single place, on web, Android, and iOS. Instead of remembering which site handled which job, you open enV, search for the tool, and get on with it. Open the tools you use most and they become your personal shortcuts, ready for the next interruption."],
      ["Know where the work happens", "Many enV tools process directly on your device, which matters when the file is a contract, a client export, or a personal document. Before you paste or upload anything sensitive anywhere, check what the tool says about processing. Our guides call this out plainly, and the tool pages do too."],
      ["A simple weekly routine", "Once a week, glance at the tools you actually opened. Pin the ones that earned it, drop the rest, and note any job you still handled elsewhere — there is probably an enV tool or guide for it. The goal is not a bigger toolkit. It is a quieter day."]
    ]
  },
  {
    id: "json-without-guesswork", category: "Developer", date: "Dec 22, 2026", read: "5 min read",
    title: "JSON without the guesswork: format, validate, and query before you ship",
    excerpt: "A wall of minified JSON hides the one broken comma that breaks everything. Here is a calm routine for reading, checking, and querying structured data.",
    tags: "json developer format validate query api data",
    ctaTitle: "Open JSON Studio in enV",
    ctaText: "Format, validate, query, and convert structured data in your browser.",
    ctaLabel: "Find developer tools", ctaHref: "https://envtools.store/tools",
    takeaways: ["Format first — structure you can see is structure you can debug.", "Validate before you query, so errors point at the real problem.", "Keep sample payloads small and representative when you test."],
    body: [
      ["Start by making it readable", "Minified JSON is for machines. The moment a human has to debug it, format it with consistent indentation so nesting is visible at a glance. Most payload bugs — a missing bracket, a value in the wrong object, a duplicated key — announce themselves once the structure is laid out properly."],
      ["Validate before you trust it", "Formatting is not validation. A payload can look tidy and still be invalid, or valid JSON that does not match the shape your code expects. Run it through a validator, fix what it reports from the top down, and only then start asking questions of the data. enV's JSON Studio is built for exactly this loop: format, validate, query, and convert in one place."],
      ["Query instead of scrolling", "For large payloads, stop scrolling and start querying. Pull out the one path you care about — a user record, a price field, an error object — and check its type and value in isolation. It is faster, and it stops you from eyeballing the wrong copy of a repeated structure."],
      ["A habit worth keeping", "Keep a tiny, known-good sample of each payload shape you work with. When something breaks, diff the broken payload against the sample. Nine times out of ten, the difference is the bug."]
    ]
  },
  {
    id: "scene-studio-animation", category: "Video & Animation", date: "Dec 21, 2026", read: "6 min read",
    title: "Scene Studio: turn a prompt or JSON into an animated scene",
    excerpt: "Explainers do not need a film crew. Scene Studio builds animated scenes from a prompt or JSON — here is how to get a clear, watchable result.",
    tags: "animation scene studio video explainer prompt json cartoon",
    ctaTitle: "Try Scene Studio in enV",
    ctaText: "Make animated scenes from a prompt or JSON, right in your browser.",
    ctaLabel: "Find video & animation tools", ctaHref: "https://envtools.store/tools",
    takeaways: ["One idea per scene keeps animations readable.", "Captions carry the message when sound is off.", "A short script beats a long one, every time."],
    body: [
      ["Animation is for clarity, not decoration", "The best explainer animations do one thing: make an idea visible. A process becomes a sequence, a comparison becomes two panels, a before-and-after becomes a single satisfying change. If a scene does not make the idea clearer, it is decoration — cut it."],
      ["From prompt or JSON to scene", "Scene Studio in enV makes animated scenes from a prompt or JSON, and works offline in your browser. Start with a plain description of what should happen, then refine: what appears first, what moves, what the viewer should read, and when. If you prefer precision, describing the scene as JSON gives you exact control over elements and timing."],
      ["Write for muted autoplay", "Most short video is first seen with the sound off. Put the key words on screen as captions, keep each line short, and let the animation show what the caption says. If the scene still makes sense muted, it will work anywhere."],
      ["Keep it short, then iterate", "Aim for the shortest scene that carries the idea. Watch it once at full speed, note the moment your attention drifts, and tighten there. Small, clear, and finished beats ambitious and abandoned."]
    ]
  },
  {
    id: "files-in-your-browser", category: "Files & Data", date: "Dec 20, 2026", read: "5 min read",
    title: "Zip, encode, convert: handling files in your browser, explained plainly",
    excerpt: "What actually happens when a tool runs in your browser instead of on a server — and how to choose the right approach for the file in front of you.",
    tags: "files zip encode convert browser privacy data base64",
    ctaTitle: "Open file tools in enV",
    ctaText: "Create ZIP archives, encode and decode data, and convert files with tools that state how they process your work.",
    ctaLabel: "Find file & data tools", ctaHref: "https://envtools.store/tools",
    takeaways: ["Browser-based tools can keep files on your device.", "Always check what a tool says about processing before uploading.", "Encoding is not encryption — know the difference."],
    body: [
      ["Two ways a tool can work", "When you use an online tool, the work happens either on a server you upload to, or locally in your browser. Browser-based processing means the file can stay on your device while the tool does its job. Many enV tools work this way, including tools for zipping files and encoding data — and each tool page says how it processes your work."],
      ["Zipping without the detour", "Bundling files into a ZIP archive is one of those jobs that should take seconds. With a browser-based tool, you select the files or folders, create the archive, and download it — no account, no upload queue, no wondering where copies of your documents went."],
      ["Encoding is not encryption", "Base64, URL encoding, and HTML entities are ways of representing data safely for transport. They are not secrecy. Anyone can decode Base64 in seconds, so never treat an encoded password or key as a protected one. enV's Encoding Studio handles UTF-8 data across these formats — use it for compatibility, not confidentiality."],
      ["A quick safety checklist", "Before using any file tool: check where processing happens, avoid uploading sensitive files to tools that do not say, and keep your originals until you have verified the output opens correctly."]
    ]
  },
  {
    id: "trust-a-calculator", category: "Finance & Calculators", date: "Dec 19, 2026", read: "5 min read",
    title: "Before you trust a calculator: units, assumptions, and sanity checks",
    excerpt: "A calculator is only as good as the numbers you feed it. Three checks that catch most wrong answers before they cost you anything.",
    tags: "calculator finance money units assumptions check",
    ctaTitle: "Use enV calculators with confidence",
    ctaText: "Confirm the field labels, units, and assumptions, then check the output before relying on it.",
    ctaLabel: "Find calculators", ctaHref: "https://envtools.store/tools",
    takeaways: ["Units first: months versus years changes everything.", "Read the assumptions — they are part of the answer.", "Sanity-check the result against a rough estimate."],
    body: [
      ["Check the units before the numbers", "The most common calculator mistake is not arithmetic — it is units. A rate entered as a monthly figure into an annual field, a length in centimetres where metres were expected, a term in months read as years. Before you type anything, read every field label and confirm the unit it expects."],
      ["Assumptions are part of the answer", "Every financial calculator assumes something: how interest compounds, whether payments are at the start or end of a period, what is rounded and when. Those assumptions are not fine print; they are half the result. If a tool does not state them, treat its answer as a rough guide, not a decision."],
      ["Sanity-check with a rough estimate", "Before trusting a precise-looking answer, estimate the same thing crudely in your head. If the calculator says a loan payment is a tenth of your estimate, one of you dropped a zero — find out which before you act. Precision is not accuracy."],
      ["Write down what you entered", "For anything that matters, note the inputs alongside the result. When the number is questioned later — by you, a partner, or an accountant — you can reproduce it instead of guessing."]
    ]
  },
  {
    id: "markup-style-studio", category: "Design", date: "Dec 18, 2026", read: "5 min read",
    title: "Markup & Style Studio: inspect HTML and CSS without opening a full IDE",
    excerpt: "Sometimes you just need to see what a snippet does. A lightweight studio for formatting and previewing markup beats a heavyweight setup.",
    tags: "design html css markup style preview web",
    ctaTitle: "Open Markup & Style Studio",
    ctaText: "Format and inspect HTML, CSS, JavaScript, XML, YAML, and Markdown previews in enV.",
    ctaLabel: "Find design tools", ctaHref: "https://envtools.store/tools",
    takeaways: ["Preview early: small snippets, checked visually.", "Formatting reveals structure that raw code hides.", "Accessibility is a design check, not an afterthought."],
    body: [
      ["The snippet problem", "A lot of design work happens in fragments: a card layout from a tutorial, a button style from a colleague, a table that needs to look right in an email. Opening a full development environment for a twenty-line snippet is overkill — and often where the snippet gets abandoned."],
      ["Format, inspect, preview", "Markup & Style Studio in enV formats and inspects HTML, CSS, JavaScript, XML, YAML, and Markdown, with preview alongside. Paste the fragment, tidy the formatting so the structure is visible, then look at what it actually renders. Most layout surprises are obvious the moment you see them."],
      ["Check the details that matter", "While you are looking: is the text readable at small sizes, does the layout survive a narrow width, can you tell what is clickable? These are design questions, and a quick preview answers them faster than reading code ever will."],
      ["Take the cleaned version with you", "Once the snippet behaves, copy the formatted version back into your project. You get tidy, predictable markup — and a habit of checking fragments before they become pages."]
    ]
  },
  {
    id: "ai-micro-tools", category: "AI Tools", date: "Dec 17, 2026", read: "6 min read",
    title: "AI micro-tools: what they do, what they don't, and how to check the output",
    excerpt: "Small, focused AI tools are genuinely useful — when you know their edges. A practical guide to getting value without getting misled.",
    tags: "ai tools micro-tools check output prompts",
    ctaTitle: "Explore AI tools in enV",
    ctaText: "Focused tools for focused jobs, with guidance on checking what they produce.",
    ctaLabel: "Find AI tools", ctaHref: "https://envtools.store/tools",
    takeaways: ["Narrow tools beat general chat for repeatable jobs.", "Verify facts, numbers, and names — always.", "Your judgement is the final step, not an optional one."],
    body: [
      ["Small tools, clear jobs", "An AI micro-tool does one defined job: summarise this, rewrite that, extract these fields, draft a first version. Because the job is narrow, the output is easier to judge than a free-form chat answer — and easier to repeat the same way tomorrow."],
      ["Where they shine, where they don't", "Micro-tools are strong at transformation: shortening, reformatting, rephrasing, classifying. They are weak at truth. A fluent summary can still invent a detail, and a confident number can still be wrong. The more a result looks finished, the more carefully it deserves checking."],
      ["A simple checking routine", "Read the output against the source, not against your hopes. Verify names, numbers, and dates individually. If the tool made a claim you cannot trace back to your input, treat it as a suggestion to investigate, not a fact to publish."],
      ["Keep the human in the loop", "Use AI output as a strong first draft and your own review as the final step. That combination — machine speed, human judgement — is where these tools earn their place in a workflow."]
    ]
  },
  {
    id: "five-minute-admin-kit", category: "Business", date: "Dec 16, 2026", read: "5 min read",
    title: "The five-minute admin kit: documents, numbers, and files for small teams",
    excerpt: "Small teams drown in small admin. A short kit of go-to tools and habits that keeps documents, figures, and files moving.",
    tags: "business admin documents small team invoices files",
    ctaTitle: "Open business tools in enV",
    ctaText: "Documents, calculations, and file handling for everyday business work, in one place.",
    ctaLabel: "Find business tools", ctaHref: "https://envtools.store/tools",
    takeaways: ["Standardise the repeat jobs; improvise the rest.", "One shared place for tools beats five personal bookmarks.", "Check figures twice when money leaves the building."],
    body: [
      ["Admin is a workflow, not a pile", "Invoices, quotes, conversions, renamed files, quick calculations — none of it is hard, but all of it interrupts. The fix is not working faster; it is deciding in advance how each repeat job gets done, so nobody reinvents it under pressure."],
      ["Build the kit", "List the ten admin jobs your team does every week. For each one, pick the tool and write down the steps in two lines. Keep the list where everyone can find it. enV helps here because the tools live in one place with consistent behaviour, so the kit is a set of shortcuts rather than a museum of websites."],
      ["Numbers deserve a second look", "Any figure that leaves the building — a quote, an invoice total, a tax estimate — gets checked by a second pair of eyes or a second method. It takes a minute and it is the cheapest quality control there is."],
      ["Files with names that mean something", "Agree a naming pattern and stick to it: date, client, document, version. Future-you, searching at midnight before a deadline, will be grateful."]
    ]
  },
  {
    id: "clean-up-audio", category: "Audio", date: "Dec 15, 2026", read: "5 min read",
    title: "Clean up audio in the browser: a practical checklist before you publish",
    excerpt: "Listeners forgive a lot, but not muddy sound. A short checklist for preparing voice and audio that people actually finish.",
    tags: "audio voice podcast clean convert publish",
    ctaTitle: "Open audio tools in enV",
    ctaText: "Prepare, convert, and check audio for publishing, right from your browser.",
    ctaLabel: "Find audio tools", ctaHref: "https://envtools.store/tools",
    takeaways: ["Consistent volume matters more than fancy effects.", "Trim silence at the start — first seconds decide.", "Listen once on phone speakers before you publish."],
    body: [
      ["Start with the recording you have", "Most audio problems are level problems: too quiet, too loud, or swinging between the two. Before reaching for effects, get the volume consistent and the loudest moments safely below clipping. That alone makes a recording sound intentional."],
      ["Trim the edges", "Dead air at the start loses listeners, and a trailing tail of silence feels unfinished. Trim both, and cut the long pauses that add nothing. Tight audio respects the listener's time, and they can tell."],
      ["Convert with intent", "Publish in the format your platform expects, at a sensible quality setting. Bigger files are not better files — they are slower downloads. Keep an uncompressed or high-quality master for yourself, and export the publish copy from it."],
      ["The phone-speaker test", "Before publishing, listen once on the worst speaker your audience might use — usually a phone. If the voice is clear there, it will be clear anywhere."]
    ]
  },
  {
    id: "everyday-conversions", category: "Everyday Tools", date: "Dec 14, 2026", read: "4 min read",
    title: "Everyday conversions and calculations, minus the ad-covered detour",
    excerpt: "Grams to cups, miles to kilometres, a tip split three ways — the small maths of daily life, handled quickly and calmly.",
    tags: "everyday conversions calculator units cooking travel",
    ctaTitle: "Open everyday tools in enV",
    ctaText: "Conversions and calculations for daily life, without the detour.",
    ctaLabel: "Find everyday tools", ctaHref: "https://envtools.store/tools",
    takeaways: ["Know which unit you have and which you need.", "Round sensibly — cooking forgives, chemistry does not.", "Save the conversions you repeat as shortcuts."],
    body: [
      ["The detour problem", "Searching for a quick conversion usually means landing on a page wrapped in ads, cookie banners, and three other calculators you did not ask for. The answer takes five seconds; the page takes thirty. It is a small tax, paid daily."],
      ["Convert with the units in sight", "Most conversion errors come from mixing up direction — converting to the unit you already have. Say it plainly before you type: I have grams, I need cups. Then check the answer is in the right ballpark. A cup of flour is roughly 120 grams, not 12 and not 1,200."],
      ["Round like a human", "Everyday answers rarely need four decimal places. Round to what you can actually measure: the nearest spoon, the nearest minute, the nearest coin. Precision you cannot use is just noise."],
      ["Keep your regulars close", "If you convert the same things every week — a recipe scale, a commute distance, a currency — keep those tools as shortcuts in enV and skip the search entirely."]
    ]
  },
  {
    id: "privacy-first-tools", category: "Everyday Tools", date: "Dec 13, 2026", read: "6 min read",
    title: "A privacy-first approach to everyday online tools",
    excerpt: "You should not have to upload a personal document to a stranger's server to rename it. How to think about where your data goes.",
    tags: "privacy offline browser on-device security everyday",
    ctaTitle: "Explore enV tools",
    ctaText: "Many enV tools process directly on your device. Check each tool page to see how it handles your work.",
    ctaLabel: "Explore enV tools", ctaHref: "https://envtools.store/tools",
    takeaways: ["Where processing happens is a privacy decision.", "On-device tools keep files off other people's servers.", "If a tool will not say, assume the worst and move on."],
    body: [
      ["The question nobody asks", "Every online tool asks for something: a file, a paste, a number. The question worth asking back is where that something goes. On a server, your document travels, sits in someone else's storage, and depends on their deletion policy. In your browser, it can stay exactly where it started — on your device."],
      ["On-device by design", "Many enV tools process directly on your device, and enV states this plainly rather than burying it. That is the right default for everyday jobs: converting, calculating, formatting, and organising rarely need a server at all, so the safest architecture is the one that never sends your data anywhere."],
      ["Not everything can be local — and that is fine", "Some work genuinely needs shared resources, and that is where transparency matters most: what is sent, why, and what it costs. Honest tools explain this before you start, not after. It is the same principle behind enV's provisional token estimates — say what is expected, up front."],
      ["A habit for every tool, everywhere", "Before pasting anything sensitive into any website, look for a plain statement of how processing works. If you cannot find one, that silence is your answer."]
    ]
  },
  {
    id: "understanding-env-tokens", category: "Business", date: "Dec 12, 2026", read: "5 min read",
    title: "Understanding enV tokens and estimates",
    excerpt: "What enV Token is, what it is not, and why estimates are shown before anything is charged. The plain-language version.",
    tags: "token tokens estimate pricing charges business",
    ctaTitle: "Read the official token guide",
    ctaText: "The full, current explanation of enV Token, estimates, and status lives in the token guide on enV.",
    ctaLabel: "Read the token guide", ctaHref: "https://envtools.store/token-guide",
    takeaways: ["enV Token is a proposed usage-accounting unit, not crypto.", "100 tokens = $1.00 is a reference for estimation only.", "Real-money purchases are currently disabled."],
    body: [
      ["What enV Token is", "enV Token is a proposed usage-accounting unit for eligible operations in enV. When an operation uses shared resources, tokens give that usage a common measure, so the expected cost can be estimated and shown before you run it. Think of it as a meter, not a currency."],
      ["What it is not", "enV Token is not a cryptocurrency. It is not tradable, not an investment, and not something to speculate on. It exists to make usage visible and predictable inside enV — nothing more."],
      ["How estimates work", "Estimates are provisional: they help you plan, and they may be revised as the system is finalised. For estimation only, the reference rate is 100 tokens = $1.00, so an operation estimated at 250 tokens represents about $2.50 of reference value. That is a planning figure, not a price tag."],
      ["Current status, stated clearly", "Real-money purchases are currently disabled, and charging is not live. If that changes, it will be announced clearly on enV first, with the details in the token guide. Until then, treat every estimate as exactly what it says it is: provisional."]
    ]
  }
];

/* YOUTUBE TUTORIALS — paste each tool's YouTube video ID here (the part after watch?v= or youtu.be/).
   The moment an ID is added, that card becomes a live YouTube embed automatically. */
var YOUTUBE_TUTORIALS={"scene-studio":"","json-studio":"","calculators":"","files-data":"","audio":"","ai-tools":""};
var TUTORIALS=[
{slug:"scene-studio",tool:"Scene Studio",category:"Video & Animation",title:"Make an animated scene from a prompt",blurb:"Explanatory, anime, 2D, 2.5D, 3D, or cartoon — watch an idea become a finished animated scene.",href:"https://envtools.store/tools/video/scene-studio",icon:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3V9Z"/>'},
{slug:"json-studio",tool:"JSON Studio",category:"Developer",title:"Format, validate & query JSON in seconds",blurb:"Paste a messy payload, spot the broken comma, and pull out exactly the path you need.",href:"https://envtools.store/tools",icon:'<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>'},
{slug:"calculators",tool:"Calculators",category:"Finance & Calculators",title:"Trust the answer: units & checks first",blurb:"The three checks that catch wrong calculator answers before they cost you anything.",href:"https://envtools.store/tools",icon:'<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01"/>'},
{slug:"files-data",tool:"Files & Data",category:"Files & Data",title:"Zip, encode & convert — right in your browser",blurb:"Handle files without uploading them to a stranger's server. Here's how it works.",href:"https://envtools.store/tools",icon:'<path d="M4 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z"/>'},
{slug:"audio",tool:"Audio Tools",category:"Audio",title:"Clean up audio before you publish",blurb:"Levels, trims, and the phone-speaker test — sound people actually finish listening to.",href:"https://envtools.store/tools",icon:'<path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/>'},
{slug:"ai-tools",tool:"AI Tools",category:"AI Tools",title:"AI micro-tools, checked like a pro",blurb:"Small focused tools for repeatable jobs — and how to verify everything they produce.",href:"https://envtools.store/tools",icon:'<path d="M12 3l1.8 4.6L18 9l-4.2 1.4L12 15l-1.8-4.6L6 9l4.2-1.4L12 3Z"/>'}
];

var SHOWCASE_STYLES={
"explanatory":["Explanatory","Explain anything, animated.","Prompt or JSON in — a clear animated scene out."],
"anime":["Anime","Anime-style stories, scene by scene.","Expressive characters, built in your browser."],
"2d":["2D","Clean 2D animation, no rigging.","Drawn scenes with captions and audio, exported to MP4."],
"25d":["2.5D","Depth and parallax, effortlessly.","Layered scenes that move like a camera gliding through them."],
"3d":["3D","Real models. Real light.","3D scenes from a prompt — no GPU rig, no render farm."],
"cartoon":["Cartoon","Cartoon energy for every idea.","Playful characters that make any topic watchable."]};
