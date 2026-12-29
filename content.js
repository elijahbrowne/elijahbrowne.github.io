// Site copy, originally from elijahbrowne.com (spelling fixed Sept 2026).
export const SITE = "https://www.elijahbrowne.com";
export const RESUME = "Browne_Elijah_Resume.pdf";
export const EMAIL = "mailto:elijahbrowne48@gmail.com?";
export const LINKEDIN = "https://www.linkedin.com/in/elijahb0509/";
export const TAGLINE = "Educator · Instructional Designer";

export const IMG = {
  wolf: "images/wolf-in-your-inbox/cover.jpg",
  home: "images/headshot.jpg",
  shoppers: "images/shoppers/slide-1.jpg",
  email: "images/email/cover.jpg",
  payment: "images/payment/cover.jpg",
  microlearning: "images/gemini-microlearning/cover.jpg",
  stuartHall: "images/stuart-hall/cover.jpg",
  taskMonsters: "images/task-monsters/cover.jpg",
  smartphone: "images/smartphone/cover.jpg",
  fernwood: "images/fernwood/call.jpg",
  oakferry: "images/oakferry/cover.jpg",
};

// Home page short intro.
export const INTRO = "I’m an educator and instructional designer with two-plus years of secondary teaching and a background in educational media. I design learning that starts with the learner: clear objectives, real-world practice, and technology used with purpose. One of my classroom assignments was featured in the 2024 EDUCAUSE Horizon Report: Teaching and Learning Edition.";

export const ABOUT = [
  "I’m an instructional designer and educator who enjoys bringing together education, technology, and creativity to create meaningful learning experiences.",
  "Currently, I’m an instructional designer at Voxxy, an event management startup, where I design onboarding that helps new customers learn the platform. I also teach life skills to high school students. Teaching has shown me how to look at learning from the learner’s perspective: what makes something engaging, intuitive, accessible, and worth their time. My background in instructional technology and multimedia lets me approach design from both an educational and a technical perspective.",
  "One of my classroom assignments, the For-Against-Neutral Assignment, was featured in the [2024 EDUCAUSE Horizon Report: Teaching and Learning Edition](https://library.educause.edu/resources/2024/5/2024-educause-horizon-report-teaching-and-learning-edition).",
  "I’m passionate about designing experiences that don’t just deliver information, but help people understand, explore, and apply what they learn.",
];

export const PUBLICATIONS = [
  { t: "#SEEDTalks: Election 2024", sub: "SEED Coalition · 2024" },
  { t: "The For-Against-Neutral Assignment", sub: "News Literacy Across the Undergraduate Curriculum/ Bloomsbury Publishing · 2024", href: "https://www.bloomsbury.com/us/news-literacy-across-the-undergraduate-curriculum-9798216172130/" },
  { t: "For-Against-Neutral Assignment", sub: "2024 EDUCAUSE Horizon Report | Teaching and Learning Edition · 2024", href: "https://library.educause.edu/resources/2024/5/2024-educause-horizon-report-teaching-and-learning-edition" },
  { t: "An Introduction to Urban Soil Contaminants of Concern", sub: "New York Hall of Science · 2018", href: "https://bronxriver.org/resource/an-introduction-to-urban-soil-contaminants-of-concern" },
];
export const CERTS = [
  { t: "How to Conduct a Learning Needs Analysis", sub: "Udemy · 2026", href: "https://www.udemy.com/certificate/UC-2a0d90ba-74b5-49ee-b369-a3f7ab8031a2/" },
  { t: "Learning and Development (L&D) with Generative AI", sub: "Udemy · 2026", href: "https://www.udemy.com/certificate/UC-ac92c8cc-e8c6-4563-991c-21dcf7d8d29a/" },
  { t: "xAPI Fundamentals - Track Learning with Greater Detail", sub: "Udemy · 2026", href: "https://www.udemy.com/certificate/UC-fd624d8c-e995-44aa-8237-6b4de0d0b103/" },
  { t: "Let's Create a Course in Articulate Storyline 3 / 360", sub: "Udemy · 2026", href: "https://www.udemy.com/certificate/UC-f3b1b77e-19f1-4108-822e-06e7d4c3c6a4/" },
  { t: "Accessible Elearning in Articulate 360", sub: "LinkedIn Learning · 2026" },
  { t: "Elearning Essentials: Instructional Design", sub: "LinkedIn Learning · 2026" },
];
// About page "Skills": grouped by project stage. `projects` are slugs (the count is how many); `cert` names a CERTS entry.
// About page skills. `tags` are project skill or tool labels from PROJECTS; each skill links to every project tagged with one of them.
export const SKILLS = [
  { stage: "Analyze", items: [
    { t: "Stakeholder and SME collaboration", d: "Working with experts and stakeholders to get the content right.", tags: ["Stakeholder Collaboration"] },
    { t: "Needs analysis", d: "Finding the gap between current and needed performance.", cert: "How to Conduct a Learning Needs Analysis" },
  ]},
  { stage: "Design", items: [
    { t: "Curriculum design", d: "Planning the goals, sequence and content of a course.", tags: ["Curriculum Design", "Backward Design", "ADDIE"] },
    { t: "Scenario-based learning", d: "Teaching through realistic, branching situations.", tags: ["Scenario-Based Learning"] },
    { t: "Assessment design", d: "Writing quizzes, knowledge checks and rubrics.", tags: ["Assessment Design"] },
    { t: "Onboarding programs", d: "Getting new hires or customers up to speed.", tags: ["Onboarding Design"] },
    { t: "Storyboarding and scripting", d: "Planning screens, visuals and narration.", tags: ["Storyboarding"] },
  ]},
  { stage: "Develop", items: [
    { t: "eLearning and microlearning", d: "Building self-paced courses and short modules.", tags: ["Microlearning", "eLearning Development", "Articulate Storyline 360", "Articulate Rise 360", "SCORM"] },
    { t: "Job aids", d: "Quick guides and tools people use on the job.", tags: ["Performance Support"] },
    { t: "AI-assisted design", d: "Using AI tools to speed up design and content creation.", tags: ["AI-Assisted Design", "AI-Assisted Learning"] },
    { t: "Video-based learning", d: "Teaching through instructional and walkthrough videos.", tags: ["Video Production"] },
    { t: "Help documentation", d: "Writing help articles and organizing a help library." },
  ]},
  { stage: "Deliver", items: [
    { t: "Facilitation", d: "Leading live sessions and workshops. Two-plus years of secondary teaching." },
    { t: "Presenting", d: "Presenting ideas clearly to a group, including #SEEDTalks: Election 2024." },
    { t: "Product training", d: "Teaching users or staff how a product works." },
  ]},
];
export const BUILDING = [
  { t: "Learning analytics and evaluation", d: "Measuring whether training worked.", cert: "xAPI Fundamentals - Track Learning with Greater Detail" },
  { t: "Project management", d: "Planning scope, timelines and deliverables." },
  { t: "Adult learning principles", d: "Designing for how adults learn." },
  { t: "Accessible design", d: "Making learning usable for everyone (UDL, WCAG, 508)." },
];
export const AWARDS = [
  { t: "Student Production Award for Short or Long Form Video Essay", sub: "National Academy of Television Arts & Sciences Upper Midwest Foundation · 2025" },
  { t: "Celebrating Scholarship and Creativity Day Spotlight", sub: "College of Saint Benedict's and Saint John's University · 2024" },
  { t: "Student Production Award for Music Video", sub: "National Academy of Television Arts & Sciences Upper Midwest Foundation · 2023" },
  { t: "Student Production Award for Public Affairs/Community Service", sub: "National Academy of Television Arts & Sciences Upper Midwest Foundation · 2023" },
];

const P = SITE + "/project-page/";

// Project page cards. `slug` => built-in detail page; `ext` => opens original site page.
export const PROJECTS = [
  { title: "Oakferry Emerging Talent Program", slug: "oakferry-emerging-talent-program", img: IMG.oakferry, skills: ["Onboarding Design", "Performance Support", "Microlearning", "AI Simulation Design", "Video Production", "Storyboarding", "Character Design", "AI-Assisted Design", "Assessment Design", "Feedback Design"], tools: ["Camtasia", "Claude", "Devlin.ai", "SCORM", "Moodle"], blurb: "An interactive town map that guides new grads through their first 90 days on the job, with videos, an AI practice conversation, sample documents and checklists.", imgPos: "left top", cta: "Read More" },
  { title: "Turning Shoppers into Cardholders", slug: "turning-shoppers-into-cardholders", img: IMG.shoppers, skills: ["Scenario-Based Learning", "AI Simulation Design", "Feedback Design", "Storyboarding", "Accessibility"], tools: ["Articulate Storyline 360", "Devlin.ai", "Gemini Notebook", "Canva", "JavaScript"], blurb: "I designed and developed an AI-powered sales simulation in Articulate Storyline using Devlin.ai to help retail associates practice realistic customer conversations. The experience moves beyond scripted responses by allowing learners to interact directly with an AI customer, assess the customer’s needs, respond to objections, and determine when to continue or back down from the sale.", cta: "Read More" },
  { title: "Patient Information Confidentiality Policy Review Game", slug: "patient-information-confidentiality-policy-review", img: IMG.fernwood, skills: ["Scenario-Based Learning", "Action Mapping", "Gamification", "Feedback Design", "Storyboarding"], tools: ["Claude Code", "JavaScript", "Canva", "SCORM"], cta: "Read More" },
  { title: "The Wolf in Your Inbox", slug: "the-wolf-in-your-inbox", img: IMG.wolf, skills: ["Scenario-Based Learning", "Storytelling", "Scriptwriting", "Storyboarding", "Video Production", "Assessment Design", "AI-Assisted Design"], tools: ["Camtasia", "Claude", "ElevenLabs", "Gemini Notebook", "SCORM"], blurb: "An email training activity that teaches people to spot phishing, told as a rhyming pop-up storybook with practice questions and a final quiz.", cta: "Read More" },
  { title: "Sending a Professional Email", slug: "sending-a-professional-email", img: IMG.email, skills: ["Scenario-Based Learning", "Assessment Design", "Accessibility", "Video Production", "Storyboarding"], tools: ["Articulate Storyline 360", "Canva", "DaVinci Resolve"], cta: "Read More" },
  { title: "Smartphone Content Creation: Mastering Framing and Audio", slug: "smartphone-content-creation", img: IMG.smartphone, skills: ["Scenario-Based Learning", "Backward Design", "Assessment Design", "Video Production", "ADDIE"], tools: ["Articulate Rise 360", "Canva"], cta: "Read More" },
  { title: "Designing With Gemini Notebook", slug: "designing-with-gemini-notebook", img: IMG.stuartHall, skills: ["Microlearning", "AI-Assisted Learning", "Blended Learning", "Performance Support", "Prompt Design", "Curriculum Design", "Stakeholder Collaboration", "eLearning Development", "Media Literacy"], tools: ["Articulate Rise 360", "Gemini Notebook"], cta: "Read More" },
  { title: "Task Monsters", slug: "task-monsters", img: IMG.taskMonsters, skills: ["Gamification", "Interaction Design", "User-Centered Design", "Prototyping", "AI-Assisted Design"], tools: ["Base44", "Figma", "JavaScript"], cta: "Read More" },
];
export const RESOURCES = [
  { title: "Media Literacy Tools for the Classroom", img: "images/resources/media-literacy.jpg", alt: "Top of the Media Literacy Tools for the Classroom resource, with the heading What is Media Literacy? and an introductory paragraph", text: "This resource introduces key media literacy concepts and provides practical classroom strategies, activities, and resources to help students identify credible information, recognize bias and misinformation, and become more thoughtful consumers and creators of media.", href: "https://canva.link/33i5scxo70mvwf8" },
  { title: "PQ4R Reading Organizer", img: "images/resources/pq4r.jpg", alt: "Preview of the PQ4R Reading Organizer worksheet pages on a pink-to-purple background", text: "This graphic organizer guides students through the PQ4R reading strategy to build stronger comprehension and retention. It works with literature, non-fiction, science, social studies, and media texts.", href: "https://www.teacherspayteachers.com/Product/PQ4R-Reading-Organizer-16289628" },
  { title: "Financial Literacy Documentary Guide", img: "images/resources/financial-literacy.jpg", alt: "Preview of the Get $mart with Money documentary guide: a 3-page Cornell-notes style worksheet, customizable vocabulary section and lesson plan, for grades 3 to 12", text: "This viewing guide for the documentary Get Smart with Money helps students build real-world financial literacy as they watch. In a Cornell notes format, students track each person’s financial goals, obstacles, and outcomes, and define key terms.", href: "https://www.teacherspayteachers.com/Product/Get-Smart-With-Money-Watchers-Guide-16237306" },
  { title: "Election Day Worksheet", img: "images/resources/election-day.jpg", alt: "Preview of the Election Day: Should It Be a Holiday? worksheet, with a Video Check and Know the Facts section, noting a 2-page printable worksheet, 1-page digital worksheet and lesson plan for grades 7 to 12", text: "This worksheet asks students whether Election Day should be a national holiday. Students answer questions about a short video, check facts about how U.S. elections work, and write a paragraph defending their own position. It includes a printable and a digital version, plus a lesson plan, for grades 7–12.", href: "https://www.teacherspayteachers.com/Product/Election-Day-Worksheet-18196700" },
];
// Projects page, last section: "Video & Multimedia"
export const MEDIA_INTRO = "Short instructional videos built for my eLearning projects, and documentaries from my years in educational media.";
export const INSTRUCTIONAL_VIDEOS = [
  { title: "The Wolf in Your Inbox", kicker: "Instructional video · 2026",
    about: "A narrated pop-up storybook about a wolf who sends phishing emails. Learners stop at three scams to decide what they'd do, then sort real emails from fakes.",
    role: "research, script, storyboard, editor",
    img: "images/videos/wolf-in-your-inbox.webp", alt: "A paper wolf pops up from an open storybook in front of snowy blue houses, holding a pen and a page that reads Your Boss three times.",
    video: "/wolf-in-your-inbox/index.html", link: "From the Wolf in Your Inbox project", project: "/project-page/the-wolf-in-your-inbox/" },
  { title: "What to Bring on Your First Day", kicker: "Instructional video · 2026",
    about: "Connects each document a new hire brings to the form it's for: the I-9, the W-4 and direct deposit. Pauses for a quiz question partway through.",
    role: "storyboard, character design, script, editor",
    img: "images/videos/first-day.webp", alt: "Jesse's first-day checklist listing ID, Social Security number and banking information, beside an ID card with Jesse's photo, a Social Security card and a check.",
    video: "/oakferry-course-cecc3efa0377/videos/before-you-start/index.html", link: "From the Oakferry Emerging Talent Program project", project: "/project-page/oakferry-emerging-talent-program/" },
  { title: "Reading Your First Pay Stub", kicker: "Instructional video · 2026",
    about: "Explains gross pay, deductions and net pay, then budgets the paycheck with the 50/30/20 rule. Two quiz questions use the numbers from the video.",
    role: "storyboard, character design, script, editor",
    img: "images/videos/pay-stub.webp", alt: "Jesse's pay stub showing gross pay of $1,440.00, $242.31 in deductions and a highlighted net pay of $1,197.69.",
    video: "/oakferry-course-cecc3efa0377/videos/two-weeks/index.html", link: "From the Oakferry Emerging Talent Program project", project: "/project-page/oakferry-emerging-talent-program/" },
];
export const DOCUMENTARIES = [
  { title: "¿Dónde Vive?", youtube: "ISjUmAEKpYQ", kicker: "Documentary · 2024",
    about: "Diabetes in Chiapas, Mexico, and its root causes, told by the people fighting for diabetes justice there.", role: "filmographer, editor",
    award: "Student Production Award for Short or Long Form Video Essay, NATAS Upper Midwest, 2025" },
  { title: "Born, Bred, Ga Dead", youtube: "uKmxPue6kGI", kicker: "Documentary · 2023",
    about: "Climate change-induced migration in The Bahamas, and how Bahamian communities and students resist its impacts.", role: "filmographer, editor" },
  { title: "Diverse Bodies, Beautiful Minds: Voices of Disability Activism", youtube: "s1KcRdtSc8Q", kicker: "Documentary · 2022",
    about: "Four short films sharing the stories of disabled and non-disabled people on disability activism.", role: "filmographer, editor",
    award: "Student Production Award for Public Affairs/Community Service, NATAS Upper Midwest, 2023" },
];

