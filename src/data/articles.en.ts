import type { Article } from './articles';

/** English version of the lab articles. Same slugs and section ids as articles.ts. */
export const articlesEn: Article[] = [
  {
    slug: 'ux-board',
    title: 'UX Board:',
    accent: 'building my own discovery tool with AI.',
    lede: 'Personas in FigJam, a glossary in a spreadsheet, insights in loose documents. Instead of looking for yet another tool, I built my own by talking to an AI, without writing the code by hand. Here are the process, the prompts and what I learned.',
    seo: 'How I built, by talking to an AI, a local tool that brings together personas, glossary, research and journeys. With the prompts and what I learned.',
    date: 'Nov 2026',
    readMin: 7,
    tags: ['Discovery', 'AI', 'Tools', 'Figma'],
    sections: [
      {
        id: 'problema',
        title: 'The problem',
        blocks: [
          { type: 'p', text: 'Every discovery I ran ended up scattered. Personas lived on a FigJam board, the domain vocabulary in a spreadsheet, research guides and findings in documents, and market numbers in browser tabs. Nothing talked to anything else.' },
          { type: 'p', text: 'The cost showed up when it was time to decide: to answer "which study validated this pain?" I had to open four places and trust my memory.' },
          { type: 'quote', text: "I didn't need one more place to store things. I needed a place where things connected." },
        ],
      },
      {
        id: 'o-que-e',
        title: 'What UX Board is',
        blocks: [
          { type: 'p', text: 'A local tool that runs on my computer, with five types of board that reference each other:' },
          {
            type: 'list',
            items: [
              'Personas: a visual map with profiles, pains, needs and connected flows.',
              'Glossary: domain terms, synonyms and jargon, with automatic links.',
              'Research: discovery kanban, interview guides, an insights hub and an executive report.',
              'Studies & data: a repository of market data and indicators for quick lookup.',
              'Journeys: steps, touchpoints, pains, opportunities and an emotion curve.',
            ],
          },
          { type: 'figure', caption: 'Illustration of the board: connected personas, notes, research columns and global search.' },
          { type: 'p', text: 'On top of that: global search with ⌘K across every board, a "Referenced in" section that shows where each item is mentioned, export to Figma and FigJam, and a Product Discovery Brief generated from everything that was mapped.' },
        ],
      },
      {
        id: 'processo',
        title: 'How I built it',
        blocks: [
          { type: 'p', text: 'I treated the AI as an engineering partner and kept the role I know: product. I defined the problem, the rules and the limits; it implemented; I tested by using the tool for real and came back with the next slice.' },
          {
            type: 'list',
            items: [
              'Constraints from day one: native Python, SQLite and plain JavaScript, with no pip or npm.',
              'One module per type of board, so each part could evolve without breaking the others.',
              'Short cycles: one capability at a time, used day to day before moving on to the next.',
              'Living documentation: the README grew with the product and became the contract between me and the AI.',
            ],
          },
        ],
      },
      {
        id: 'prompts',
        title: 'The prompts',
        blocks: [
          { type: 'p', text: 'The prompts below follow the stages of the project, in the order the capabilities came up. The pattern that worked: context, what I want, explicit constraints and how to know it is done. I wrote them in Portuguese; these are translations.' },
          { type: 'prompt', step: '01', title: 'Foundation', draft: true, text: 'I want a local tool for product discovery. Backend in native Python 3, with no external dependencies, saving to SQLite. Front end in plain HTML, CSS and JavaScript. Start with four types of board: Personas, Glossary, Research and Studies & data, each in its own module. When you finish, tell me how to start it with a double click on a Mac.' },
          { type: 'prompt', step: '02', title: 'Never lose data', draft: true, text: 'Losing data is unacceptable. Every edit must become a local draft right away. Writes to the server must send the revision that was loaded; if the database changed in another tab, block the write and let me choose which version to keep. Back up automatically on startup, every 10 minutes and before any deletion, keeping the 40 most recent. Add a 30-day trash and undo/redo.' },
          { type: 'prompt', step: '03', title: 'Everything connected', draft: true, text: 'Add a global search with ⌘K that looks through all boards at once, ignores accents and highlights the matching text. On every persona, term, study, research item and journey step, show a "Referenced in" section with the places that mention that item and one-click navigation.' },
          { type: 'prompt', step: '04', title: 'Back to Figma', draft: true, text: 'I need to take the personas board to FigJam as editable elements, not as an image. Create a local import plugin that generates one group per persona, native notes and connectors, with no overall frame, preserving relative positions, colors and arrow direction. The plugin must not access the network.' },
          { type: 'prompt', step: '05', title: 'The brief', draft: true, text: 'Consolidate the whole project into a Product Discovery Brief in Markdown: summary, personas, journeys with feelings, research with hypotheses and validated insights, studies with metrics and the glossary. I want a preview inside the tool, with the option to copy it and save it as PDF.' },
          { type: 'prompt', step: '06', title: "Tests that don't touch the real thing", draft: true, text: 'Write tests for the backend and for browser persistence. Rule: no test may change the real database or the existing backups. Document in the README how to run each suite.' },
        ],
      },
      {
        id: 'aprendizados',
        title: 'What I learned',
        blocks: [
          { type: 'learning', title: 'Start with the data, not the screen', text: 'The hardest decisions were about modeling. Is a persona a single record or a bubble on the map? The answer (shared record, independent occurrences) defined how to reuse personas across flows. The interface was easy after that.' },
          { type: 'learning', title: 'In a personal tool, trust is the feature', text: "If I don't trust that my data is saved, I stop using it. Local drafts, revision control, explicit conflicts and automatic backups took more work than any board, and they are what turned the tool into a habit." },
          { type: 'learning', title: 'Zero dependencies ages well', text: 'No pip, no npm, no build. The tool opens with a double click today and will keep opening years from now. The constraint also made every request to the AI clearer.' },
          { type: 'learning', title: 'Exporting matters as much as creating', text: "My team lives in Figma, so the board had to go back there. Pasting an SVG wasn't enough; the FigJam importer went through three versions until the arrows attached to the whole persona group and the side connections stopped disappearing." },
          { type: 'learning', title: 'Explicit constraints beat long prompts', text: `"No dependencies", "don't touch the real database", "block instead of overwriting". The sentences that improved the result the most were limits, not descriptions.` },
          { type: 'learning', title: 'Building changes how I design products', text: 'Data migration, version conflicts, compatibility with old backups: things I used to see from a distance are now part of how I think about a feature. It made my conversations with engineering much better.' },
        ],
      },
      {
        id: 'proximos-passos',
        title: 'Next steps',
        blocks: [
          { type: 'p', text: 'UX Board is still a tool for my own use. The next experiments are syncing the other way around, from FigJam to the board, and turning the research templates into starting points other people can use.' },
        ],
      },
    ],
  },
  {
    slug: 'avaliacao-portfolio',
    title: 'Portfolio review:',
    accent: 'an AI skill that reads my work like someone who hires.',
    lede: 'Asking for portfolio feedback usually gets you "looks great". I wanted the opposite: to know where the recruiter gives up and which question the hiring manager is left with. So I wrote a skill for Claude that reviews Product Design portfolios with a rubric, evidence and a verdict, and tested it on my own site.',
    seo: 'A Claude skill that reviews product design portfolios with a rubric, evidence and a verdict. How it works, the tests and what it found on my site.',
    date: 'Nov 2026',
    readMin: 6,
    tags: ['AI', 'Career', 'Rubric', 'Claude'],
    sections: [
      {
        id: 'por-que',
        title: 'Why build it',
        blocks: [
          { type: 'p', text: `When I ask an AI to "review my portfolio", the answer tends to be polite and generic: it praises the visuals, suggests "adding metrics" and doesn't say whether I'd make it past a screening. What was missing was a yardstick, and the yardstick changes with the level of the role.` },
          { type: 'quote', text: "A good portfolio at the wrong level doesn't get hired at the level the person wants." },
        ],
      },
      {
        id: 'como-funciona',
        title: 'How the skill reviews',
        blocks: [
          { type: 'p', text: 'The skill imitates the three readings a portfolio gets in a real process, always calibrated to the target level (junior, mid, senior, staff or lead):' },
          {
            type: 'list',
            items: [
              'A 30 to 90 second screening: in 10 seconds, can you tell who this is, what level they work at and which case to open?',
              'A deep read of each case, scored from 1 to 4 on seven dimensions: problem, role, decisions, craft, results, narrative and reflection. Each score has to cite the evidence.',
              'The portfolio as a whole: curation, signs of seniority, the site as a product and consistency with the CV.',
            ],
          },
          { type: 'p', text: 'The output always has the same format: a verdict ("moves forward", "moves forward with reservations" or "not yet"), a scorecard, red flags with their location and a prioritized action plan, with rewritten excerpts in a before → after format.' },
          { type: 'prompt', step: '01', title: "Excerpt from the skill's main instruction", text: `You are a senior design reviewer: someone who has reviewed hundreds of portfolios in hiring processes and has led product teams. Your job is to say honestly how this portfolio does in a real hiring process and what would change that result.\n\nAlways separate "not shown" from "not done". You can only claim the first.\n\nDon't inflate scores. A 4 is rare and means above the target level.` },
        ],
      },
      {
        id: 'testes',
        title: 'Testing before trusting it',
        blocks: [
          { type: 'p', text: 'Before using it on my portfolio, I put together three fictional portfolios with known problems: a junior with "process theater" (a pretty double diamond, no decisions), a mid-level aiming for senior and a single case with no stated level. I ran each one with and without the skill and checked a list of objective criteria in each answer.' },
          { type: 'p', text: "With the skill, the answers met 100% of the criteria; without it, 90%. The gap looks small, but it was exactly where it matters: without the yardstick, the review stopped calibrating by level and stopped separating what wasn't shown from what wasn't done. The cost was about 35 extra seconds per review." },
        ],
      },
      {
        id: 'no-meu-portfolio',
        title: 'Using it on my own portfolio',
        blocks: [
          { type: 'p', text: "I ran the skill three times on this site, fixing things between rounds. What it found wasn't about looks. It was about accuracy:" },
          {
            type: 'list',
            items: [
              'Leadership and awards content written in the code but never shown on the home page.',
              'The CV giving one impact number and the case giving another for the same result.',
              'Result statements that credited everything to my work and contradicted the attribution note written two paragraphs later.',
              'An image captioned "dashboard" that was in fact a flowchart.',
            ],
          },
          { type: 'p', text: 'On the senior yardstick, the average of the three main cases went from 2.6 to 3.1, and the verdict went from "moves forward with reservations" to "moves forward". The part that convinced me most: in the second round the skill criticized a change it had suggested itself in the first, because the new card described a decision, not a result.' },
        ],
      },
      {
        id: 'aprendizados',
        title: 'What I learned',
        blocks: [
          { type: 'learning', title: 'Critique without evidence is opinion', text: 'Forcing every score to point to an excerpt, a screen or a section changed the quality of the feedback. "The research is weak" became "the research section only shows a board of sticky notes, with no written insight".' },
          { type: 'learning', title: 'Honesty is a sign of seniority', text: "What raised my scores the most wasn't visual: it was writing down what couldn't be credited to my work. Well-placed caveats make the remaining numbers more believable." },
          { type: 'learning', title: 'The CV is part of the portfolio', text: 'Recruiters open the CV first. A contradiction between the PDF and the site hurts trust faster than any layout problem.' },
        ],
      },
    ],
  },
];