// Detail pages. Block types: h2 h3 p ul ol. Inline [text](url) links supported.
export const DETAILS = {
  "turning-shoppers-into-cardholders": {
    title: "Turning Shoppers into Cardholders",
    sub: "An AI-powered sales simulation built in Articulate Storyline and Devlin.ai",
    img: "images/shoppers/sim-complete.jpg", heroAlt: "The finished simulation in the Storyline player: the learner says there's no annual fee, and Belle replies Okay, and the $25 comes off today's purchase if I sign up right now? How do I apply?",
    embed: ["Turning Shoppers into Cardholders (Storyline course)", "Turning%20Shoppers%20into%20Cardholders%20(1)/story.html"],
    tryIt: "top",
    storyboard: "storyboard",
    body: [
      ["h2", "Summary"],
      ["p", "I designed and developed an AI-powered sales simulation in Articulate Storyline using Devlin.ai to help retail associates practice realistic customer conversations. The experience moves beyond scripted responses by allowing learners to interact directly with an AI customer, assess the customer’s needs, respond to objections, and determine when to continue or back down from the sale."],
      ["p", "The project also became an exploration of the instructional and economic considerations of AI simulations. Through testing, I examined how simulation length, AI usage, retries, and learner support affect both the learning experience and scalability. The result reinforced my belief that AI simulations are most effective when they are intentionally designed around the specific conversational skills learners need to practice."],
      ["h2", "The Challenge"],
      ["p", "BroadLane Department Stores is a fictional U.S. retailer preparing to expand into a new market. The provided design brief challenged designers to create eLearning that would help associates sell the BroadLane Preferred Card."],
      ["p", "The performance problem went beyond memorizing card benefits."],
      ["p", "Associates needed to:"],
      ["ul", ["Build rapport with customers.", "Assess whether a purchase presented a good sales opportunity.", "Explain the value of the card.", "Respond to objections.", "Know when to continue the conversation.", "Know when to back down."]],
      ["p", "The brief specifically encouraged scenario-based learning and branching interactions."],
      ["p", "I used the existing challenge brief and assets as a starting point, but this was not built as a competition submission. I developed the finished experience independently in an approximately eight-hour work session."],
      ["h2", "The Learning Problem"],
      ["p", "A traditional quiz could test whether an associate knows what to say."],
      ["p", "It cannot easily test whether they can actually have the conversation."],
      ["p", "That distinction drove my design decision."],
      ["p", "The learner needed to respond in their own words, react to a customer's behavior, and make decisions throughout the interaction."],
      ["p", "I treated the simulation as a form of performance practice rather than another knowledge check."],
      ["h2", "Research Before Design"],
      ["p", "Before building the course, I used [Gemini Notebook](https://notebook.google.com/notebook/569c4cd0-8622-4986-9a23-5534fe341987) to organize resources related to store-card sales and objection handling."],
      ["p", "This helped me move from a broad sales concept to a more specific instructional sequence."],
      ["p", "I then translated the learning objectives into a storyboard and organized the experience around the actual performance:"],
      ["p", "Assess → Build Rapport → Position → Handle Objections → Decide When to Back Down"],
      ["p", "The instructional content introduced several core techniques, including the 4Ps of Pushback:"],
      ["ul", ["Pause — let the customer finish.", "Probe — ask a clarifying question.", "Paraphrase — confirm the concern.", "Provide — connect the response to the customer's situation."]],
      ["p", "The final activity would then require the learner to apply those ideas rather than simply recall them."],
      ["h2", "Designing the Experience"],
      ["h3", "1. Understand the product"],
      ["p", "The learner first learns the core benefits of the BroadLane Preferred Card."],
      ["h3", "2. Understand the customer"],
      ["p", "The learner learns to assess the purchase before immediately delivering a sales pitch."],
      ["p", "A large purchase may create a natural opportunity. A small purchase or a rushed customer may not."],
      ["h3", "3. Build rapport"],
      ["p", "The course establishes a simple rule:"],
      ["p", "Talk to the customer, not at them."],
      ["p", "The learner first engages with what the customer is buying and then looks for an appropriate opportunity to introduce the card."],
      ["h3", "4. Handle objections"],
      ["p", "The learner practices responding to different forms of resistance, including price, lack of need, lack of interest, and lack of information."],
      ["h3", "5. Decide when to stop"],
      ["p", "The final skill is knowing that successful selling does not mean overcoming every objection."],
      ["p", "The learner is taught to proceed when appropriate, pivot when there is another opportunity, and stop after a clear rejection."],
      ["h2", "Why Use an AI Simulation?"],
      ["p", "This was the point where a traditional Storyline interaction started to feel limiting."],
      ["p", "A branching scenario could provide predetermined responses, but every learner would eventually encounter the same conversation."],
      ["p", "An AI simulation allowed the customer to respond to the learner's actual language. That creates a different type of practice. The learner does not select a predetermined response. They have to decide what they would actually say."],
      ["h3", "In-Simulation Support"],
      ["p", "I also did not want the learner to enter the simulation without support."],
      ["p", "During the simulation, the learner can select a Help button to access important information without leaving the interaction."],
      ["p", "The help panel provides a quick reference to:"],
      ["ul", ["The Anatomy of a Good Checkout", "Key information about the customer"]],
      ["p", "The learner is still responsible for deciding what to say, but they can reference the information they need while practicing."],
      ["p", "The goal was to support performance without turning the simulation back into a multiple-choice activity."],
      ["p", "The simulation can then evaluate the interaction and provide feedback specific to the learner's performance."],
      ["p", "That makes the activity closer to conversational practice than a conventional quiz."],
      ["h3", "Building the AI customer"],
      ["p", "I built the customer simulation in [Devlin.ai](http://devlin.ai)."],
      ["p", "The customer, Belle, was designed to behave like a real shopper rather than a character who automatically agrees with the associate."],
      ["p", "I could define her behavior, refine the scenario, and establish her opening message so that the interaction started consistently."],
      ["p", "The simulation was configured with a maximum turn length of 15. A turn is defined as a learner's message + Belle's response. This became an important design variable because longer conversations increase the amount of AI processing required."],
      ["p", "The implementation itself was relatively straightforward."],
      ["p", "The Storyline course contains the simulation as a web object that visually functions like a chat window. Storyline variables and triggers connect the simulation back to the course."],
      ["p", "When the interaction ends, Storyline receives the result and displays:"],
      ["ul", ["Pass/fail status", "Score", "Specific feedback. (I chose to cap the character limit at 500)"]],
      ["p", "If the learner does not meet the required performance level, they can return to the learning experience and try again."],
      ["p", "Devlin.ai lets the designer go in and review the learner's sessions, which is helpful for debugging the AI simulation."],
      ["h3", "The Cost of AI Practice"],
      ["p", "The biggest discovery from this project was not technical. It was economic."],
      ["p", "My Devlin.ai account began with 1,500 free credits. During development, I observed an average usage of approximately 43.5 credits per completed training interaction."],
      ["p", "At that rate:"],
      ["p", "1,500 ÷ 43.5 ≈ 34 learners"],
      ["p", "That means the free credits could support roughly 34 completed attempts at the observed usage level."],
      ["p", "But learners do not always succeed on their first attempt."],
      ["p", "I personally needed two attempts to successfully pass the simulation. If every learner required two attempts, the same credit balance would support approximately 17 learners."],
      ["p", "That made the cost of practice part of the instructional design conversation. The question is not only whether an AI simulation can provide a more realistic practice environment, but also how much interaction is necessary to achieve the learning objective and how that interaction scales across a learner population. Of course, Devlin.ai offers paid plans. Their lowest tier offers 5,000 credits at $6/month."],
      ["h2", "Reflection"],
      ["p", "I built this project in roughly eight hours, from storyboard through visual design, Storyline development, AI simulation, integration, and testing."],
      ["p", "The speed was possible because the learning problem was already clearly defined and the BroadLane brief provided a useful set of constraints and assets."],
      ["p", "The more important takeaway was not how quickly I could build an AI simulation. It was learning where an AI simulation actually adds instructional value."],
      ["p", "AI simulations are well suited to scenario-based learning when the learner needs to practice a dynamic interaction. But realism should be intentional. Every additional interaction has a cost, so the simulation should be finely tuned around the performance the learner actually needs to practice."],
      ["p", "For me, that is the difference between using AI because it is available and using AI because it improves the learning experience."],
    ],
  },
  "sending-a-professional-email": {
    title: "Sending a Professional Email",
    sub: "How do you turn a simple classroom handout into an interactive learning experience?",
    img: IMG.email,
    embed: ["Sending a Professional Email (Storyline course)", "Sending%20a%20Professional%20Email/story.html"],
    tryIt: "top",
    storyboard: "storyboard",
    body: [
      ["h2", "Summary"],
      ["p", "I originally created Sending a Professional Email as a classroom assignment for 10th-grade students who struggled with the basics of writing professional emails. Students commonly omitted subject lines, incorrectly formatted the body of an email, or did not know how to create a professional email signature."],
      ["p", "The original assignment was a four-page document that explained the components of a professional email before asking students to demonstrate their understanding by emailing their teacher."],
      ["p", "When I revisited the assignment, I saw an opportunity to transform the static resource into a more interactive learning experience while broadening the intended audience beyond high school students."],
      ["p", "I redesigned Sending a Professional Email in Articulate Storyline 360 for new workers developing professional communication skills."],
      ["p", "The result was a self-paced e-learning experience that breaks information into manageable sections, incorporates interactive exploration and scenario-based questions, and provides immediate feedback to learners."],
      ["h2", "Understanding the Learner"],
      ["p", "The biggest change was not the technology. It was how I thought about the learner."],
      ["p", "The original assignment was created for students who needed to understand how to communicate professionally in an academic environment. For the Storyline version, I reframed the experience around new workers who need to communicate professionally in a workplace setting."],
      ["p", "That shift influenced how I approached the content. Instead of simply presenting information, I asked:"],
      ["p", "What does the learner actually need to know to successfully send a professional email?"],
      ["p", "This meant focusing on practical decisions learners would encounter, such as:"],
      ["ul", ["What belongs in the subject line?", "Who belongs in the To, Cc, and Bcc fields?", "What makes an email sound professional?", "What information belongs in a signature?", "Did I attach the correct file?", "How can I check my email before sending it?"]],
      ["p", "This approach also connected to what I have learned through teaching and studying andragogy: adult learners benefit from learning that is relevant, practical, and connected to situations they may actually encounter."],
      ["h2", "Design"],
      ["h3", "Learning Objectives"],
      ["p", "I began the redesign by returning to the original learning objectives and using them as the foundation for the Storyline experience."],
      ["p", "By the end of the lesson, learners should be able to:"],
      ["ol", ["Identify the components of a professional email.", "Write and format a professional email."]],
      ["p", "I used Bloom's Taxonomy to think about how learners would move from recognizing email components toward applying that knowledge in realistic situations."],
      ["h3", "From Static Document to Interactive Experience"],
      ["p", "Rather than copying the original four-page document directly into Storyline, I broke the content into smaller sections and slides."],
      ["p", "This made the information easier to navigate and created opportunities for interaction."],
      ["h3", "Exploring the Anatomy of an Email"],
      ["p", "One of the most interactive sections focuses on the anatomy of an email."],
      ["p", "I used hotspots to connect each part of an email to its explanation. Learners can explore the different sections and discover what each component does."],
      ["p", "This approach allowed the learner to see the relationship between the visual structure of an email and the information being taught, rather than simply reading a list of definitions."],
      ["h3", "Keeping Slides Focused"],
      ["p", "I also used buttons to reveal information rather than displaying every piece of text at once."],
      ["p", "The goal was to prevent slides from becoming saturated with information while still giving learners access to the additional details they needed."],
      ["p", "These interactions were intentionally used to support the content—not simply to make the course feel more interactive."],
      ["h3", "Teaching Technical Processes"],
      ["p", "One part of the original assignment required learners to create a professional email signature."],
      ["p", "For the Storyline redesign, I created a short, step-by-step video demonstrating the process."],
      ["p", "This was one of my most deliberate instructional decisions."],
      ["p", "Creating an email signature is a hands-on, technical task. Rather than explaining the process entirely through written instructions, I could show learners exactly what the process looked like."],
      ["p", "The video includes embedded closed captions to support accessibility and allows learners to follow along as they complete the task themselves. Learners can pause and replay the video as needed, giving them time to keep up with each instruction while creating their own professional email signature."],
      ["h3", "Scenario-Based Assessment"],
      ["p", "The assessment moved beyond simply asking learners to recall definitions."],
      ["p", "I incorporated scenario-based questions that asked learners to apply what they had learned to realistic email situations."],
      ["p", "Learners receive immediate feedback after answering."],
      ["p", "When a learner answers incorrectly, the course first gives them feedback then directs them back to the relevant section so they can review the material before continuing."],
      ["p", "This creates a simple learning loop:"],
      ["p", "Learn → Apply → Receive Feedback → Review → Try Again"],
      ["h3", "Accessibility"],
      ["p", "Accessibility was incorporated throughout the development process rather than treated as a final step."],
      ["p", "I used:"],
      ["ul", ["Alt text for images", "Closed captions for the instructional video", "VoiceOver to test the experience with a screen reader", "Storyline's built-in accessibility checker"]],
      ["p", "I also tested the interactive elements, navigation, feedback, and accessibility features to make sure the experience functioned as intended."],
      ["p", "Testing included checking that buttons and hotspots worked correctly, navigation behaved properly, incorrect answers directed learners to the appropriate instructional content, and accessibility features functioned as expected."],
      ["h2", "Reflection"],
      ["p", "This project changed how I think about the relationship between teaching and instructional design."],
      ["p", "When I created the original classroom assignment, my primary question was essentially:"],
      ["p", "What information do my students need?"],
      ["p", "During the redesign, I began asking a different question:"],
      ["p", "What does the learner need to do with this information?"],
      ["p", "As a teacher, I am constantly making decisions about how information should be presented, how learners might misunderstand something, and what support they need to reach an objective. Building this project in Storyline helped me recognize that these same decisions are at the center of instructional design."],
      ["p", "It also reinforced the importance of designing from the learner's perspective."],
      ["p", "The technology gave me new ways to present the material, but the technology itself was not the instructional strategy. The buttons, hotspots, video, scenarios, and feedback were useful because each one addressed a specific learning need."],
      ["p", "The project ultimately became an exercise in translating what I already do as an educator into a more intentional e-learning design process."],
    ],
  },
};

// "At a glance" box at the top of each case study, for reviewers who only skim.
export const GLANCE = {
  "the-wolf-in-your-inbox": {"Audience": "Employees in any role at a fictional company, with any level of comfort with technology", "Deliverable": "An email safety training activity: an interactive Camtasia video of a narrated pop-up storybook, with three practice questions and a final quiz, packaged for SCORM", "Tools": "Gemini Notebook, Claude, ElevenLabs, Camtasia, SCORM", "Timeline": "3 days, from research to finished video"},
  "oakferry-emerging-talent-program": { Audience: "18-year-olds starting their first job at Oakferry, a fictional store", Deliverable: "An interactive town map with videos, an AI practice conversation, sample documents and checklists, plus a SCORM 1.2 package", Tools: "Camtasia, Claude, devlin.ai, SCORM, Moodle", Timeline: "2 days" },
  "turning-shoppers-into-cardholders": { Audience: "Retail associates at a department store (fictional BroadLane brief)", Tools: "Articulate Storyline 360, Devlin.ai, Gemini Notebook, Canva", Timeline: "Approx. 8 hours", Deliverable: "Storyline course with an embedded AI customer simulation" },
  "patient-information-confidentiality-policy-review": { Audience: "Front-desk and clinical staff at a health clinic (fictional Fernwood)", Tools: "Claude Code, HTML5, JavaScript, Canva", Timeline: "Approx. 7 hours, plus a second round for the player", Deliverable: "HTML5 eLearning module with narrated slides and a browser game, plus a SCORM package for the game" },
  "sending-a-professional-email": { Audience: "New workers (originally 10th-grade students)", Tools: "Articulate Storyline 360, Canva, DaVinci Resolve", Timeline: "Approx. 2 days", Deliverable: "Self-paced Storyline course with a captioned video and scenario-based questions" },
  "designing-with-gemini-notebook": { // one column per project
    cols: ["01 · Understanding Reception Theory Notebook", "02 · Turning Payment Research Into a Gemini Notebook", "03 · Building a Gemini Notebook"],
    Audience: ["Media studies students being introduced to Stuart Hall's Reception Theory", "A startup's payment researcher and their team", "Anyone interested in making a Gemini Notebook"],
    Tools: ["Gemini Notebook", "Gemini Notebook", "Articulate Rise 360, Gemini Notebook"],
    Timeline: ["Approx. 1 hour", "Approx. 30 minutes", "Approx. 1 hour"],
    Deliverable: ["Gemini Notebook study environment the teacher uses alongside class", "Shared research notebook comparing Stripe, Braintree, and Adyen, with source citations", "Microlearning lesson"],
  },
  "task-monsters": { Audience: "People who struggle to start and stay on tasks", Tools: "Base44, Figma", Timeline: "Approx. 3 days", Deliverable: "Working web app prototype" },
  "smartphone-content-creation": { Audience: "Beginners with little or no experience creating content on a smartphone", Tools: "Articulate Rise 360, Canva", Timeline: "Approx. 2 days", Deliverable: "Three-lesson, scenario-based Rise course" },
};


// Old case study URLs and where they live now. tools/build_pages.py writes a forwarding page at each old address.
export const MOVED = {
  "understanding-stuart-hall-gemini-notebook": "designing-with-gemini-notebook#reception",
  "turning-payment-research-into-a-gemini-notebook": "designing-with-gemini-notebook#payment",
  "building-a-gemini-notebook": "designing-with-gemini-notebook#lesson",
};

// Alt text, checked against the images (Nov 2026).
export const ALT = {
  "the-wolf-in-your-inbox": "A paper wolf rises out of a pop-up book, holding a pencil and a page that says Your Boss three times.",
  home: "Portrait of Elijah Browne",
  "oakferry-emerging-talent-program": "Illustrated town map with a red trail filled in through the first three stops: Start here, First day and Two weeks.",
  "turning-shoppers-into-cardholders": "Title slide reading BroadLane: Turning Shoppers into Cardholders, beside a photo of a cashier bagging items at a checkout",
  "sending-a-professional-email": "Title slide reading Sending a Professional Email, beside an illustration of a desktop computer with a keyboard and mouse",
  "designing-with-gemini-notebook": "Gemini Notebook titled Understanding Reception Theory, with sources, a chat explaining a flashcard answer, and a Communication Flashcards panel",
  "task-monsters": "Task Monsters start screen with a task input, battle difficulty choices and a pixel-art ghost with 400 HP",
  "smartphone-content-creation": "Rise lesson with a smartphone camera screen framing a dog on a couch, with seven numbered callouts on the camera controls",
  "patient-information-confidentiality-policy-review": "Patient Privacy Rounds game: on a pixel-art clinic floor, Priya, at the front desk phones, asks what to tell a son who wants his mom's lab results, with three numbered answers to choose from",
};

// Each project's skills are listed once (in PROJECTS); cards and case studies both display them.
PROJECTS.forEach((p) => {
  p.skillList = [...p.skills, ...(p.tools || [])]; // tools are searchable but not shown
  p.skills = "Skills: " + p.skills.join(", ");
});
SKILLS.forEach((g) => g.items.forEach((s) => {
  if (s.tags) s.projects = PROJECTS.filter((p) => p.slug && s.tags.some((t) => p.skillList.includes(t))).map((p) => p.slug);
}));
const counts = {};
PROJECTS.forEach((p) => p.skillList.forEach((s) => (counts[s] = (counts[s] || 0) + 1)));
export const TOOLS = new Set(PROJECTS.flatMap((p) => p.tools || []));
export const SKILL_COUNTS = Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

/* ===== Layout helpers + the four new project pages (text from the PDFs) =====
   Block types: h2 h3 p ul ol quote dl table fig figs side carousel.  Figures take `src` (image) or `video`; a fig with neither renders as a placeholder.
   TODO: the PDFs did not include link targets, so the "Try it out!" URLs below are empty; those buttons stay hidden until you fill them in. */
const isHead = (b) => b[0] === "h2" || b[0] === "h3";
const sectionEnd = (body, i) => { let j = i + 1; while (j < body.length && !isHead(body[j])) j++; return j; };
function attach(slug, heading, side, fig) { // put a figure beside the text of one section
  const body = DETAILS[slug].body, i = body.findIndex((b) => isHead(b) && b[1] === heading), j = sectionEnd(body, i);
  body.splice(i + 1, j - i - 1, ["side", side, fig, body.slice(i + 1, j)]);
}
function figAfter(slug, heading, block) { // add a full-width block at the end of a section
  const body = DETAILS[slug].body, i = body.findIndex((b) => isHead(b) && b[1] === heading);
  body.splice(sectionEnd(body, i), 0, block);
}
const F = (alt, cap, src) => ({ alt, cap, src });

DETAILS["designing-with-gemini-notebook"] = {
  title: "Designing With Gemini Notebook",
  sub: "What if a pile of trusted sources could become something you talk to? See two notebooks built for real learners, a classroom study companion and a workplace research partner, then take the microlearning lesson that shows you how to build one yourself.",
  // Three projects on one page. Each section keeps its original case study copy; "jump" is the label on its card button.
  sections: [
    {
      id: "reception", eyebrow: "01 · Learn with it", jump: "Blended learning",
      title: "Understanding Reception Theory Notebook",
      sub: "What if students could have a conversation with the theory instead of just reading about it?",
      img: IMG.stuartHall,
      heroAlt: "Gemini Notebook titled Understanding Reception Theory, with a source list, a chat explaining why a true-or-false question about Stuart Hall's Encoding/Decoding model is false, and a Communication Flashcards panel",
      tryIt: "https://notebook.google.com/notebook/e34b57e2-1097-4182-9f3a-0708175f5843",
      body: [
      ["h3", "Summary"],
      ["p", "The [Understanding Reception Theory Notebook](https://notebook.google.com/notebook/e34b57e2-1097-4182-9f3a-0708175f5843) is an AI-supported learning experience designed to help learners explore Stuart Hall’s Encoding/Decoding Model and develop a deeper understanding of how audiences interpret media."],
      ["p", "Built in Gemini Notebook, the experience uses a curated collection of sources as the foundation for an interactive, conversational learning environment. Rather than asking AI to replace instruction, the project explores how it can give learners another way to engage with material they have already encountered in the classroom."],
      ["aside", [
        ["h3", "Understanding the Learner"],
        ["p", "This experience is designed for learners who are being introduced to Stuart Hall’s Reception Theory within a media studies context."],
        ["p", "The learner is not expected to encounter the Gemini Notebook as their first introduction to the theory. Instead, the educator provides the learner with the source materials in advance and uses class time to introduce and discuss each source in depth before the learner interacts with the AI tool."],
        ["p", "This distinction is intentional. Gemini Notebook is not designed to replace the educator or serve as the learner’s initial source of instruction. The educator establishes the foundational knowledge, context, and expectations first. The tool then provides an additional environment where learners can revisit and explore that material independently."],
      ], "Assumptions of the User", ["The learner has been introduced to the basic concepts of Stuart Hall’s Reception Theory.", "The learner has access to the source materials used in the Gemini Notebook project.", "The learner has participated in educator-led discussion of the sources.", "The learner is capable of independently asking questions and exploring unfamiliar concepts."]],
      ["h3", "Reflection"],
      ["p", "I am most proud of taking an existing lesson and rethinking how learners could interact with the material. I previously taught Stuart Hall’s Reception Theory and enjoyed using scholarly articles to help students practice research and analysis skills. However, the language and structure of those articles were often written far above a high school reading level, creating a barrier between the learner and the ideas I wanted them to explore."],
      ["p", "This project allowed me to rethink that barrier without removing the scholarly material itself. My goal was to give learners a way to engage with complex sources at a level they could understand, freeing up more time to move beyond simply understanding the theory and into deeper analysis and application."],
      ["p", "One of the most important design decisions was keeping the educator at the center of the experience. Gemini Notebook can respond to questions and generate resources dynamically, but it cannot understand the individual learners in a classroom the way an educator can. A teacher can recognize when a student needs a different explanation, adjust instruction based on the class, and provide context that an AI tool cannot fully replicate."],
      ["p", "Rather than treating AI as the learning experience itself, I see it as a tool that can extend an intentionally designed learning experience. Gemini Notebook's ability to dynamically create resources from a limited, educator-selected source base makes it particularly useful for this purpose while keeping the educator in control of the content learners engage with."],
      ["p", "Ultimately, this project demonstrated that AI does not have to replace an existing lesson to make it better. Sometimes, the most valuable use of a new tool is to take something that already works and create new opportunities for learners to engage with it."],
      ],
    },
    {
      id: "payment", eyebrow: "02 · Work with it", jump: "Performance support",
      title: "Turning Payment Research Into a Gemini Notebook",
      sub: "What if Gemini Notebook could streamline your business's research phase?",
      img: IMG.payment,
      heroAlt: "Screenshot of a Gemini Notebook titled Payment Systems, with a source list on the left, a chat comparing Stripe and Braintree pricing formulas in the center, and a Studio panel of generated reports on the right",
      body: [
      ["h3", "The Challenge"],
      ["p", "Researching payment processors can quickly become overwhelming."],
      ["p", "As the payments researcher for a startup, [R.M. Harris](https://www.linkedin.com/in/r-m-harris-846b711a7/) needed to research and compare Stripe, Braintree, and Adyen to help the team understand which solutions could support the project. Their research needed to cover practical considerations such as cost, advantages and disadvantages, and technical implementation."],
      ["p", "The challenge wasn't simply finding information. There was too much of it."],
      ["p", "Payment processor websites contained valuable documentation alongside marketing material, making it difficult to quickly distinguish substantive information from advertisements and promotional content. Technical documentation was also spread across different formats and locations."],
      ["p", "They needed a way to bring these resources together, understand them efficiently, and give the rest of the team a reliable way to verify the information."],
      ["p", "When I noticed that they were struggling to organize and analyze the research, I helped them build a Gemini Notebook around the project. My role was to support the setup of the research environment and help structure the sources so they could use the notebook more effectively."],
      ["quote", "“Before this notebook, I would have spent hours, or even days, gathering and analyzing these resources. This notebook summarized the information for me and provided precise citations, so I could easily go back and verify the source.”", "[R.M. Harris](https://www.linkedin.com/in/r-m-harris-846b711a7/), Product Owner"],
      ["h3", "Researching with the Sources"],
      ["side", "right", F("Screenshot of a Gemini Notebook answering a question about documentation and technical support for the Stripe Ruby library, with numbered citations linking back to sources", 'Prompt: "What is the level of documentation and technical support."', "images/payment/docs.jpg"), [
        ["p", "Once the notebook was established, R.M. Harris used it as an interactive research partner."],
        ["p", "Rather than manually reading through every document to find an answer, they could ask targeted questions about the payment processors and have Gemini Notebook synthesize information across the collected sources."],
        ["p", "The important difference was traceability."],
        ["p", "When Gemini Notebook provided an answer, it could point back to the relevant source so they could verify the information themselves."],
        ["p", "This allowed them to move between two levels of research:"],
        ["dl", [["Synthesis:", "Understand the answer without manually searching through every document."], ["Verification:", "Return to the original source and check the information when necessary."]]],
        ["p", "That combination was especially useful when researching technical implementation details, where an unsupported or inaccurate answer could create additional work for the development team."],
      ]],
      ["h3", "From Research to Technical Understanding"],
      ["side", "left", F("Screenshot of a Gemini Notebook showing a side-by-side table of Stripe and Braintree fees for sale amounts from $10 to $250", 'Prompt: "In a simple table, break down the price calculation for Stripe vs Braintree."', "images/payment/fee-table.jpg"), [
        ["p", "The Gemini Notebook became more than a comparison tool."],
        ["p", "R.M. Harris used it to better understand how the payment systems worked and how their APIs could be implemented. It helped break down technical documentation and answer questions that arose during the research process."],
        ["p", "The Gemini Notebook could also compare cost structures across the payment processors, helping organize information that would otherwise require manually moving between multiple sources."],
        ["p", "It even helped surface less obvious edge cases that might not have been considered during the initial research."],
        ["p", "This shifted the role of the Gemini Notebook from simply summarizing documents to helping the researcher interrogate the research itself."],
      ]],
      ["h3", "The Learning Experience"],
      ["p", "The value of the Gemini Notebook wasn't simply that it made information faster to find."],
      ["p", "It changed how the researcher interacted with information."],
      ["p", "Rather than navigating dozens of sources individually, R.M. Harris could ask questions across a curated collection, compare information, investigate technical details, and verify answers against the original documentation."],
      ["p", "The experience followed a continuous cycle:"],
      ["steps", ["Gather", "Curate", "Question", "Synthesize", "Verify", "Share", "Build Upon"]],
      ["p", "This made the research process more repeatable and gave the team a shared foundation for continuing their investigation."],
      ["h3", "Reflection"],
      ["p", "This project demonstrated that AI can be most useful in a corporate research environment when it isn't treated as the source of truth."],
      ["p", "My contribution was not to replace R.M. Harris's research expertise, but to help them create a more effective environment for carrying out that research. I noticed that they needed help managing the volume and variety of information, helped build the notebook, and supported the organization of the sources so they could use the Gemini Notebook as a practical research tool."],
      ["p", "R.M. Harris still decided which sources mattered, which additional sources to approve, what questions to ask, and when an answer needed to be verified."],
      ["p", "The Gemini Notebook handled much of the work involved in organizing and synthesizing information, while R.M. Harris remained responsible for evaluating the information and determining how it should be used."],
      ["p", "The result was not just a faster way to research Stripe, Braintree, and Adyen."],
      ["p", "It became a shared, source-grounded knowledge system that could support the team's research, technical understanding, and onboarding as the app project continued to evolve."],
      ],
    },
    {
      id: "lesson", eyebrow: "03 · Build it", jump: "Microlearning lesson",
      title: "Building a Gemini Notebook",
      sub: "A microlearning lesson on setting up a shared Gemini Notebook for team research",
      body: [
        ["p", "Both projects above started with the same step: building the notebook. This short Rise 360 lesson teaches that step, so anyone on a team can set up a shared notebook of their own."],
      ],
      embed: ["Building a Gemini Notebook (Rise 360 lesson)", "Building%20a%20Gemini%20Notebook/index.html"],
    },
  ],
};


DETAILS["smartphone-content-creation"] = {
  img: IMG.smartphone,
  title: "Smartphone Content Creation: Mastering Framing and Audio",
  sub: "What if your smartphone could become the only content-creation tool you need?",
  heroAlt: "Smartphone camera screen in landscape orientation showing a brown and white dog on a couch, with seven numbered callouts marking the camera controls",
  embed: ["Smartphone Content Creation (Rise 360 lesson)", "Smartphone%20content%20creation/index.html"],
  tryIt: "top",
  body: [
    ["h2", "Summary"],
    ["p", "Smartphones have become powerful content-creation tools, but having access to advanced camera features does not necessarily mean knowing how or when to use them."],
    ["p", "Smartphone Content Creation: Mastering Framing and Audio is a three-lesson, scenario-based learning experience designed for learners with little to no experience creating content with a smartphone. The course introduces learners to smartphone camera settings, aspect ratios, framing and composition, and audio recording techniques before bringing those skills together in a final simulated content-creation task."],
    ["p", "The course places the learner in the role of a newly hired Content Creator at Gary's Dog Photography Agency. Rather than presenting smartphone photography as a collection of isolated technical features, the experience asks learners to consider why and when they would use those features while creating content."],
    ["p", "The project was developed in Articulate Rise 360 using the ADDIE instructional design model as the framework for analysis, design, development, implementation, and evaluation."],
    ["h2", "Analysis"],
    ["p", "The course was designed for a learner with little or no prior experience creating smartphone content."],
    ["p", "Several assumptions guided the design:"],
    ["ul", ["The learner owns or regularly uses a smartphone.", "The learner is familiar with basic smartphone functions.", "The learner may have little formal knowledge of photography, composition, or audio production."]],
    ["p", "The course therefore focuses on moving the learner from simply using a smartphone camera to making intentional content-creation decisions."],
    ["h2", "Design"],
    ["h3", "Learning Objectives"],
    ["p", "I established the learning objectives before developing the instructional content. The objectives were derived from the skills learners would ultimately need to demonstrate in the final content-creation scenario."],
    ["p", "By the end of the course, learners will be able to:"],
    ["ul", ["Select appropriate smartphone camera settings based on the intended content and shooting conditions.", "Choose appropriate aspect ratios and orientations based on where and how content will be used.", "Apply fundamental framing and composition techniques, including the rule of thirds, leading lines, symmetry, balance, and intentional subject placement.", "Identify and address common smartphone audio problems, including background noise and improper microphone positioning.", "Select appropriate recording setups for interviews, narration, and ambient sound.", "Apply camera, composition, and audio techniques to realistic content-creation scenarios."]],
    ["p", "These objectives became the filter for the rest of the design: if a piece of content did not help the learner achieve one of these outcomes, it did not need to be in the course."],
    ["h3", "Backward Design"],
    ["p", "One of the most important design decisions was made before the lessons were built: I created the final assessment first."],
    ["p", "Rather than developing lessons and then creating a quiz to test what had already been taught, I started by identifying what I wanted the learner to be able to do and decide at the end of the experience."],
    ["p", "I then worked backward to determine:"],
    ["p", "Desired performance → Assessment → Learning objectives → Instruction → Practice"],
    ["p", "The final assessment asks learners to make decisions in situations such as:"],
    ["ul", ["Correcting exposure when photographing a backlit dog.", "Determining when 4K resolution is appropriate.", "Identifying the rule of thirds in an actual composition.", "Selecting the correct aspect ratio for an Instagram profile image.", "Diagnosing excessive background noise in a recording.", "Identifying smartphone camera controls.", "Selecting the appropriate orientation for vertical social media content."]],
    ["p", "This backward-design approach helped ensure that the instructional content supported the performance expected at the end of the course rather than simply accumulating information about smartphone cameras."],
    ["h2", "Scenario-Based Learning"],
    ["p", "The central design decision was to make the course scenario-based."],
    ["p", "Instead of beginning with a traditional tutorial such as “Here are the buttons on your smartphone camera,” the learner receives a job:"],
    ["quote", "You've been hired at Gary's Dog Photography Agency. Your role: Content Creator. Your tool? Your smartphone!"],
    ["p", "The fictional workplace gives the learner a reason to use each skill they encounter."],
    ["p", "For example, aspect ratio is not introduced only as a technical definition. The learner must eventually decide which format makes sense for different types of content. Composition techniques are connected to photographing Gary's clients. Audio instruction prepares the learner for interviews, narration, and social media recordings."],
    ["p", "This approach was intentional. Scenario-based learning places learners in realistic situations where they must make decisions, solve problems, and apply their knowledge in context. Research on scenario-based learning in online and asynchronous environments suggests that this approach can support learner preparedness, engagement, and self-efficacy by giving learners opportunities to practice responding to situations that resemble real-world experiences."],
    ["h3", "Building the Learning Experience"],
    ["p", "The course was developed in Articulate Rise 360."],
    ["p", "I developed the three lessons around the learning objectives:"],
    ["ol", ["Exploring Smartphone Camera Features and Settings", "Fundamentals of Camera Framing and Composition", "Capturing Clear Audio with Your Smartphone"]],
    ["p", "The lessons progress from foundational knowledge toward application. Learners first explore camera controls and settings, then composition, then audio, before being asked to combine those skills during the final shoot."],
    ["p", "I used Rise's built-in interactions, including flashcards, tabs, sorting activities, knowledge checks, and scenario-based questions. These interactions were selected to give learners opportunities to identify, compare, and apply concepts rather than relying exclusively on passive reading."],
    ["h3", "Developing the Visuals"],
    ["p", "The visual design combines photographs of Gary, my real dog, with imagery from the Articulate Content Library."],
    ["p", "For Gary-specific examples, I edited photographs in Canva and added visual overlays to demonstrate concepts such as framing, eye lines, and composition. This allowed me to turn ordinary photographs into instructional examples rather than relying solely on stock imagery."],
    ["p", "I also used some of Rise's generated text as a starting point during development. However, much of that content required editing and restructuring to better align with the learning objectives, instructional sequence, and scenario."],
    ["h2", "Reflection"],
    ["p", "I’m most proud of the scenario-based learning approach. Building a course around Gary's Dog Photography Agency gave the content a practical context—and I got to put Gary in an instructional design project, so that's a win."],
    ["p", "The biggest challenge was deciding which Rise interaction best supported each learning objective rather than choosing an interaction just because it looked interesting."],
    ["p", "This project reinforced for me that effective learning design starts with the learner and the objective, not the technology."],
    ["p", "At around 50 minutes, the course is also longer than I want it to be. For the next iteration, I would reduce it to approximately 30 minutes to better respect learners' time and keep the experience focused."],
    ["p", "Most importantly, this project showed me that scenario-based learning is an area of instructional design I want to continue developing."],
  ],
};
attach("smartphone-content-creation", "Scenario-Based Learning", "right", F("Rise editor showing a lesson card titled Photo Mode, with a short description above a photo of two dogs beside a stone column", "Rise lesson content in the Photo Mode section.", "images/smartphone/photo-mode.jpg"));
attach("smartphone-content-creation", "Building the Learning Experience", "right", F("Rise lesson showing a smartphone camera screen framing a dog, with seven numbered callouts, above a section titled Camera App Icons: Flashcards", "A labeled graphic leads into a flashcard activity.", "images/smartphone/flashcards.jpg"));
attach("smartphone-content-creation", "Developing the Visuals", "left", F("Canva editor showing a slide of a phone camera screen framing Gary, with a row of slide thumbnails below", "Building the Gary visuals in Canva.", "images/smartphone/canva.jpg"));
figAfter("smartphone-content-creation", "Developing the Visuals", ["figs", [
  F("Rise labeled-graphic editor with seven markers placed on the camera controls of a phone photographing Gary", "Placing markers on the camera screen in Rise.", "images/smartphone/labeled-graphic.jpg"),
  F("Rise labeled-graphic editor with markers on seven camera settings: Flash, Live, Timer, Exposure, Styles, Aspect and Night Mode", "A second labeled graphic for the camera settings.", "images/smartphone/camera-controls.jpg"),
]]);

DETAILS["task-monsters"] = {
  img: IMG.taskMonsters,
  title: "Task Monsters",
  sub: "What if your to-do list was a monster?",
  heroAlt: "Task Monsters app start screen with a task input, four battle difficulty cards named Easy, Medium, Hard and Custom, and a pixel-art ghost monster with 400 HP",
  tryIt: "https://task-monsters.base44.app/",
  body: [
    ["h2", "Summary"],
    ["p", "Task Monsters is a Pomodoro-based productivity tool designed to support executive function through gamification. Prototyped in Base44, it combines structured work intervals with playful, visual feedback, turning everyday tasks into challenges users can work toward completing."],
    ["p", "For years, when I had something I needed to accomplish, I would pull out a journal, draw a monster, and treat the task as something I needed to defeat. I would pair that with a Pomodoro timer on my laptop and work toward completing the session."],
    ["p", "The system gave me something I needed: structure."],
    ["p", "Without a clear outline and defined work periods, I can have difficulty getting started and staying focused. Breaking work into manageable intervals made the process feel more achievable."],
    ["p", "Eventually, I asked:"],
    ["p", "What if I combined these two systems into one interactive experience?"],
    ["p", "That question became Task Monsters."],
    ["h2", "Understanding the User"],
    ["p", "Task Monsters is designed for users age 12 and older who are looking for additional structure when managing tasks that require sustained attention. The experience is not intended for a specific educational level or professional context; it can be applied to academic, professional, or personal tasks."],
    ["p", "The initial user assumptions were developed from the original use case and informed the design of the MVP. These assumptions describe the anticipated needs, behaviors, and characteristics of the intended user population. They are treated as design assumptions rather than validated findings and would require user research and usability testing to confirm."],
    ["h3", "Assumptions of the User"],
    ["ul", ["The user has access to a computer.", "The user is capable of independent work.", "The user understands or has used the Pomodoro method before."]],
    ["p", "The largest barrier to entry is the assumption that users already understand the Pomodoro method. Because it is central to the experience, unfamiliar users may not understand the purpose of the timed intervals and breaks. Future iterations should introduce the method without requiring prior knowledge."],
    ["h2", "User Interaction Model"],
    ["p", "The Task Monsters experience follows a linear task-to-completion sequence designed to minimize unnecessary decision-making during a work session. The flow separates task planning, focused work, and completion into distinct stages."],
    ["p", "The experience begins when the user identifies a task. Defining the task before starting the timer establishes a specific objective for the upcoming work period."],
    ["p", "The user then selects a work interval based on the amount of time they want to commit. Easy, Medium, and Hard correspond to 15-, 25-, and 30-minute intervals, while Custom allows the user to define their own duration."],
    ["p", "Once an interval is selected, the system introduces the corresponding monster and health state and begins the work session. During this stage, the primary interaction is intentionally limited: the user works on the task while the timer runs and the monster's health decreases."],
    ["p", "When the timer reaches zero, the system transitions the monster into its defeated state, providing immediate confirmation that the work interval has been completed."],
    ["p", "The user then reaches a decision point: begin another task or end the session. Selecting another task returns the user to the task-identification stage, creating a repeatable cycle. Ending the session concludes the current workflow."],
    ["h2", "Design Choices"],
    ["p", "The design of Task Monsters was guided by the goal of reducing the cognitive load associated with starting and sustaining a task. Each interaction was designed to provide a clear next step while maintaining user control over the length and pace of a work session."],
    ["h3", "Time-based difficulty"],
    ["p", "The difficulty system is based on sustained attention rather than task complexity. Users can select Easy, Medium, Hard, or create a Custom interval based on their individual attention span and needs. A 13-year-old user, for example, may benefit from shorter work periods and more frequent breaks, while another user may be comfortable with longer intervals; different tasks may also require different amounts of sustained focus."],
    ["h3", "Distraction-free Design"],
    ["p", "Task Monsters uses minimal visual and auditory stimulation during active work periods to support sustained attention. The interface avoids flashy graphics and ongoing sounds, while color changes and a brief sound cue are used only when the experience transitions between work and break modes to bring the user's attention back to the application."],
    ["h3", "Gamification Mechanics"],
    ["table", ["Game Mechanic", "Function in the Experience"], [
      ["Monster", "Represents the user's current task and provides a visual object for the work session."],
      ["Health", "Represents the remaining work time within the selected session."],
      ["Health Reduction", "Provides continuous visual feedback as time passes during the work interval."],
      ["Difficulty Levels", "Establish different work intervals and allow users to select an appropriate duration for sustained focus."],
      ["Defeat State", "Provides a clear visual endpoint when the selected work interval is completed."],
      ["New-Task Prompt", "Allows the user to continue the task cycle or end the session after completing an interval."],
    ]],
    ["h2", "Features to Come"],
    ["h3", "Pomodoro Explanation"],
    ["p", "Add an optional introduction explaining the Pomodoro method, including how work intervals and breaks function within Task Monsters. This would reduce the barrier to entry for users who are unfamiliar with the technique."],
    ["h3", "Session history and analytics"],
    ["p", "Track completed work sessions, total focused time, and tasks completed over time. This could allow users to identify patterns in their work habits."],
    ["h3", "Progress tracking"],
    ["p", "Provide longer-term visualizations of completed sessions and time spent working beyond the individual monster encounter."],
    ["h3", "Expanded monster system"],
    ["p", "Introduce additional monster designs and potentially allow users to encounter different monsters across sessions."],
    ["h3", "Accessibility and personalization"],
    ["p", "Expand customization of timers, visual presentation, notifications, and interaction preferences to accommodate different user needs."],
    ["h2", "Reflection"],
    ["p", "I am most proud of turning an idea I have been developing for years into an interactive experience that other people can actually use. What began as a paper-and-pencil system has now become a functional web application."],
    ["p", "Building the MVP also required me to move beyond the design process and work directly with the technology. While Base44 accelerated development, I had to use my programming knowledge to achieve the interactions I wanted."],
    ["p", "The digital version is also still an evolving translation of the original concept. The paper version included a D20 mechanic, where I would roll after completing a task to determine how much damage I dealt to the monster. I am still exploring how that mechanic could be incorporated into the digital experience while maintaining a clear and intuitive user flow."],
    ["p", "Ultimately, this project demonstrated the value of moving an idea from concept to prototype. Building the experience has given me a functional foundation to test, evaluate, and continue developing rather than leaving the concept on paper."],
  ],
};
attach("task-monsters", "Summary", "right", F("Hand-drawn journal sketch titled Task Demon, dated 2.12.2023: a fluffy monster with large round eyes saying meep meep, above a progress bar marked in tens with the word Tasks below", "The original paper Task Demon, 2023.", "images/task-monsters/sketch.jpg"));
attach("task-monsters", "User Interaction Model", "right", F("Flowchart of the Task Monsters user flow. The user starts a session, identifies a task, and chooses a monster sprite. They choose a Pomodoro length: Easy (15-minute sessions), Medium (25 minutes), Hard (30 minutes), each with a 5-minute short break and 4 cycles, or Custom. The monster appears with the timer, and the user works on the task until the timer is complete. A defeated-monster animation plays, and the user is prompted to start a new task: yes returns to identifying a task, no ends the session.", "The user flow wireframe.", "images/task-monsters/wireframe.png"));
figAfter("task-monsters", "User Interaction Model", ["p", "[View the wireframe in Figma](https://www.figma.com/board/U3qfmojUac8lUoHbXcLmq7/Task-Monsters?node-id=0-1)"]);
figAfter("task-monsters", "User Interaction Model", ["carousel", "Task Monsters screens", [
  { video: "images/task-monsters/demo.mov", alt: "Screen recording of a Task Monsters session: the user enters a task, picks a battle length, and the monster's health drains as the timer counts down", cap: "A battle in progress." },
  F("Task Monsters battle screen for the task Write the case study!, showing a pixel-art ghost at 328 of 400 HP, a 06:50 timer, and Round 1 of 4 marked Focus", "Focus round: the monster loses health as you work.", "images/task-monsters/focus.jpg"),
  F("Task Monsters battle screen during a break, with a blue background, the ghost at 300 of 400 HP, a 04:58 timer, and Round 2 of 4 marked Break", "Break round: the background changes color to signal the switch.", "images/task-monsters/break.jpg"),
], { auto: true }]);

DETAILS["the-wolf-in-your-inbox"] = {
  title: "The Wolf in Your Inbox: A Pop-Up Story About Phishing Emails",
  desc: "An email training activity that teaches people to spot phishing, told as a rhyming pop-up storybook with Camtasia quizzes. By Elijah Browne.", // search and link-preview description
  tryIt: "top",
  storyboard: "storyboard",
  embed: ["The Wolf in Your Inbox (interactive Camtasia video)", "wolf-in-your-inbox/index.html", { link: "Watch it in a new tab", allow: "fullscreen; autoplay", ratio: "16 / 9" }],
  body: [
    ["h2", "Summary"],
    ["p", "The Wolf in Your Inbox is an email training activity that teaches people to spot phishing. **It is not a recertification.** There’s no certificate to renew. It’s a short story people can watch in one sitting and use the next time they open their inbox."],
    ["p", "A wolf spends a snowy day sending fake emails. Learners follow him through a pop-up book, stop to decide what they would do, and finish by sorting real emails from scams on their own."],
    ["fig", {"alt": "A closed blue storybook on a wooden desk, titled The Wolf in Your Inbox, with white paw prints on the cover.", "cap": "The story starts with a closed book on a desk.", "src": "images/wolf-in-your-inbox/book-cover.jpg"}],
    ["h2", "The Challenge"],
    ["p", "Phishing emails work because they rush people. An email says the account closes tonight or the boss needs a favor by five, and a person clicks before they think. Looking for typos doesn’t help much when the email is well written."],
    ["p", "The audience made it harder. The activity had to work for someone in any job, whether they’re confident with technology or not, at a desk or on a phone. It also had to feel worth watching, since this is a topic people tend to tune out."],
    ["p", "I wanted one idea to stick: when a message says “hurry,” go slow."],
    ["h2", "Designing the Experience"],
    ["p", "The story runs 17 pages and about four and a half minutes, not counting the questions. It opens with the wolf making his plan, moves through three scams, and ends with what to do if you already clicked."],
    ["h3", "Based on guidance from the FBI and other federal agencies"],
    ["p", "I started with research, using [Google’s Gemini Notebook](https://notebook.google.com/notebook/057688b5-8590-4ad6-a50c-0cfa5171afde) (formerly NotebookLM) to pull my sources together. They ranged from FBI and Federal Trade Commission (FTC) advice on phishing to playbooks companies use with their own employees. The table shows how the story lines up with public guidance from the [FBI](https://www.fbi.gov/how-we-can-help-you/scams-and-safety/common-frauds-and-scams/business-email-compromise) and the [Cybersecurity and Infrastructure Security Agency (CISA)](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing), the federal agency that helps protect the country from cyberattacks."],
    ["table", ["In the story", "What the guidance says"], [["**“Hurry” means go slow**", "The FBI says to be extra careful when someone pushes you to act fast. CISA lists urgent language as a sign of phishing."], ["**Call the vendor on the number on file**", "The FBI says to confirm any change to an account number, and to look up the phone number yourself."], ["**Use your own bookmark to sign in**", "CISA says to skip the link and go to the website on your own."], ["**Check with your manager about the gift cards**", "The FBI uses a boss asking for gift cards as an example of this scam, and says to confirm requests in person or by phone."]]],
    ["h3", "Three scams, one trick"],
    ["p", "Each scam follows the same steps: the email arrives, the story pauses for a question, and the next page explains the answer."],
    ["table", ["Email", "What the wolf wants", "What the learner practices"], [["**The vendor**", "New bank details passed along by noon", "Calling the number already on file"], ["**The login**", "A password before it “expires” tonight", "Going to the site with their own bookmark"], ["**The boss**", "Gift cards by five, kept secret", "Checking with their manager through the company directory"]]],
    ["fig", {"alt": "An open pop-up book. An email from Pinecone Paper Supply asks for new bank details to be passed along by noon. Wolf ears and a tail stick out from behind it.", "cap": "The vendor email, with the wolf’s ears and tail giving him away.", "src": "images/wolf-in-your-inbox/vendor-email.jpg"}],
    ["fig", {"alt": "A pop-up email says Your password expires tonight, with a glowing red Sign in button and a cursor over it.", "cap": "The story pauses here so learners can choose what to do.", "src": "images/wolf-in-your-inbox/login-question.jpg"}],
    ["h3", "An ending without shame"],
    ["p", "Some people will click. The last part of the story shows someone who did and feels too embarrassed to say so. The message is to tell IT right away, because staying quiet only helps the wolf."],
    ["fig", {"alt": "On the left page the wolf walks away over a snowy hill. On the right, a person with red cheeks hides behind a laptop.", "cap": "The wolf leaves with nothing, but someone who clicked is too embarrassed to say so.", "src": "images/wolf-in-your-inbox/if-you-clicked.jpg"}],
    ["h3", "Final quiz"],
    ["p", "In the story, the wolf’s emails have ears and a tail. In the final quiz, they don’t. Learners look at sample emails and decide which are safe and which are scams, using only what the emails say."],
    ["fig", {"alt": "A pop-up mailbox with letters in front of it, between a red bin labeled Toss and a green bin labeled Keep.", "cap": "The last page leads into the final quiz: toss it or keep it?", "src": "images/wolf-in-your-inbox/final-quiz.jpg"}],
    ["h2", "Design Choices"],
    ["dl", [["A story instead of a slideshow.", "A pop-up book isn’t what people expect from email safety training. The rhyme and the wolf give learners something to remember when a real email shows up."], ["Hurry is the clue.", "Every fake email has a deadline, and most pages with one show a clock. By the third scam, learners have seen the same trick three times."], ["Emails that look like emails.", "Each scam pops up as a message with a sender, a subject line and a request. Learners practice on something close to what lands in their inbox."], ["Support that goes away.", "The ears and tail make the scams easy to spot at first. The quiz takes them away, so learners finish by doing it on their own."], ["Tips that work anywhere.", "Many people read work email on a phone, where they can’t rest a mouse on a link to check it. I kept to habits that work on any device, such as calling a number you already have."], ["A reason to care.", "Early in the story, the narrator says that the wolf only needs one click, and it could be yours. The same habits protect a personal inbox too."]]],
    ["h2", "How It Was Made"],
    ["h3", "The book: a Claude artifact"],
    ["p", "The pop-up book is a Claude artifact, an interactive 3D page that runs in a web browser. I planned the learner, the scams and the questions first. Then I wrote a storyboard for all 17 pages and directed the build."],
    ["carousel", "Storyboard: The Wolf in Your Inbox", [
      { src: "images/wolf-in-your-inbox/storyboard/01.jpg", alt: "Storyboard slide. Opening, The Cover. The closed blue book on a wood desk.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/02.jpg", alt: "Storyboard slide. Scene 1, The Snowy Street. Blue houses with envelopes piled on the roofs.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/03.jpg", alt: "Storyboard slide. Scene 2, The Wolf’s Plan. The wolf writes Your Boss over and over.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/04.jpg", alt: "Storyboard slide. Scene 3, It Could Be You. The wolf’s face fills the pop-up.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/05.jpg", alt: "Storyboard slide. Scene 4, The Secret. An envelope stamped Hurry! behind a stop sign.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/06.jpg", alt: "Storyboard slide. Scene 5, The Vendor’s Email. An email with new bank details and a clock at nine.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/07.jpg", alt: "Storyboard slide. Scene 6, Quiz 1 Setup. A phone between the number in the email and the number on file.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/08.jpg", alt: "Storyboard slide. Knowledge check asking which number you should call.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/09.jpg", alt: "Storyboard slide. Scene 7, The Vendor Answer. The wolf answers the number from the email, and the number on file has a check mark.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/10.jpg", alt: "Storyboard slide. Scene 8, The Login Email. A password email and a clock at noon.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/11.jpg", alt: "Storyboard slide. Scene 9, Quiz 2 Setup. A glowing Sign in button.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/12.jpg", alt: "Storyboard slide. Knowledge check asking for the safest way to check your account.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/13.jpg", alt: "Storyboard slide. Scene 10, The Login Answer. The wolf behind a Sign in door, beside the real work portal.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/14.jpg", alt: "Storyboard slide. Scene 11, The Boss’s Email. A gift card request and a clock at four.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/15.jpg", alt: "Storyboard slide. Scene 12, Quiz 3 Setup. The email between gift cards and a company directory.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/16.jpg", alt: "Storyboard slide. Knowledge check asking what to do when your manager sends an urgent secret.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/17.jpg", alt: "Storyboard slide. Scene 13, The Boss Answer. The wolf’s mask slips, and the real manager has a check mark.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/18.jpg", alt: "Storyboard slide. Scene 14, If You Clicked. The wolf walks away while a worker hides behind a laptop.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/19.jpg", alt: "Storyboard slide. Scene 15, Tell IT. An IT worker with a lantern sends the wolf running.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/20.jpg", alt: "Storyboard slide. Scene 16, Your Turn. A magnifying glass shows paw prints on a plain letter.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/21.jpg", alt: "Storyboard slide. Scene 17, Final Quiz Setup. A mailbox between Toss and Keep bins.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/22.jpg", alt: "Storyboard slide. Final quiz question about new bank details.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/23.jpg", alt: "Storyboard slide. Final quiz question about a shared file.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/24.jpg", alt: "Storyboard slide. Final quiz question about a secret favor.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/25.jpg", alt: "Storyboard slide. Final quiz question about a meeting reminder.", cap: "Storyboard: The Wolf in Your Inbox." },
      { src: "images/wolf-in-your-inbox/storyboard/26.jpg", alt: "Storyboard slide. Closing, The Back Cover. The book is small on the desk.", cap: "Storyboard: The Wolf in Your Inbox." },
    ], { id: "storyboard", wide: true }],
    ["h3", "The voice: ElevenLabs"],
    ["p", "The narrator is an ElevenLabs voice. I wanted a warm storyteller, like someone reading to you on a winter night. I marked up the script with cues such as whispering, chuckling and pausing, so the wolf’s plan sounds sneaky and the tips sound calm."],
    ["p", "I made a separate clip for each page. The clips are built into the book, and each page turns when its clip ends."],
    ["h3", "The video: Camtasia"],
    ["p", "On its own, the book is a story you watch. Camtasia is where it became a training activity."],
    ["p", "I recorded the book on screen with its narration, so the page turns and the voice were already in sync. Then I edited the recording and added the questions right where the story asks them. I had planned for this in the book itself: the three question pages hold for a few extra seconds, which left a clean spot on the timeline for each quiz."],
    ["ul", ["**The vendor:** Which number should you call?", "**The login:** What is the safest way to check your account?", "**The boss:** It’s your manager, it’s urgent and it’s a secret. What do you do?"]],
    ["p", "The video stops at each question, so learners have to decide before the wolf’s trick is explained. The final quiz comes after the last page, when the narrator asks which letters to toss and which to keep."],
    ["h2", "Built for an LMS"],
    ["p", "I exported the video from Camtasia as a SCORM package, a standard that lets a learning management system (LMS) launch the activity and record the results. A company could see who finished and how they scored on the questions."],
    ["p", "This still isn’t a recertification. The scores are there to show which tricks people miss, so the company knows what to teach next."],
    ["h2", "How I’d Share It"],
    ["p", "I think this activity would work best sent out alongside a slide deck of the company’s own policies. The story teaches habits that apply anywhere, like slowing down and checking first. The deck would cover what’s specific to that workplace, such as who to report a suspicious email to and how payment changes get approved."],
    ["h2", "How I’d Measure It"],
    ["p", "The final quiz shows whether learners can tell a scam from a safe email right after the activity. The better test comes later. In this scenario, IT sends a practice phishing email every week and about 70% of employees spot it. I’d compare that number before and after the activity. The 70% is sample data made up for this project."],
    ["h2", "Reflection"],
    ["p", "My first draft was about scams anyone might get, like a package that’s stuck or a friend who needs money. Moving the story into the workplace made it stronger, because every tip became something a person could do at their desk that day."],
    ["p", "The rhyme was the hardest part. Some lines sounded good but didn’t teach the right thing, and others had the right message but didn’t sound right. I kept rewriting until they did both."],
    ["h2", "Sources"],
    ["p", "I collected these in a Gemini Notebook called [Recognizing and Avoiding Phishing Scams](https://notebook.google.com/notebook/057688b5-8590-4ad6-a50c-0cfa5171afde)."],
    ["ul", ["[Business Email Compromise (BEC) Playbook](https://www.jpmorgan.com/content/dam/jpm/commercial-banking/insights/cybersecurity/defending-against-business-email-compromise.pdf), J.P. Morgan", "[Cybersecurity Awareness Toolkit](https://campusguard.com/wp-content/uploads/Cybersecurity-Awareness-Toolkit-Gone-Phishing.pdf), CampusGuard", "[Employee Clicked a Phishing Link? What to Do, Step by Step](https://mainsaildata.com/blog/employee-clicked-phishing-link-what-to-do), Mainsail Data", "[How To Recognize and Avoid Phishing Scams](https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams), Federal Trade Commission", "[Incident Response Plan Template](https://traztech.ca/downloads/templates/incident-response-plan-template.pdf?v=1797995530), TrazTech", "[Phishing Awareness Policy Template](https://cdn.prod.website-files.com/664e6b29f3ed49c2317db2f2/6839d1e5ac9ba3c7b1852b60_Phishing%20Awareness%20Policy%20TEMPLATE.pdf)", "[Phishing Email Examples: 12 Lures Hitting Small Businesses](https://www.netsysgroup.com/blog/phishing-email-examples), The NetSys Group", "[Phishing Simulation Best Practices: 2026 Playbook](https://hoxhunt.com/blog/phishing-simulation-best-practices), Hoxhunt", "[Spoofing and Phishing](https://www.fbi.gov/how-we-can-help-you/scams-and-safety/common-frauds-and-scams/spoofing-and-phishing), Federal Bureau of Investigation (FBI)", "[The Essential Guide to Business Email Compromise](https://assets.contentstack.io/v3/assets/blt7299c7d8ec45054b/bltd89e3f88a1b41627/6adfae5470e4a5ede79039d3/The_Essential_Guilde_to_BEC.pdf), Abnormal AI"]],
    ["h2", "Credit"],
    ["p", "Voiceover made with [ElevenLabs](https://elevenlabs.io). Pop-up book built with Claude."],
  ],
};

DETAILS["oakferry-emerging-talent-program"] = {
  title: "Oakferry Emerging Talent Program: A 90-Day Guide for New Grads",
  desc: "An interactive onboarding guide for 18-year-olds starting their first job, with Camtasia videos, AI feedback practice and checklists. By Elijah Browne.", // search and link-preview description
  tryIt: "top", // bottom Try It button scrolls back up to the town
  storyboard: "storyboard", // bottom Storyboard button goes to the first storyboard (Video 1)
  embed: ["Oakferry Emerging Talent Program (interactive town map)", "oakferry-course-cecc3efa0377/index.html?v=2", { link: "Try it in a new tab", allow: "fullscreen; microphone; autoplay" }], // raise ?v= after updating the lesson files, so browsers load the new version
  body: [
    ["h2", "Summary"],
    ["p", "I teach high school students, and many of them are starting their first jobs. I built this guide around the things I’ve watched them get stuck on: pay stubs, new hire forms, professional emails and feedback."],
    ["p", "The guide is a walk across town. It starts at graduation and makes five stops, ending in the manager’s office on day 90. New hires can open it whenever they need it, so the help is there on day 90 as well as on day one."],
    ["p", "It’s also packaged with SCORM 1.2 and tested in Moodle, so a company could assign it in its own learning management system (LMS) and see who finishes."],
    ["h2", "The Challenge"],
    ["p", "My students have told me about their job training. They didn’t understand all the forms they had to fill out, and they checked out while someone explained them."],
    ["p", "In class, I see the other half of the problem. Students mix up gross and net pay. Giving a professional email the right tone takes practice, which is why that lesson has been a staple in my class. Accepting and receiving feedback is hard for them too."],
    ["p", "Standard training covers a lot of this in one sitting, often before a new hire has any use for it. I wanted something they could come back to."],
    ["h2", "Designing the Experience"],
    ["p", "The idea started with “New hire guide,” an interactive map I found online by Tammy Taabassum. I saw a way to flip standard training into something learners can explore and come back to. I chose the stops and what learners do at each one, then worked with Claude to redesign and build the map for 18-year-olds in their first job."],
    ["h3", "Five stops, 90 days"],
    ["p", "Each stop matches a point in a new hire’s first 90 days and the question they’re likely to have then."],
    ["table", ["Stop", "Place", "What the learner does"], [
      ["**Start here**", "Home", "Watches a video on what to bring and practices a professional email"],
      ["**First day**", "Oakferry store", "Works through a checklist of forms and introductions"],
      ["**Two weeks**", "The bank", "Reads a pay stub and budgets a paycheck"],
      ["**30 days**", "Coffee shop", "Practices a feedback conversation with their manager"],
      ["**Day 90**", "Manager’s office", "Reflects, sets goals and gets ready for a review"],
    ]],
    ["side", "right", F("The town map with the 'Before you start' checklist open. Identification and Social Security card are checked off, and banking information is not.", "Checking off an item moves the learner along the trail.", "images/oakferry/map-checklist.jpg"), [
      ["p", "A red trail fills in as learners finish tasks, and their progress is saved in their browser."],
    ]],
    ["h3", "Feedback practice with an AI manager"],
    ["p", "Reading about feedback doesn’t prepare you for hearing it. At the 30-day stop, learners talk with Anna Kirkpatrick, Jesse’s manager, in an AI conversation built with devlin.ai. They can stumble and try again before the real one."],
    ["h3", "Documents that look like the real thing"],
    ["p", "The map includes ten sample documents, including an offer letter, pay stubs, an emergency contact form and a self-evaluation. New hires can see what each one looks like before they’re handed their own."],
    ["h2", "Design Choices"],
    ["dl", [
      ["Help when it’s needed.", "Each stop answers a question new hires are likely to have at that moment. Pay stub help sits at the two-week stop because that’s when the first paycheck raises questions. Feedback practice sits at 30 days, right before a check-in with a manager."],
      ["Explain the why.", "My students checked out when someone walked them through forms without making them make sense. The guide says what each form or document is for, so a W-4 is more than another page to sign."],
      ["One format per job.", "Video explains, conversation builds a skill, documents give a reference and checklists keep track. Each stop uses only what it needs. The first day has no video at all, because a new hire is busy enough and a checklist does the job."],
      ["One story to follow.", "Jesse and Anna carry the learner from the videos into the feedback conversation. Anna explains the pay stub at two weeks, then sits down with Jesse at 30 days. Learners get to see someone else be new before they have to be."],
    ]],
    ["side", "right", F("Paycheck tool splitting $1,197.69 into $598.85 for needs, $359.31 for wants and $239.54 for savings.", "Learners enter a paycheck and see it split 50/30/20.", "images/oakferry/split-your-paycheck.jpg"), [
      ["dl", [
        ["Practice with no stakes.", "Learners can try a paycheck split or a hard conversation without a grade or a boss watching. They can enter any paycheck amount and see what changes."],
      ]],
    ]],
    ["dl", [
      ["Short pieces.", "My students tune out long training, so everything is broken into small parts they can finish and leave. Both videos run under two minutes, and most checklists are only a few items long."],
      ["Freedom to move around.", "Every stop is open from the start. Someone who’s confused about a paycheck can go straight to the bank without finishing the stops before it."],
      ["Progress you can see.", "The red trail grows with each finished task. It turns a list of paperwork into something that feels like getting somewhere, and learners can pick up where they left off."],
    ]],
    ["h2", "The Camtasia Videos"],
    ["p", "Both videos follow Jesse, who just graduated and has never had a job. Each one runs under two minutes and pauses for at least one quiz question, so learners can’t just let it play."],
    ["h3", "Jesse and Anna"],
    ["p", "I started in Lottie, where I designed Jesse and Anna as vectors in the Corporate Memphis style: simple shapes, flat colors and long limbs. It’s a look people already know from workplace apps and company graphics, so it fits an onboarding video. Their purple and teal skin is unrealistic on purpose, so neither character stands in for a real group of people."],
    ["p", "I didn’t want AI-generated images, because their style can shift from one picture to the next. With vectors, Jesse is the same Jesse in every scene. Once the designs were done, I handed them to Claude to animate as a set of short clips, such as pointing, nodding, talking and looking surprised."],
    ["p", "That gave me a small library to work from in Camtasia. I could match a clip to each line of the voiceover."],
    ["h3", "Video 1: What to bring on your first day"],
    ["carousel", "Storyboard: what to bring on your first day", [
      { src: "images/oakferry/storyboard-before-you-start/01.jpg", alt: "Storyboard slide. Scene 1, Meet Jesse. Jesse waves, then an acceptance letter from Oakferry appears.", cap: "Storyboard: what to bring on your first day." },
      { src: "images/oakferry/storyboard-before-you-start/02.jpg", alt: "Storyboard slide. Scene 2, The Issue. Jesse thinks with a hand on their chin.", cap: "Storyboard: what to bring on your first day." },
      { src: "images/oakferry/storyboard-before-you-start/03.jpg", alt: "Storyboard slide. Scene 3, The Question. Jesse shrugs, then the title First Day Checklist appears.", cap: "Storyboard: what to bring on your first day." },
      { src: "images/oakferry/storyboard-before-you-start/04.jpg", alt: "Storyboard slide. Scene 4, ID for the I-9. A photo ID, a passport and a Social Security card, ending on Original Documents Only.", cap: "Storyboard: what to bring on your first day." },
      { src: "images/oakferry/storyboard-before-you-start/05.jpg", alt: "Storyboard slide. Scene 5, Quiz Setup. Jesse thinks while the question is asked.", cap: "Storyboard: what to bring on your first day." },
      { src: "images/oakferry/storyboard-before-you-start/06.jpg", alt: "Storyboard slide. Knowledge check asking which documents Jesse can bring to complete the I-9.", cap: "Storyboard: what to bring on your first day." },
      { src: "images/oakferry/storyboard-before-you-start/07.jpg", alt: "Storyboard slide. Scene 6, Social Security Number. Jesse points to a sample card, then stands beside a blank W-4.", cap: "Storyboard: what to bring on your first day." },
      { src: "images/oakferry/storyboard-before-you-start/08.jpg", alt: "Storyboard slide. Scene 7, Bank Information. A sample check with its routing and account numbers labeled.", cap: "Storyboard: what to bring on your first day." },
      { src: "images/oakferry/storyboard-before-you-start/09.jpg", alt: "Storyboard slide. Scene 8, Ready. The finished checklist with all three items, then Jesse cheers.", cap: "Storyboard: what to bring on your first day." },
      { src: "images/oakferry/storyboard-before-you-start/10.jpg", alt: "Storyboard slide. Scene 9, But Wait. Jesse shrugs, then learners are sent to the email lesson.", cap: "Storyboard: what to bring on your first day." },
    ], { id: "storyboard", wide: true }],
    ["p", "Jesse gets ready for day one with three things: ID, a Social Security number and bank information. My students told me they didn’t understand the forms they were handed, so the video connects each item to the reason it’s needed:"],
    ["ul", [
      "**ID** is for the I-9, which shows who you are and that you’re allowed to work in the United States.",
      "**A Social Security number** is for the W-4, which tells your employer how much federal income tax to take out.",
      "**Bank information** is for direct deposit, and one missing digit can keep your pay from arriving.",
    ]],
    ["p", "A checklist builds on screen as Jesse goes, so learners finish with the full list in front of them. Partway through, they choose which set of documents would work for the I-9. A wrong answer takes them back to the part that explains it. The video ends by sending them to the next task at that stop, writing a professional email."],
    ["h3", "Video 2: Reading your first pay stub"],
    ["carousel", "Storyboard: reading your first pay stub", [
      { src: "images/oakferry/storyboard-pay-stub/01.jpg", alt: "Storyboard slide. Scene 1, Payday. Jesse cheers with a phone in the air.", cap: "Storyboard: reading your first pay stub." },
      { src: "images/oakferry/storyboard-pay-stub/02.jpg", alt: "Storyboard slide. Scene 2, The Surprise. Jesse looks worried beside a bank alert for $1,197.69.", cap: "Storyboard: reading your first pay stub." },
      { src: "images/oakferry/storyboard-pay-stub/03.jpg", alt: "Storyboard slide. Scene 3, Ask Anna. Jesse talks with their manager, Anna.", cap: "Storyboard: reading your first pay stub." },
      { src: "images/oakferry/storyboard-pay-stub/04.jpg", alt: "Storyboard slide. Scene 4, Three Parts of a Pay Stub. Gross pay, deductions and net pay are highlighted in turn.", cap: "Storyboard: reading your first pay stub." },
      { src: "images/oakferry/storyboard-pay-stub/05.jpg", alt: "Storyboard slide. Scene 5, Quiz 1 Setup. The pay stub stays on screen.", cap: "Storyboard: reading your first pay stub." },
      { src: "images/oakferry/storyboard-pay-stub/06.jpg", alt: "Storyboard slide. Knowledge check asking which number landed in Jesse’s bank account.", cap: "Storyboard: reading your first pay stub." },
      { src: "images/oakferry/storyboard-pay-stub/07.jpg", alt: "Storyboard slide. Scene 6, The Answer. Net pay of $1,197.69 is highlighted.", cap: "Storyboard: reading your first pay stub." },
      { src: "images/oakferry/storyboard-pay-stub/08.jpg", alt: "Storyboard slide. Scene 7, Deductions. The deductions are highlighted, then a blank W-4 sits between Jesse and Anna.", cap: "Storyboard: reading your first pay stub." },
      { src: "images/oakferry/storyboard-pay-stub/09.jpg", alt: "Storyboard slide. Scene 8, 50/30/20. Three jars labeled Needs 50%, Wants 30% and Savings 20%.", cap: "Storyboard: reading your first pay stub." },
      { src: "images/oakferry/storyboard-pay-stub/10.jpg", alt: "Storyboard slide. Scene 9, Quiz 2 Setup. The pay stub returns with net pay highlighted.", cap: "Storyboard: reading your first pay stub." },
      { src: "images/oakferry/storyboard-pay-stub/11.jpg", alt: "Storyboard slide. Knowledge check asking how much of the check Jesse should save.", cap: "Storyboard: reading your first pay stub." },
      { src: "images/oakferry/storyboard-pay-stub/12.jpg", alt: "Storyboard slide. Scene 10, The Answer. The pay stub, then Jesse thinking about a budget.", cap: "Storyboard: reading your first pay stub." },
      { src: "images/oakferry/storyboard-pay-stub/13.jpg", alt: "Storyboard slide. Scene 11, The Payroll Portal. A phone shows 20% going to savings and 80% to checking.", cap: "Storyboard: reading your first pay stub." },
      { src: "images/oakferry/storyboard-pay-stub/14.jpg", alt: "Storyboard slide. Scene 12, Wrap. Jesse points to the pay stub, then cheers.", cap: "Storyboard: reading your first pay stub." },
    ], { id: "storyboard-2", wide: true }],
    ["p", "This one starts with a surprise. Jesse earned $1,440, but only $1,197.69 landed in the bank. I opened with that moment because it’s where gross and net pay stop being vocabulary words and start to matter."],
    ["side", "right", F("Camtasia project with Jesse beside a payroll app on a phone. The timeline has quiz markers named Net Pay and 50/30/20.", "Behind the scenes: the pay stub video in Camtasia, with quiz questions marked on the timeline.", "images/oakferry/camtasia-pay-stub.jpg"), [
      ["p", "Jesse asks their manager, Anna, and learns that it’s not a mistake. The video then walks through the pay stub one part at a time. Gross pay, deductions and net pay each turn gold as they’re named, so learners always know where to look."],
      ["p", "Next, three jars introduce the 50/30/20 rule for needs, wants and savings. Learners answer two questions along the way: which number landed in Jesse’s account, and about how much of it to save. Both use the numbers from Jesse’s pay stub, so learners practice on the example they just saw."],
    ]],
    ["btns", [
      ["Watch Video 1: First Day", "oakferry-course-cecc3efa0377/videos/before-you-start/index.html"],
      ["Watch Video 2: Pay Stub", "oakferry-course-cecc3efa0377/videos/two-weeks/index.html"],
    ]],
    ["h2", "Built for an LMS"],
    ["p", "The guide started as a web page that saves progress in the learner’s browser. That works for someone exploring on their own, but a company like Oakferry would need to know who finished."],
    ["p", "So I packaged it with SCORM 1.2, a standard that lets an LMS launch the guide and record when a learner completes it. The guide is marked complete once every item is checked off. There’s no pass or fail, because the goal is to get new hires ready, not to grade them."],
    ["p", "I tested the package in Moodle to make sure it works inside a real LMS and not only on my own website."],
    ["h2", "Reflection"],
    ["p", "My students shaped this project more than any tool did. Knowing where they get stuck told me what each stop had to do, and that made it easier to choose between a video, a conversation and a checklist."],
    ["p", "I also want to add captions to the Camtasia videos. The free version of Camtasia doesn’t let me do that, so they’re still on my list."],
    ["h2", "Credit"],
    ["p", "Adapted from “New hire guide” by [Tammy Taabassum](https://taamannae.dev/) on Claude Explore."],
  ],
};
// Wolf: photos beside the text, alternating sides
{
  const W = DETAILS["the-wolf-in-your-inbox"].body, take = (src) => { const i = W.findIndex((b) => b[0] === "fig" && b[1].src === src); return W.splice(i, 1)[0][1]; };
  const book = take("images/wolf-in-your-inbox/book-cover.jpg"), vendor = take("images/wolf-in-your-inbox/vendor-email.jpg"), login = take("images/wolf-in-your-inbox/login-question.jpg");
  const clicked = take("images/wolf-in-your-inbox/if-you-clicked.jpg"), quiz = take("images/wolf-in-your-inbox/final-quiz.jpg");
  attach("the-wolf-in-your-inbox", "Summary", "right", book);
  figAfter("the-wolf-in-your-inbox", "Three scams, one trick", ["figs", [vendor, login]]);
  attach("the-wolf-in-your-inbox", "An ending without shame", "left", clicked);
  attach("the-wolf-in-your-inbox", "Final quiz", "right", quiz);
}
attach("oakferry-emerging-talent-program", "Feedback practice with an AI manager", "left", F("Chat window where Anna thanks Jesse for coming in and says she has notes on the first 30 days, with a box to type a response.", "Anna starts the 30-day feedback conversation.", "images/oakferry/anna-feedback-chat.jpg"));
attach("oakferry-emerging-talent-program", "Jesse and Anna", "left", F("Character sheet showing Jesse surprised, sad, pointing and nodding, and Anna idle, talking, happy and pointing.", "Jesse and Anna, with some of the animated clips used in the videos.", "images/oakferry/jesse-and-anna.jpg"));

DETAILS["patient-information-confidentiality-policy-review"] = {
  title: "Patient Information Confidentiality Policy Review Game",
  sub: "Making privacy training something people want to play",
  img: IMG.fernwood,
  embed: ["Patient privacy lesson (slides and game)", "privacy-lesson/index.html"],
  tryIt: "top",
  storyboard: "storyboard",
  body: [
    ["h2", "Summary"],
    ["p", "I turned an 11-page patient privacy policy into a short eLearning module that staff can take in their browser. Six narrated slides teach the rules. Then a 7-minute game puts them to work. It all runs in a custom HTML5 player I built with Claude Code."],
    ["p", "In the game, the learner spends one workday on the floor at Fernwood Health Clinic. Five coworkers each bring one privacy question. Every call has a consequence, and every right answer traces back to a line in the policy."],
    ["p", "Fernwood is a fictional clinic I created for this project. The policy, the people, and the problems are invented, but they are modeled on the privacy situations real clinic staff face every day."],
    ["h2", "The Challenge"],
    ["p", "Fernwood's privacy policy is 11 pages long. It covers everything. Release forms, caller verification, printed records, workstation security, incident reporting. It is accurate and complete."],
    ["p", "And almost nobody reads it."],
    ["p", "Staff sign an acknowledgment once a year. They scroll to the bottom, check the box, and go back to work. The policy exists, but it doesn't live on the floor."],
    ["h2", "Designing the Experience"],
    ["p", "The module teaches first, then lets people practice. The slides cover the rules in under four minutes. The game is the final activity, and it's where the decisions happen."],
    ["h3", "1. One shift, five calls"],
    ["p", "The learner plays a supervisor on the clinic floor for one shift. Coworkers sit at their desks and call out when they need help: \"Elijah, got a minute?\""],
    ["fig", F("Patient Privacy Rounds clinic floor in pixel art at 9:00: four offices along the top, a printer station, a conference table and a waiting area, with coworkers at their desks. A status bar reads Priya needs you. Walk over, or tap Priya.", "The clinic floor at 9:00. Coworkers call out when they need you.", "images/fernwood/floor.jpg")],
    ["p", "The learner walks over and hears the situation. Each call has three choices."],
    ["table", ["Call", "Coworker", "Situation", "Right call"], [
      ["1", "Priya, front desk phones", "A son wants his mom's lab results. No release on file.", "Don't confirm she's a patient. She can call or sign a release."],
      ["2", "Theo, patient phone line", "A caller says she's the patient.", "Ask her to say her full name and date of birth."],
      ["3", "Marcus, rooming patients", "Someone else's charts are sitting in the printer.", "Check the cover sheet, lock them in the pickup bin, message the team."],
      ["4", "Maya, triage", "Two nurses are discussing a patient by the waiting room door.", "Step over and suggest the nurses' station."],
      ["5", "Owen, check-in desk", "A coworker walked away with a patient record open.", "Lock it with Windows + L and tell her when she's back."],
    ]],
    ["h3", "2. Realistic Choices"],
    ["p", "I didn't want one obvious answer and two silly ones. Every option is something a reasonable person might do."],
    ["p", "Each call has a right answer, a near miss, and a wrong answer. The near miss protects the patient but stops short, like standing guard by an unlocked screen instead of locking it. The wrong answer is usually the one that feels kind or efficient, like reading a chart to figure out whose it is."],
    ["h3", "3. Consequences you can see"],
    ["p", "After every choice, the coworker responds in character. A right call gets a reply that says why it holds. A near miss gets a reply that names what was missed. A wrong call gets a coworker who simply goes along with it."],
    ["p", "A sign then appears over their desk for the rest of the day. \"Family isn't automatic access\" for a right call. \"Whole chart read to route it\" for a wrong one. By the last call, the floor is a map of every decision you made."],
    ["h3", "4. A coach, not a quiz"],
    ["p", "After a wrong call, Lena walks across the floor to talk it through. She doesn't just say \"incorrect.\" She names what was right about the instinct, then the rule: \"Returning them is right, but reading the whole chart isn't. Read only what you need to route it.\""],
    ["h3", "5. The end-of-day newsletter"],
    ["p", "The day ends with a mock internal newsletter. The headline changes with your score, from \"The floor held today\" to \"A tough shift on the floor.\""],
    ["p", "Below it, every call is listed with your answer next to the right one. That recap is where the learning sticks."],
    ["h2", "Design Choices"],
    ["p", "The game looks simple, but each piece is there for a reason."],
    ["dl", [
      ["Action mapping.", "I started from what staff need to do on the floor, not what the policy says. Five behaviors made the cut. Everything else in the 11 pages stayed in the policy."],
      ["Scenario-based learning.", "Every question is a moment from a real workday, told by a coworker in their own words. Learners practice the decision in the context where they'll actually make it."],
      ["Plausible distractors.", "Wrong answers are written as the things good people do for good reasons. If the wrong choice isn't tempting, the practice isn't real."],
      ["Immediate, intrinsic feedback.", "The learner sees the result of a choice before being told it was wrong. A coworker reacts, and a sign goes up over their desk. The consequence does the teaching."],
      ["Coaching after errors.", "Lena's walk-over turns a wrong answer into a short conversation. She respects the instinct and corrects the action."],
      ["Memorable rules.", "Each right call carries a short phrase: \"Family isn't automatic access.\" \"Two identifiers, every time.\" \"Step away, lock it.\" These are short enough to remember at the front desk."],
      ["Low-stakes practice.", "No one is graded on their first try. \"Play the day again\" is one click, and the closing screen reminds staff that reporting your own mistake carries no penalty. The game models that culture."],
    ]],
    ["h2", "Building It: A Claude Skill for Learning Games"],
    ["p", "I wrote a Claude skill that turns a set of rules into this kind of game. The office, the walking, the clock, the coworkers, and the end screen stay the same. The scenario changes. Feed it a different policy and a different workplace, and it produces a new game."],
    ["p", "The skill also checks its own work. Once the game is drafted, it compares every right answer against the source document. If an answer can't be traced back to a line in the policy, it doesn't ship."],
    ["p", "That check matters. AI can write a convincing scenario that is wrong, and in privacy training a wrong rule is worse than no training at all."],
    ["p", "The skill got me a working draft fast. I rewrote lines so they sounded like Fernwood, matched the policy's exact terms, and made sure each coworker sounded like a real person and not a quiz question."],
    ["p", "The storyboard, the Canva slide deck, and the game took about 7 hours."],
    ["h2", "Bringing It Together: A Custom HTML5 Player"],
    ["p", "At first, the slide deck and the game lived in two separate places. The deck taught the rules, and the game practiced them, but nothing connected the two. I wanted one link that did both."],
    ["p", "So I built a course player with Claude Code. It's made with HTML, CSS, and JavaScript instead of an authoring tool, and it runs in the browser with nothing to install."],
    ["dl", [
      ["A side menu.", "Learners can jump to any section. The menu closes to give the slide or the game more room."],
      ["Narrated slides.", "Each of the six slides has a voice-over, made with an AI voice. Press play once and it carries on from slide to slide."],
      ["A script for every slide.", "Learners can read along, or read instead of listening."],
      ["The game as the final activity.", "It opens inside the player and reports back how the learner did. Four of five right calls finishes the lesson. Anything less, and the learner is asked to play the day again."],
      ["The full policy at the end.", "Finishing unlocks the 11-page policy and the slide deck as downloads. By then, the learner has already practiced the rules, so the policy works as a reference instead of a starting point."],
    ]],
    ["p", "One problem came up once the game was inside the player. With the menu open, the game had less room, so it switched to its phone view and zoomed in. Now the player shrinks the game to fit on a computer, so the whole floor stays in view. Phones keep the closer view."],
    ["h2", "Built for an LMS"],
    ["p", "Training is only useful to a clinic if the clinic can see who finished it. So the game ships with a SCORM package."],
    ["p", "SCORM is the standard most learning management systems use. The package is a small launcher: three files that get uploaded to the LMS once. The launcher opens the game from wherever it's hosted and passes results back. It works with both SCORM 1.2 and SCORM 2004."],
    ["p", "Here's what the LMS gets:"],
    ["dl", [
      ["Who took it.", "The LMS passes in the learner's name, so the name box on the title screen disappears and coworkers greet them by name."],
      ["Completion.", "The attempt is marked in progress at the start and complete at the end of the day."],
      ["A score.", "Right calls out of five, as a percentage. Passing is 70%, so four of five right passes and three does not, the same bar as Lena's sign-off."],
      ["Every answer.", "Each call is recorded with the choice the learner made and whether it was right."],
    ]],
    ["p", "That last one is the part I care about most. An LMS usually tells you who passed. This tells you which call people miss. If half the staff read the chart to figure out whose it is, that's a training gap the privacy officer can act on."],
    ["p", "The launcher also means the game can be updated without touching the LMS. Fix a line in the scenario, publish it to the same address, and every learner sees the new version on their next launch."],
    ["p", "Tracking is off by default outside the LMS. No learner data goes anywhere until the clinic decides what it needs and tells staff."],
    ["p", "Right now, the SCORM package opens the game on its own. The next step is packaging the full module, slides included, and testing it in a live LMS."],
    ["h2", "Playtesting"],
    ["p", "I had a few friends review the training deck and play the game with no instructions from me, and I watched where they got stuck. I also posted it in The eLearning Designer's Academy community and received feedback from professional instructional designers."],
    ["p", "The biggest change: feedback moved to the end screen. In the first version, the full explanation came right after each choice, which interrupted the flow of the shift. Now the moment-to-moment feedback stays short and in character. The full breakdown, your call next to the right call, waits for the end of the day, when the learner is ready to reflect."],
    ["table", ["Feedback", "What I changed"], [
      ["Not sure what \"winning\" means for this game", "A goal chip on screen: 4 of 5 right calls and Lena signs you off"],
      ["Wrong answers had no visible weight", "A sign over the coworker's desk for the rest of the day"],
      ["Feedback blended into the conversation", "Each coworker's reply became its own speech bubble"],
      ["The time costs were confusing, and the clock never decided anything", "I removed time from the directions, the feedback, and the end screen. Passing depends only on right calls."],
      ["The colors aren't WCAG compliant", "I updated the skill to check for non-compliant colors and find the nearest compliant match."],
    ]],
    ["h2", "Reflection"],
    ["p", "I built the original project in about 7 hours, from storyboard through slide deck, game development, and testing. The HTML5 player came in a second round."],
    ["p", "The speed was possible because I wasn't building the game from scratch. My skill handled the engine, which left my time for the design decisions: which behaviors mattered, how each wrong answer should tempt the learner, and what each coworker should say."],
    ["p", "The more important takeaway was not how quickly I could build a game. It was learning what makes someone want to finish compliance training."],
    ["p", "Most compliance training is something people are tasked with. They click through it to check a box. A game doesn't change that on its own. What changes it is giving the learner real decisions, with consequences, in a setting that looks like their job."],
    ["p", "The biggest challenge was keeping the game true to the policy. AI can write a scenario that sounds right but isn't. Checking every right answer against the source document, and rewriting the language to match Fernwood's policy, is what made the game trustworthy."],
    ["p", "Ultimately, this project reinforced that effective learning design starts with what the learner needs to do, not with the document they're required to read."],
  ],
};
attach("patient-information-confidentiality-policy-review", "2. Realistic Choices", "right", F("Priya, front desk phones, Call 1 of 5: Elijah, got a minute? Line 2 is a man named Daniel asking for his mom Ruth's blood work results, with no signed release on file. Three answers: share them, don't confirm she's a patient and say Ruth can call or sign a release, or say you can't say and hang up.", "Call 1: three answers a reasonable person might pick.", "images/fernwood/call.jpg"));
attach("patient-information-confidentiality-policy-review", "5. The end-of-day newsletter", "right", F("End-of-day internal newsletter headlined The floor held today: 4 of 5 right calls, a Play the day again button, and each call listed with a check or cross and your call. Call 5 is marked wrong, with the right call, lock it with Windows + L, shown beneath.", "The end-of-day newsletter recaps every call.", "images/fernwood/newsletter.jpg"));
attach("patient-information-confidentiality-policy-review", "Built for an LMS", "left", F("Patient Privacy Rounds title screen: the goal to keep patient information safe on the floor, four rules about the five calls and getting at least four right, an optional name box filled in with Elijah Browne and a note that a learning system fills it in, and a Let's start button.", "The learner inputs their name, and it’s tracked through the LMS.", "images/fernwood/title.jpg"));
// Storyboard: its own section after the Summary; the "Storyboard" button jumps here.
figAfter("patient-information-confidentiality-policy-review", "Summary", ["h2", "Storyboard"]);
figAfter("patient-information-confidentiality-policy-review", "Storyboard", ["carousel", "Storyboard",
  Array.from({ length: 6 }, (_, i) => ({ src: `images/fernwood/storyboard/${i + 1}.jpg`, alt: `Storyboard page ${i + 1} of 6` })),
  { id: "storyboard", wide: true }]);

// Images beside the text on desktop; they stack under the text on phones.
attach("sending-a-professional-email", "Summary", "right", F("Page from the original classroom handout titled Anatomy of an Email: a real email with red boxes labeling the subject, sender and recipients, greeting, body, sign off, signature and attachments", "Where it started: the original four-page classroom handout.", "images/email/original-handout.jpg"));
attach("sending-a-professional-email", "Exploring the Anatomy of an Email", "right", F("Published course slide titled Anatomy of an Email: a phone showing an email with each section outlined in yellow, and a callout explaining what the subject line is for", "Hovering over a section of the email reveals what it does.", "images/email/anatomy.jpg"));
attach("sending-a-professional-email", "Keeping Slides Focused", "left", F("Articulate Storyline editing the To, CC and BCC slide: a phone showing an email, three buttons, and the text for the To field, with the triggers and slide layers panels on the right", "Each button reveals its own layer instead of putting all the text on the slide at once.", "images/email/to-cc-bcc.jpg"));
attach("sending-a-professional-email", "Teaching Technical Processes", "right", F("Course video slide showing Gmail settings where an email signature is created, with a closed caption at the bottom", "The signature walkthrough video, with closed captions.", "images/email/signature-video.jpg"));
attach("sending-a-professional-email", "Scenario-Based Assessment", "left", F("Course question slide asking which information would normally be appropriate for a professional email signature, with four multiple-choice options", null, "images/email/question.jpg"));
// Storyboard: its own section after the Summary; the "Storyboard" button jumps here.
figAfter("sending-a-professional-email", "Summary", ["h2", "Storyboard"]);
figAfter("sending-a-professional-email", "Storyboard", ["carousel", "Storyboard",
  Array.from({ length: 10 }, (_, i) => ({ src: `images/email/storyboard/${i + 1}.jpg`, alt: `Storyboard page ${i + 1} of 10` })),
  { id: "storyboard", wide: true }]);
figAfter("sending-a-professional-email", "Scenario-Based Assessment", ["figs", [
  F("Articulate Storyline editing the Anatomy of an Email slide, with a hotspot over each section of the email and the hover triggers listed on the right", "Behind the scenes: hotspots and hover triggers.", "images/email/storyline-buttons.jpg"),
  F("Articulate Storyline showing the base layer of the To, CC and BCC slide with the timeline of buttons below", "Behind the scenes: the button layers on the timeline.", "images/email/storyline-hotspots.jpg"),
]]);
// Storyboard: its own section after the Summary; the "Storyboard" button jumps here.
figAfter("turning-shoppers-into-cardholders", "Summary", ["h2", "Storyboard"]);
figAfter("turning-shoppers-into-cardholders", "Storyboard", ["carousel", "Storyboard",
  Array.from({ length: 12 }, (_, i) => ({ src: `images/shoppers/storyboard/${i + 1}.jpg`, alt: `Storyboard page ${i + 1} of 12` })),
  { id: "storyboard", wide: true }]);
attach("turning-shoppers-into-cardholders", "Why Use an AI Simulation?", "right", F("The simulation in Storyline: Belle says I'm just grabbing a few things today, and the learner types Did you find everything ok? into a chat box, with a Help button below", "The learner types what they would actually say.", "images/shoppers/sim-chat.jpg"));
attach("turning-shoppers-into-cardholders", "In-Simulation Support", "right", F("Help panel from the simulation showing the customer Belle, a frequent shopper with $400 of gardening supplies in checkout, and a five-step process: Assess, Rapport, Position, Objections, Close", "The Help panel, available without leaving the conversation.", "images/shoppers/help-panel.jpg"));
figAfter("turning-shoppers-into-cardholders", "Building the AI customer", ["figs", [
  F("Devlin.ai screen for configuring the customer character's strategy, opening line and scenario", "Defining Belle's behavior in Devlin.ai.", "images/shoppers/devlin-setup.jpg"),
  F("Storyline results slide showing Status: Pass, Score: 75, and scrolling written feedback, with Try Again and Continue buttons", "The result passed back into Storyline.", "images/shoppers/storyline-feedback.jpg"),
  F("Devlin.ai conversation detail showing a Pass result with a score of 100 out of 120 and feedback on each scoring criterion", "Reviewing a learner's session in Devlin.ai.", "images/shoppers/devlin-score.jpg"),
]]);

// Case studies show the same skills as their project card.
PROJECTS.forEach((p) => { if (p.slug && DETAILS[p.slug]) DETAILS[p.slug].skills = p.skills; });
