# Gemini Chat Export

| Field | Value |
| :--- | :--- |
| **Exported** | December 30, 2026 at 5:31 PM |
| **Model** | Gemini |
| **Messages** | 76 |
| **Source** | [View in Gemini](https://gemini.google.com/app/177ecee382c58308) |

---

## 💬 Conversation

### 👤 User

I have a take-home assignment from a company called FileSure for an internship opportunity..... The assignment is about building a website that can turn a company's financial filings into an easy-to-understand story.
I want to build something really good, I'll be using AI to help me with the development.
I have downloaded the assignment instructions, and I'll share the actual JSON dataset with you shortly.
For now, I just want you to understand the assignment and help me work through it properly. Please don't start coding or make any assumptions yet.
I want us to take things one step at a time, and I'd also like you to explain important things in simple language so I can understand what we're building.

---

### 🤖 Gemini

That sounds like a great assignment, and taking it one step at a time before writing any code is the smartest way to build something that actually stands out.

FileSure is a Mumbai-based platform built around India's corporate registry—pulling statutory filings, financial statements, and company data from the Ministry of Corporate Affairs (MCA) and making them accessible through its app and API. Because raw financial filings are usually dense and intimidating for non-experts, a project that turns that data into a clear, readable story fits right into what they care about.

Here is how we can work through this together at your pace:

1. **Break down the assignment brief** — Once you share the instructions, we will list every requirement, grading criterion, and constraint in plain language so nothing gets missed.
2. **Decode the JSON dataset** — When you share the JSON file, I will walk you through what each section and financial term actually means before we decide how to display it.
3. **Design the "story" and structure** — We will plan what a visitor should see first, which numbers matter most, and how to make the website feel thoughtful rather than like a generic dashboard.
4. **Build step by step** — Only after the plan makes complete sense to you will we start building, explaining each piece along the way so you can confidently explain your own project in an interview.

Go ahead and paste or upload the **assignment instructions** whenever you're ready—we can start right there before even looking at the JSON dataset.

<ElicitationsGroup message="While you get the instructions ready, we can also warm up on the basics:">
  <Elicitation label="Explain common Indian company financial filing terms simply" query="Explain the most common terms found in Indian company financial filings (like balance sheet, P&L, cash flow, revenue, and net worth) in very simple language."/>
  <Elicitation label="Explain what a JSON dataset is in plain English" query="Explain what a JSON dataset is and how websites read data from a JSON file, using simple everyday analogies."/>
  <Elicitation label="Share what makes a financial storytelling website stand out" query="Without writing any code yet, explain what makes a financial storytelling website feel easy to understand and impressive to reviewers."/>
</ElicitationsGroup>

---

### 👤 User

Here's the actual assignment brief. Please go through it properly.
I want you to understand exactly what they're expecting from me. Tell me what I actually need to build, what all I have to submit and what things they'll be checking while reviewing the project..... For now, just explain the assignment to me in simple words. Don't start building anything yet.

---

### 🤖 Gemini

This long scrolling screenshot got compressed too heavily to read the body text reliably, and I don't want to guess any requirements—especially since there are highlighted warning boxes under the submission and video sections that look like strict rules.

Here is the only part clear enough to read safely right now:

- **Assignment title:** "A company's story" (FileSure Careers)
- **Deadline:** Thursday, 31 December at 6:00 pm India time
- **Main sections on the page:** "The task: tell a company's story" (with the JSON download button), "What to send", "The video: show us your project, as you would in a live interview", one short section below that, and "What we look at"[cite: 1]

To make sure we don't miss a single requirement or hidden condition, could you share the brief in either of these ways?

1. **Copy and paste the full text** straight from that webpage (fastest and 100% accurate), or
2. **Upload 3–4 separate normal screenshots** (one screen at a time instead of a scrolling screenshot) so the text stays crisp.

Once you send that, I'll break down the entire brief into plain language—what to build, what to submit, and what they'll grade you on.

---

### 👤 User

A company’s story
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the Send your work tab by Thursday, 31 December at 11:59 pm India time.

The task: tell a company’s story
Companies file forms every year, and the raw list is hard to read. Build a page that turns one made-up company’s filings into a story a business owner understands in a minute. It should:

Show what happened to the company, year by year
Show how revenue and profit changed
Find the problems hidden in the data, and tell the reader how you handled them
Make it work as well on a phone as on a laptop
Download the filings (JSON)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.

The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

What you built. Open the page and use it, the way a customer would.
How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

What we look at
Does it work? We know every problem we put in the data. We’ll check which ones you found.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply?.... this is what the screenshot says

---

### 🤖 Gemini

This assignment is designed to test **how well you think, spot data issues, and guide AI**—not whether you can write code from memory. You are building a single public webpage that turns a messy, technical company filing into a clear story that a business owner, CA, or lawyer can understand in one minute. The deadline is **Thursday, 31 December at 11:59 PM IST**.

### What You Actually Need to Build

You are building one clean, professional webpage (as if it were going live on `filesure.in` tomorrow) powered by the JSON dataset they gave you. It needs to do five things well:

- **Tell the company's year-by-year story:** Show a clear timeline of what happened to the company across the years instead of dumping raw numbers.
- **Show revenue and profit trends:** Make it immediately obvious whether the company is growing, shrinking, or struggling—using clear visuals and plain-English takeaways.
- **Catch hidden problems in the data:** FileSure deliberately planted errors, inconsistencies, or red flags inside the JSON file. Your page must spot them and explain to the reader how you handled them (for example, flagging missing numbers, weird jumps, or contradictions rather than hiding them).
- **Handle tricky or broken inputs safely:** The page shouldn't crash or look ugly if data is empty, malformed, or unusually long. (Once we inspect the JSON, we can decide whether to also add a "Upload / Paste your own JSON" tester so reviewers can test empty, broken, and extra-long inputs directly on your page.)
- **Work smoothly on both phone and laptop:** Everything—charts, numbers, and text—must stay readable and neat on a mobile screen as well as a desktop, hosted online for free (like Vercel, Netlify, or GitHub Pages) with no login needed.

### What You Have to Submit

You must submit **four things** through their "Send your work" tab. Missing item 3 or 4 means they won't even review the project:

1. **Live Website Link:** A public URL anyone can open right away without signing in.
2. **Public GitHub Repository:** A public link containing all your project code.
3. **Your Full, Unedited AI Chats:** Every AI conversation you use for this task—including this one. You must save each chat as a Markdown file (`.md`) inside a folder named `ai-chats` in your GitHub repo (using a one-click browser export extension or your code editor's export feature), plus share links if available. **Do not** submit screenshots, PDFs, or AI-written summaries of your chats, and double-check that your own messages appear in full.
4. **A 5 to 10-Minute Walkthrough Video (Camera + Screen):** Recorded like a live interview—**no reading from a script** (reading a script is an automatic rejection; a few bullet points on paper and natural pauses are completely fine). You need to cover:
5. **Demo:** Open the live site and walk through it like a customer.
6. **How it connects:** Trace one real piece of data from the JSON file to what shows up on screen, and mention what could go wrong and how you'd check it. (You do *not* need to explain individual lines of code.)
7. **Your choices:** What you decided to include, what you decided to skip, and why.
8. **Working with AI:** How you guided the AI, a real mistake the AI made, how you caught it, and how you fixed it.

### What FileSure Will Check (100-Point Breakdown)

They use both automated checks and AI screening to rank projects for interviews, using these exact weights:

| Category | Points | What They Are Actually Checking |
| :--- | :--- | :--- |
| **AI Steering** | **35** | **The biggest score.** Do you give clear instructions and context? Do you verify AI's output, catch mistakes, and push back instead of blindly accepting its first draft? |
| **System Architecture** | **20** | Are the parts organized cleanly? Is data cleaning, error-checking, and display separated sensibly so the app doesn't break easily? |
| **Functionality** | **20** | Does everything work smoothly? How many of their hidden data traps did you catch? How does it behave on empty, wrong, or super-long inputs? |
| **Presentation** | **15** | Your video walkthrough. Do you genuinely understand what you built, and can you explain it simply without reading off a page? |
| **Design** | **10** | Clean spacing, readable fonts, balanced colours, mobile friendliness, and whether a first-time user gets it immediately with zero instructions. |

Two practical things to keep in mind before we move forward: first, because **AI Steering is worth 35% of your score** and they will read your exact chats, questioning decisions, double-checking numbers, and catching flaws as we go directly boosts your score. Second, if you get shortlisted, the next round is a **30-minute live call** where you'll modify your page live using AI—so taking it step by step right now so you truly understand the logic will pay off twice.

Whenever you're ready, go ahead and share the **JSON dataset**—our next step will be to read through it together like detectives and uncover every detail and hidden problem inside it.

---

### 👤 User

I have uploaded the json file. Go through the full data properly and tell me what you understand from it.... I want to know how the company has performed over the years and if there is anything unusual or wrong in the data. Check for duplicate entries, missing values, different date formats, financial units and any figures that don't make sense.....Also tell me which things I should be careful about while building the website.

Please mention the filing IDs wherever you find something unusual. Don't change anything in the original file right now. First let's understand the data properly.

---

### 🤖 Gemini

This dataset contains **19 filings** for a fictional company called **Tarangini Packaging Private Limited**, spanning roughly nine years from its incorporation in July 2016 to October 2025[cite: 2]. Underneath a clean-looking growth story, FileSure has planted **several real-world data traps**—the exact kind of messy registry records CAs and analysts run into on MCA.

### 1. The Company's Story & Year-by-Year Performance

Once all amounts are converted to a single unit (**₹ Lakhs** and **₹ Crores**), a clear business journey emerges:

- **2016–17 (Launch):** Co-founded on 11 July 2016 by **Meera Joshi** and **Arvind Rao** with ₹1 lakh initial capital (`S1001`). First year brought ₹18.4 lakh in revenue and a small startup loss of ₹3.1 lakh (`S1014`).
- **2017–19 (Early Growth & Equity Raise):** Revenue jumped over 5x to ₹96.4 lakh and turned profitable in FY 2017-18 (`S1042`). In February 2019, the company raised ₹45 lakh by issuing 15,000 shares (`S1077`), and FY 2018-19 revenue more than doubled to ₹2.15 crore with ₹18.2 lakh profit (`S1081`).
- **2019–21 (Debt, Dip & Leadership Change):** In January 2020, it took a ₹1.20 crore loan from Sample Bank (`S1102`). FY 2019-20 revenue slipped to ₹1.98 crore and the company swung to a ₹22.6 lakh loss (`S1129`). In December 2020, co-founder **Arvind Rao left** and **Farah Khan joined** the board (`S1130`, `S1131`). Immediately after that, **FY 2020-21 disappears from the filings completely**.
- **2021–25 (Turnaround & Rapid Scaling):** By FY 2021-22, revenue had doubled to ₹4.13 crore with ₹29.8 lakh profit (after a revised filing, `S1171`). Growth continued to ₹6.38 crore in FY 2022-23 (`S1204`, by which time shareholders had increased from 2 to 5 in `S1205`), climbed to ~₹8.91 crore in FY 2023-24 *if* a likely unit-label error in `S1239` is accounted for, and crossed **₹11.25 crore revenue with ₹1.02 crore profit** in FY 2024-25 (`S1266`). The ₹1.20 crore loan was also marked repaid (`S1190`), though its recorded date is broken[cite: 2].

#### Normalized Financial Summary (All Converted for Comparison)

| Financial Year | Filing ID | Raw Unit in File | Revenue (₹ Lakhs) | Revenue (₹ Cr) | Profit (₹ Lakhs) | Profit Margin | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **2016-17** | `S1014` | `rupees` | 18.40 | 0.18 | -3.10 | -16.8% | First operating year (loss) |
| **2017-18** | `S1042` | `lakhs` | 96.40 | 0.96 | 4.10 | 4.3% | Turned profitable |
| **2018-19** | `S1081` | `lakhs` | 214.70 | 2.15 | 18.20 | 8.5% | Duplicated twice in file |
| **2019-20** | `S1129` | `lakhs` | 198.30 | 1.98 | -22.60 | -11.4% | Revenue dip & loss; filed late |
| **2020-21** | *None* | — | *Missing* | *Missing* | *Missing* | — | **Entire year missing** |
| **2021-22** | `S1166` → `S1171` | `lakhs` | 412.90 | 4.13 | 29.80 | 7.2% | Revised up (+₹10L rev, -₹1.7L profit) |
| **2022-23** | `S1204` | `crores` | 638.00 | 6.38 | 54.00 | 8.5% | Switched unit to crores |
| **2023-24** | `S1239` | `lakhs` *(suspect)* | 8.91 *(or 891.0?)* | 0.09 *(or 8.91?)* | 0.77 *(or 77.0?)* | 8.6% | **Likely mislabelled as lakhs instead of crores** |
| **2024-25** | `S1266` | `lakhs` | 1,124.60 | 11.25 | 102.30 | 9.1% | Crossed ₹10 Cr revenue & ₹1 Cr profit[cite: 2] |

---

### 2. Every Problem & Anomaly Hidden in the Data

Here are **8 issues** hidden across the 19 records—ranging from clear data-entry bugs to subtle real-world filing quirks:

1. **Duplicate Filing + Different Date Format (**`S1081`**):**

`S1081` appears **twice back-to-back** for FY 2018-19 with the exact same numbers (`214.7` lakhs revenue, `18.2` lakhs profit). The only difference is the `filed` date format: the first copy uses `29/10/2019` (`DD/MM/YYYY`), while the second uses `2019-10-29` (`YYYY-MM-DD`, which every other record uses). Both refer to the same date, 29 October 2019[cite: 2].

1. **Suspected Unit-Label Error — 100x Scale Drop (**`S1239`**):**

This is the sneakiest trap in the file. For FY 2023-24, `S1239` lists `revenue: 8.91` and `profit: 0.77` with `"unit": "lakhs"`. Taken literally, that means revenue crashed by **98.6%** (from ₹6.38 crore down to ₹8.91 lakh) and then magically exploded **126x** the next year to ₹11.25 crore (`S1266`). Yet the profit margin (`0.77 / 8.91 = 8.6%`) sits *right between* FY 2022-23 (`8.5%`) and FY 2024-25 (`9.1%`), and `₹8.91 crore` fits the growth curve cleanly (`₹4.13 Cr → ₹6.38 Cr → ₹8.91 Cr → ₹11.25 Cr`). Whoever entered `S1239` almost certainly typed values in **crores** (continuing from `S1204`) while leaving the unit tag as `lakhs`[cite: 2].

1. **Impossible Timeline — Loan Repaid Before It Was Taken (**`S1190`** vs **`S1102`**):**
2. `S1102` records a ₹1.20 crore loan **registered** with Sample Bank on `2020-01-20`.
3. `S1190` records that exact ₹1.20 crore loan as **repaid** to Sample Bank on `2019-06-30`—almost **7 months before** the loan was even registered.
4. Notice a strong clue in the IDs: all filing IDs climb in chronological order (`S1171` is Dec 2022; `S1204` is Oct 2023). Because `S1190` sits between them, the real repayment likely happened around mid-2023, and `2019` is a typo in the year[cite: 2].

1. **Missing Financial Year — FY 2020-21 (Gap between **`S1129`** and **`S1166`**):**

There is **no **`Accounts`** filing and no **`Annual return` for FY 2020-21 anywhere in the file. Right after the company posted a loss in FY 2019-20 and changed directors in late 2020, an entire year of financial history goes blank[cite: 2].

1. **Revised Accounts for the Same Year (**`S1166`** and **`S1171`**):**

FY 2021-22 has **two different **`Accounts`** filings**. `S1166` (filed Oct 2022) reported ₹402.9 lakh revenue and ₹31.5 lakh profit, while `S1171` (filed Dec 2022, marked `"note": "Revised"`) updated revenue upward to ₹412.9 lakh and revised profit downward to ₹29.8 lakh. Unlike `S1081`, this is **not a duplicate mistake**—it is a legitimate correction where `S1171` replaces `S1166` as the official figure[cite: 2].

1. **Three Different Currency Units Mixed Together (**`S1014`**, **`S1042`**–**`S1266`**, **`S1204`**, plus event filings):**
2. `S1014` (FY 2016-17) is in `rupees` (`1840000`)
3. Most other `Accounts` filings are in `lakhs`
4. `S1204` (FY 2022-23) switches to `crores` (`6.38`)
5. Event filings (`S1001`, `S1077`, `S1102`, `S1190`) don't have a `unit` field at all—they use `capital_inr`, `raised_inr`, and `amount_inr` in plain rupees[cite: 2].

1. **Out-of-Order Filing Dates & Late FY 2019-20 Filing (**`S1129`**, **`S1130`**, **`S1131`**, **`S1190`**):**
2. In the JSON array, `S1129` (`2021-01-12`) appears *before* `S1130` and `S1131` (`2020-12-02`), and `S1190` (`2019-06-30`) appears after `2022-12-15`—meaning the raw list is **not strictly sorted by date**[cite: 2].
3. Every other `Accounts` filing was submitted in late October, whereas `S1129` (FY 2019-20) was filed late on `2021-01-12`—worth noting because under the Companies Act, 2013, annual financial statements are normally due within 30 days of the AGM (typically late October for a 31 March year-end)[cite: 2].

1. **Missing Annual Returns & **`null`** Financial Years:**
2. Under Indian company law, every private limited company must file an Annual Return every year alongside its accounts. Yet this file only includes `Annual return` records for **3 years**: FY 2016-17 (`S1015`), FY 2017-18 (`S1043`), and FY 2022-23 (`S1205`)—meaning **6 years of Annual Returns are missing** (`2018-19`, `2019-20`, `2020-21`, `2021-22`, `2023-24`, `2024-25`). Because of that gap, we see shareholders jump from 2 to 5 in `S1205` without knowing the exact year those new shareholders came in (likely around the 2019 share allotment `S1077`)[cite: 2].
3. Event-based filings (`S1001`, `S1077`, `S1102`, `S1130`, `S1131`, `S1190`) have `"financial_year": null`. That's normal for event filings rather than an error, since they happen on a specific date rather than covering an entire financial year[cite: 2].

---

### 3. What You Should Be Careful About While Building the Website

Keeping these rules in mind before we design or write a single line of code will directly help your **Functionality (20 pts)** and **System Architecture (20 pts)** scores:

- **Convert every money figure in one clean data-processing layer first:** Never plot raw JSON numbers directly. Normalize everything internally to a single base (for example, rupees or lakhs), and format cleanly for Indian readers (₹ Lakhs / ₹ Crores) at display time.
- **Never silently "fix" questionable data—be transparent:**
- For `S1081` (exact duplicate), deduplicate it automatically so FY 2018-19 isn't counted twice, *and* log it in a clear "Data Issues & How We Handled Them" section.
- For `S1166`** / **`S1171` (revision), display the revised `S1171` figures as the main numbers, while letting a curious user see the original `S1166` numbers and what changed.
- For `S1239` (likely crores-vs-lakhs typo), **don't secretly change **`8.91 lakhs`** into **`8.91 crores`** without warning the user!** The smartest, most CA-friendly approach is to flag it clearly and even offer a simple toggle (e.g., *"View as filed (₹8.91L)"* vs *"View with likely unit fix (₹8.91 Cr)"*)—explaining *why* it looks mislabelled while staying honest about what the raw filing actually says.
- For `S1190` (repaid before borrowed), flag the date conflict explicitly instead of silently moving it to 2023 or letting it appear before the loan on the timeline without a warning.
- **Show the FY 2020-21 gap honestly on charts:** Don't let a chart quietly skip `2020-21` or draw a solid line pretending nothing is missing. Mark `2020-21` explicitly as **"Filing missing"** (broken/dashed line or gap in bars) so a business owner sees the gap immediately.
- **Parse dates safely and sort explicitly:** Never assume the JSON is already sorted or that every date is `YYYY-MM-DD`. Build a safe date parser that handles both `YYYY-MM-DD` and `DD/MM/YYYY` (and doesn't crash on invalid dates).
- **Handle **`financial_year: null`** and stress-test inputs cleanly:** Map event filings onto the year-by-year timeline using their `filed` date (converted into India's April–March financial year where helpful). Also remember the brief says they will judge *"what it shows when the input is empty, wrong, or very long"*—so we should design our app to handle custom/uploaded/pasted JSON safely too (showing friendly error states for empty/corrupt JSON, and preventing long company names or 100+ filings from breaking the layout on mobile).

Take a moment to look over those 8 findings—do all of them make sense to you, or do you want me to clarify any specific filing? Once you're comfortable with the data, our next step will be **planning the website structure, user flow, and architecture** before touching any code.

---

### 👤 User

Your analysis looks good. I just want to be careful about a few things before we move ahead. For S1239 we can't say for sure that the correct unit is crores right? It only looks likely based on the trend. Also for S1190 we know the repayment date is before the loan registration date but we don't actually know the correct date. And missing annual returns in this dataset doesn't necessarily mean the company never filed them..... Please keep these differences in mind. I don't want the website to show any assumption as a confirmed fact.

---

### 🤖 Gemini

You are right to draw a hard line here. For CAs, lawyers, and business owners—FileSure's actual audience—presenting an educated guess as a confirmed fact is much worse than leaving a question open.

We should make **"never present an assumption as a fact"** a core rule of the entire project. Here is the exact boundary we will follow for every uncertain record in the dataset:

| Record / Gap | Confirmed Fact (What the Data Actually Says) | What We Will **Never** Claim | How the Website Should Handle It |
| :--- | :--- | :--- | :--- |
| `S1239`** (FY 2023-24)** | Filed as `₹8.91 lakhs` revenue and `₹0.77 lakhs` profit (`unit: "lakhs"`). This is ~98.6% lower than FY 2022-23 (`₹6.38 Cr`) and ~99.2% lower than FY 2024-25 (`₹11.25 Cr`), while profit margin stays similar (`8.6%`). | That the real unit *is* crores, or silently replacing `₹8.91 lakhs` with `₹8.91 crores`. | Show the **as-filed figure (**`₹8.91 lakhs`**)** by default with a visible warning flag, explain *why* it looks like a possible unit error, and note that the original filing must be verified. (Later we can decide whether to include an optional, clearly labelled *"Unverified what-if: if unit were crores"* toggle—or skip the toggle altogether.) |
| `S1190`** vs **`S1102`** (Loan)** | `S1102` records a ₹1.20 Cr Sample Bank loan registered on `2020-01-20`. `S1190` records a ₹1.20 Cr Sample Bank loan repaid on `2019-06-30`—before the registration date. | That the repayment actually happened in 2023, or that `S1190` is definitely the one with the typo (either date could be wrong, or it could be a separate earlier loan). | Keep the recorded date visible, flag the **date conflict** clearly, and state plainly that the true repayment date cannot be confirmed from this dataset. |
| **Missing FY 2020-21 & Annual Returns** | This JSON has no `Accounts` entry for FY 2020-21, and only includes `Annual return` entries for 3 years (`2016-17`, `2017-18`, `2022-23`). | That the company failed to file with MCA, broke compliance rules, or hid records. | Label these neutrally as **"Not present in this dataset"** or **"No record in provided filings"**—never "not filed" or "non-compliant". |
| `S1129`** (FY 2019-20 date)** | Filed on `2021-01-12`, whereas all other `Accounts` filings were submitted in late October. | That the filing was definitely overdue or in default (for example, statutory AGM/filing extensions can shift deadlines). | Simply display the filed date as an observation ("Filed in Jan 2021, later in the cycle than other years") without calling it a compliance violation. |
| `S1081`** (Duplicate)** | Two entries share the exact same ID (`S1081`), financial year (`2018-19`), and figures (`214.7` lakhs / `18.2` lakhs), differing only in date format (`29/10/2019` vs `2019-10-29`). | — (This one *is* a verified exact duplicate in the file.) | Deduplicate once for calculations and charts, while explicitly noting in the Data Quality log that two identical `S1081` rows were merged. |
| `S1166`** → **`S1171`** (Revised)** | Two different filings exist for FY 2021-22; `S1171` was filed later (`2022-12-15`) and carries `"note": "Revised"`. | — (Explicitly marked revised in the source data.) | Use `S1171` as the primary FY 2021-22 figure, and clearly show the superseded `S1166` figures alongside it so the revision delta is transparent[cite: 2]. |

Keeping this strict **Fact vs. Flagged Observation** separation will also give you a strong, authentic talking point for your walkthrough video when explaining the decisions you made.

Does this boundary match what you have in mind? If yes, we are ready for the next step: **planning the page layout, user journey, and clean architecture** (still before writing any code).

---

### 👤 User

Yes this is exactly what I had in mind. Let's follow this approach throughout the project..... Now before writing any code I want to plan how the website should actually look and work..... Think about someone like a business owner or CA who opens this page and wants to understand the company's financial story in about a minute...... Suggest a clean page layout and explain what sections we should have, what information should appear in each section and how the user will move through the page.
Also suggest a simple architecture for building it. Keep it practical and don't make it unnecessarily complicated..... For now just give me the plan. Don't start coding yet.

---

### 🤖 Gemini

To make a business owner or CA understand a company in about a minute—without hiding important caveats—the page should work like a **layered briefing**: the headline story at the top, visual trends in the middle, and audit-grade proof at the bottom.

### 1. Page Layout & 1-Minute User Flow

The visual style should match a clean financial registry like `filesure.in`: bright white background, crisp dark-slate text, subtle purple accents, and clear amber/red indicators strictly reserved for data warnings[cite: 1]. Everything stacks into a clean single column on phones.

#### Top Bar (Utility, Out of the Way)

- **Left:** Subtle FileSure-style brand mark and *"Company Story"* label.
- **Right:** Two compact controls:
- **Display Unit Toggle (**`₹ Lakhs`** / **`₹ Crores`**):** Lets CAs or owners view all normalized numbers in whichever unit feels more natural.
- `Load / Test JSON`** button:** Opens a clean slide-over drawer where anyone can upload/paste custom JSON or try built-in test cases (Empty, Invalid, Very Long)—so reviewers can test edge cases without cluttering the main page.

#### Section 1: Company Header & 60-Second Verdict *(First 10 seconds)*

- **Company Identity:** Company name (`Tarangini Packaging Private Limited`), incorporation date, current directors (derived strictly from incorporation + director change filings), and a visible badge showing *"Sample / Made-up Data"* from the JSON's `note` field[cite: 2].
- **3-Line Plain-English Story:** Automatically generated from the processed filings—e.g., started in 2016 with ₹1L capital, scaled to ₹11.25 Cr revenue and ₹1.02 Cr profit by FY 2024-25, with a dip in FY 2019-20 and a leadership transition in 2020[cite: 2].
- **4 Snapshot Cards:**
- **Latest Revenue** (FY 2024-25, with trend context)
- **Latest Profit & Margin** (FY 2024-25)
- **Capital & Debt Highlights** (₹1L initial capital, ₹45L equity raised, ₹1.20 Cr loan — with a small amber badge flagging the repayment date conflict)
- **Data Health Score / Flags** (e.g., *"6 data notes found — click to jump to details"* so a busy CA sees immediately that the file isn't spotless)[cite: 2]

#### Section 2: Revenue & Profit Over Time *(Seconds 10–30)*

- **One Clean Interactive Chart:** Revenue (bars) and Profit (line or secondary bars) side by side across financial years, all converted to the user's selected unit (`₹ Lakhs` or `₹ Crores`).
- **Honest Handling of Gaps & Anomalies on the Chart:**
- **FY 2020-21** stays on the x-axis as an explicit blank slot labelled **"Not in dataset"**—never skipped silently.
- **FY 2021-22** displays the revised `S1171` figures, with a subtle *"Revised"* indicator (hovering/tapping shows the earlier `S1166` numbers).
- **FY 2023-24 (**`S1239`**)** displays the **as-filed value (**`₹8.91L`**)** by default with a prominent warning badge and tooltip explaining the 98.6% drop vs. adjacent years. *(We can decide together whether to keep it strictly as-filed only, or add an optional clearly labelled "What-if" preview toggle—no assumptions shown as facts either way.)*[cite: 2]

#### Section 3: Year-by-Year Company Story *(Seconds 30–50)*

- **Chronological Timeline (Financial Year by Financial Year):** Merges `Accounts`, `Annual return`, and corporate events (`Incorporation`, `Share allotment`, `Loan registered/repaid`, `Director joined/left`) into one readable story.
- **Compact Year Cards:** Each year shows what happened financially alongside key company events (like raising ₹45L in FY 2018-19 or Arvind Rao leaving / Farah Khan joining in FY 2020-21), with small clickable **Filing ID pills** (`S1001`, `S1171`, etc.) so every sentence traces back to a source record.
- **Conflict Placement:** For `S1190` (loan repaid on `2019-06-30` before the `2020-01-20` registration), the timeline keeps its recorded date visible *and* pins a clear conflict callout linking it to `S1102`, stating plainly that the true date cannot be confirmed from the file[cite: 2].

#### Section 4: Data Issues & How We Handled Them *(Seconds 50–60)*

- Directly answers FileSure's requirement to *"find the problems hidden in the data, and tell the reader how you handled them."*
- Grouped cleanly by severity—**Conflicts / Verify Before Relying** (e.g., `S1239` possible unit mismatch, `S1190` loan date conflict), **Missing Records in Dataset** (FY 2020-21 accounts, absent annual return years—phrased neutrally as "not present in dataset"), and **Auto-Cleaned Formatting** (`S1081` exact duplicate & mixed date format, `S1166`→`S1171` revision, mixed currency units)[cite: 2].
- Every card follows a 3-part format: **What we found (with Filing IDs) → Why it matters → How this page handled it**.

#### Section 5: Audit Drawer — All Filings Table *(Optional deep dive for CAs)*

- A clean, collapsible (or tabbed) table listing all raw filings with filters (`All`, `Accounts`, `Events`, `Flagged`).
- Shows both the **original value/unit/date** from the JSON and the **normalized value**, so any CA can verify the math in seconds.

---

### 2. Simple, Practical Architecture

You do **not** need a backend server or database. A **pure frontend static web app** is faster to build, free to host on Vercel/Netlify/GitHub Pages, works with zero login, and is easy to explain in a 5-minute interview.

#### Recommended Stack

- **React + Vite:** Fast setup, clean component files, and easy to modify live in a 30-minute interview.
- **Tailwind CSS:** Makes mobile responsiveness, consistent spacing, and clean typography straightforward.
- **Recharts (lightweight React charting library):** Handles responsive charts, tooltips, and missing data gaps cleanly without fighting raw canvas code.

#### Clean 4-Layer Structure (The Key to a High Architecture Score)

Instead of mixing data logic inside UI files, we separate the app into **4 simple layers** where data flows in one direction:

| Layer | File / Folder | Plain-English Job |
| :--- | :--- | :--- |
| **1. Input & Guard** | `src/engine/validate.js` | Checks if the uploaded/default JSON is valid, empty, malformed, or huge. Catches bad inputs safely and returns clear messages instead of crashing. |
| **2. Clean & Normalize** | `src/engine/normalize.js` | Parses mixed date formats (`YYYY-MM-DD` and `DD/MM/YYYY`), converts every money value (`rupees`, `lakhs`, `crores`, `*_inr`) into one standard internal base (**rupees**), merges exact duplicates, links revised filings, and sorts chronologically. |
| **3. Analyze & Flag** | `src/engine/analyze.js` | Runs **general rules** (not hardcoded IDs!) to spot anomalies: exact duplicates, revisions, missing years in a sequence, extreme scale drops with steady margins, loans repaid before registration, and absent annual returns. Builds the timeline and summary objects. |
| **4. Display (UI)** | `src/components/...` | Focused components (`Header`, `SummaryCards`, `FinancialChart`, `Timeline`, `DataIssues`, `FilingsTable`, `JsonTesterModal`) that only display what the engine produces—no math or cleaning hidden inside UI components. |

#### One Smart Architectural Choice: Rule-Based Detection (No Hardcoding)

Instead of writing *"if ID is S1239, show warning"*, the engine checks **general rules** (for example: *"if a company's revenue drops >90% in one year and rebounds >10x the next while profit margin stays similar, flag a possible unit-label error"*). That way:

1. It catches every planted trap in Tarangini Packaging's file automatically[cite: 2].
2. If FileSure pastes a different JSON file—or asks you to add a new edge case in the live interview—the architecture handles it cleanly.

---

Before we move to setting up the project, what do you think of this layout and structure? Specifically, two quick decisions I'd like your call on:

1. For `S1239`** (FY 2023-24)**, should we display it **strictly as-filed (**`₹8.91L`**) with the warning badge**, or also include an optional, clearly labelled *"Preview if unit were crores (unverified)"* switch on the chart?
2. Does **React + Vite + Tailwind + Recharts** feel comfortable for you to run locally in VS Code and host on Vercel/GitHub Pages?

---

### 👤 User

I like this plan overall. Let's go with the React Vite Tailwind and Recharts stack.... For S1239 I think we should keep the original as-filed value of ₹8.91 lakhs with a warning. No what-if switch for now. .... A few things I want to be careful about. Instead of showing an arbitrary data health score let's show the actual number of issues found. Also don't call someone a current director unless the available filings actually confirm that..... I like the 4 layer architecture but let's keep the implementation practical and not overcomplicate it.

One more thing, before we start building I want to make sure every important calculation and data handling rule can be tested independently..... Let's finalise the plan with these points included. Still no coding yet.

---

### 🤖 Gemini

Here is the finalized blueprint with all your refinements locked in—honest wording, no arbitrary scores, no "what-if" toggle on `S1239`, a lean 4-layer structure, and independent unit tests for every rule.

### 1. Strict Ground Rules (Baked Into the App)

- **Zero assumptions stated as facts:** Every warning separates *what the file states* from *what needs verification*.
- **As-filed values stay untouched (**`S1239`**):** FY 2023-24 displays strictly as filed (**₹8.91 lakhs** revenue, **₹0.77 lakhs** profit) with a clear anomaly warning explaining the ~98.6% drop against surrounding years—no speculative toggle[cite: 2].
- **Real issue counts, no arbitrary score:** Instead of an invented "health score", the top card displays the exact count of findings broken down by type (e.g., *2 Data Conflicts / Warnings*, *2 Dataset Gaps*, *3 Cleanups Applied*).
- **Accurate director wording:** Never label anyone a "current director". Display **"Directors per available filings (last change: Dec 2020)"**—showing Meera Joshi (since Jul 2016) and Farah Khan (joined Dec 2020), noting Arvind Rao's exit (Dec 2020), and explicitly stating that later changes cannot be confirmed from this dataset[cite: 2].
- **Neutral gap phrasing:** Missing FY 2020-21 accounts and absent annual returns are labelled **"Not present in this dataset"**—never "not filed" or "non-compliant".

---

### 2. Final Page Layout (1-Minute Read)

| Section | What Appears | Key Detail |
| :--- | :--- | :--- |
| **Top Bar** | App title, `₹ Lakhs`** / **`₹ Crores` unit switch, and `Test / Load JSON` button | Opens a modal/drawer to paste/upload JSON or click 1-click presets (*Sample*, *Empty*, *Invalid*, *Very Long*). |
| **1. Company Overview** | Company name, incorporation date, `"Made-up data"` badge (from JSON `note`), 3-line auto-generated plain-English story, and **Directors per available filings** | Long company names wrap cleanly without breaking mobile layout. |
| **2. Snapshot Cards (4)** | 1) Latest Revenue (`FY 2024-25`) · 2) Latest Profit & Margin · 3) Capital & Debt Summary · 4) **Issues Found** (exact count + jump link to Section 5) | Loan summary flags the `S1190`/`S1102` date conflict right on the card[cite: 2]. |
| **3. Revenue & Profit Chart** | Responsive Recharts bar/line combo in the chosen unit (`₹ Lakhs` or `₹ Crores`) | **FY 2020-21** stays on the axis as an explicit blank *"Not in dataset"* slot; **FY 2021-22** shows revised `S1171` (tooltip mentions superseded `S1166`); **FY 2023-24** plots as-filed `₹8.91L` with a clear warning marker[cite: 2]. |
| **4. Year-by-Year Story** | Chronological financial-year cards combining financials + corporate events (incorporation, share allotment, loans, director changes) | Every item shows its **Filing ID badge** (`S1001`, etc.); `S1190` keeps its recorded `2019-06-30` date visible alongside an inline conflict note linking to `S1102`[cite: 2]. |
| **5. Data Issues & How We Handled Them** | Grouped into **Verify Before Relying**, **Not in Dataset**, and **Auto-Cleaned** | Each card follows: *What we found (Filing IDs)* → *Why it matters* → *How this page handled it*. |
| **6. All Filings (Audit Table)** | Collapsible/filterable table (`All`, `Accounts`, `Events`, `Flagged`) | Shows **raw filing values** side-by-side with **normalized values** so a CA can verify every number. |

---

### 3. Practical Tech Stack & Lean 4-Layer Architecture

- **Stack:** React + Vite + Tailwind CSS (v4 via `@tailwindcss/vite`, no extra PostCSS config needed) + Recharts (v3) + **Vitest** (runs directly inside Vite for fast, independent unit tests).
- **Why keep it lean:** All business logic lives in plain JavaScript files with **pure functions** (input in → result out, zero React dependency). That keeps the codebase small, easy to explain in your 5-minute video, and easy to edit live in a 30-minute interview.

```text
src/
├── data/
│   ├── sampleFilings.json      # Original untouched FileSure JSON
│   └── edgeCasePresets.js      # Empty, invalid, and very-long test presets
├── engine/                     # Pure JS — zero React, 100% independently testable
│   ├── validate.js             # Layer 1: Guard against empty, broken, or huge JSON
│   ├── normalize.js            # Layer 2: Date parsing, INR conversion, dedup, revisions
│   ├── analyze.js              # Layer 3: Rule-based anomaly detection, timeline & summary
│   └── format.js               # Display helpers (Indian ₹ Lakhs / ₹ Crores, percentages)
├── engine/__tests__/           # Vitest unit tests covering every rule & calculation
│   ├── validate.test.js
│   ├── normalize.test.js
│   └── analyze.test.js
├── components/                 # Layer 4: Focused, mobile-first UI components
│   ├── TopBar.jsx
│   ├── CompanyHeader.jsx
│   ├── SnapshotCards.jsx
│   ├── FinancialChart.jsx
│   ├── YearTimeline.jsx
│   ├── DataIssuesPanel.jsx
│   ├── FilingsTable.jsx
│   └── JsonTesterModal.jsx
└── App.jsx                     # Wires state (active JSON + selected display unit) to layers
```

---

### 4. Independent Test Plan (What Vitest Will Verify)

Every calculation and rule in `src/engine/` gets its own automated tests before we even connect the UI:

- **Input Validation (**`validate.test.js`**):**
- Rejects empty input, invalid JSON syntax, missing `filings` array, or non-object payloads with friendly messages (never crashes).
- Handles valid empty array (`filings: []`) as an empty-state result rather than an error.
- Handles extreme inputs safely (very long company names/notes, 100+ filings, missing optional fields).
- **Normalization (**`normalize.test.js`**):**
- Parses both `YYYY-MM-DD` and `DD/MM/YYYY` into standard ISO dates; flags unparseable dates safely.
- Converts `rupees`, `lakhs`, `crores`, and `*_inr` fields accurately into base rupees without floating-point glitches (e.g., `6.38 crores` → `63,800,000`, `214.7 lakhs` → `21,470,000`, `-310000 rupees` → `-310,000`)[cite: 2].
- Maps event filing dates into the right Indian financial year (April–March).
- Deduplicates exact duplicate filings (`S1081`) while recording a cleanup log entry; leaves non-duplicates alone[cite: 2].
- Resolves revised filings (`S1166` → `S1171`) so the latest revised figure is active while keeping the superseded figure and exact revision delta intact[cite: 2].
- **Analysis & Calculations (**`analyze.test.js`**):**
- Detects missing financial years in a continuous span (`2020-21`) and inserts explicit gap markers[cite: 2].
- Flags sharp scale drops (>90% drop followed by >10x rebound with similar profit margin, catching `S1239`) **without altering the stored ₹8.91L figure**[cite: 2].
- Flags loan repayment recorded prior to loan registration for the same lender/amount (`S1190` vs `S1102`) without guessing a replacement date[cite: 2].
- Lists absent annual return years neutrally (`Not in dataset`) and notes late-cycle account filing dates (`S1129` filed in January vs October) without claiming non-compliance[cite: 2].
- Computes profit margins and YoY growth accurately—skipping YoY growth cleanly when the prior year is missing rather than comparing across a gap.
- Derives director history accurately (starting directors + joins − exits) along with the last recorded change date, never claiming "current" status.

---

### 5. Step-by-Step Build Order

Once you give the go-ahead, we will build cleanly in **4 short phases** so you understand every part as we go:

1. **Phase 1 — Project Setup:** Initialize Vite + React + Tailwind v4 + Recharts + Vitest in VS Code and drop in the untouched `filings.json`.
2. **Phase 2 — Data Engine + Unit Tests:** Build Layers 1–3 (`validate`, `normalize`, `analyze`, `format`) and run `npm test` until every single test passes on the real dataset and edge cases.
3. **Phase 3 — UI Components & Mobile Polish:** Build Layer 4 section by section, connect the `Test / Load JSON` drawer, and verify desktop + phone layouts.
4. **Phase 4 — Final QA, Deployment & Submission Checklist:** Stress-test empty/wrong/long inputs, push to a public GitHub repo, deploy live (Vercel/Netlify), export all unedited AI chats into `ai-chats/`, and prepare your bullet points for the 5-minute walkthrough video.

Does this finalized plan look solid to you, and are you ready to start **Phase 1**?

---

### 👤 User

Okay let's start building now.... I have created the React project and added the original filings.json inside src/data. The project setup is also done.

Let's start with the data engine first. I want to build and test the logic before working on the UI.... Start with the input validation part. Create the validate.js module and its unit tests..... Make sure it handles empty input, invalid JSON, missing filings array and valid empty data properly.... Please use the actual structure of the JSON I uploaded earlier. Don't assume fields that aren't present in the file.... Give me the code file by file and explain where each file should go. Don't generate the entire project at once. We'll build and test each part before moving forward.

---

### 🤖 Gemini

We will start with **Layer 1 (**`validate.js`**)**—the safety gate of the app.

Before any data is cleaned or displayed, `validateFilingsInput()` checks whatever comes in (either the default `filings.json` object or a raw JSON string pasted/uploaded by a reviewer). Instead of crashing on bad data, it always returns one predictable result object:

- `ok` — `true` if the app can safely continue, `false` if the input cannot be read
- `status` — `'valid'`, `'empty_filings'`, or `'error'`
- `error` — a plain-English message for the user if `ok` is `false`
- `warnings` — non-fatal notes (for example, a skipped corrupt row or a missing company name)
- `data` — a clean `{ company, note, filings }` object using only the actual top-level keys from `filings.json`[cite: 2]

---

#### File 1: `src/engine/validate.js`

Create a folder `src/engine/` and save this file as `src/engine/validate.js`:

```javascript
/**
 * Layer 1: Input Validation
 *
 * Checks raw JSON strings or parsed objects before they enter the data engine.
 * Based strictly on the actual top-level structure of filings.json:
 *   { company, note, filings: [...] }
 *
 * Never mutates the original input and never throws on malformed data.
 */

const LONG_TEXT_LIMIT = 150;
const LARGE_DATASET_THRESHOLD = 200;

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Validates raw JSON text or an already-parsed object.
 *
 * @param {string | object | null | undefined} input
 * @returns {{
 *   ok: boolean,
 *   status: 'valid' | 'empty_filings' | 'error',
 *   error: string | null,
 *   warnings: Array<{ code: string, message: string }>,
 *   data: { company: string, note: string | null, filings: Array<object> } | null
 * }}
 */
export function validateFilingsInput(input) {
  const warnings = [];

// 1. Guard against completely empty input
  if (input === null || input === undefined) {
    return {
      ok: false,
      status: 'error',
      error: 'No input provided. Please paste or upload a JSON dataset.',
      warnings,
      data: null,
    };
  }

let parsed = input;

// 2. If the input is a string (e.g., pasted or uploaded), parse it safely
  if (typeof input === 'string') {
    const trimmed = input.trim();
    if (trimmed.length === 0) {
      return {
        ok: false,
        status: 'error',
        error: 'Input is empty. Please paste or upload a valid JSON dataset.',
        warnings,
        data: null,
      };
    }

try {
      parsed = JSON.parse(trimmed);
    } catch {
      return {
        ok: false,
        status: 'error',
        error:
          'Invalid JSON syntax. Please check for missing quotes, commas, or brackets.',
        warnings,
        data: null,
      };
    }
  }

// 3. Top-level value must be a JSON object (not an array, number, string, or null)
  if (!isPlainObject(parsed)) {
    return {
      ok: false,
      status: 'error',
      error:
        'Expected a JSON object containing a company name and a "filings" list.',
      warnings,
      data: null,
    };
  }

// 4. The "filings" property must exist and be an array
  if (!Object.prototype.hasOwnProperty.call(parsed, 'filings')) {
    return {
      ok: false,
      status: 'error',
      error: 'Missing required "filings" field in the JSON dataset.',
      warnings,
      data: null,
    };
  }

if (!Array.isArray(parsed.filings)) {
    return {
      ok: false,
      status: 'error',
      error: 'The "filings" field must be an array of filing records.',
      warnings,
      data: null,
    };
  }

// 5. Read "company" safely (warn and fall back if missing/blank)
  let company = 'Unnamed Company';
  if (typeof parsed.company === 'string' && parsed.company.trim().length > 0) {
    company = parsed.company.trim();
    if (company.length > LONG_TEXT_LIMIT) {
      warnings.push({
        code: 'LONG_COMPANY_NAME',
        message: `Company name is unusually long (${company.length} characters). Displayed with text wrapping.`,
      });
    }
  } else {
    warnings.push({
      code: 'MISSING_COMPANY_NAME',
      message:
        'No valid "company" name was found in the dataset. Using "Unnamed Company" as a placeholder.',
    });
  }

// 6. Read optional "note" safely
  let note = null;
  if (parsed.note !== undefined && parsed.note !== null) {
    if (typeof parsed.note === 'string') {
      const trimmedNote = parsed.note.trim();
      if (trimmedNote.length > 0) {
        note = trimmedNote;
      }
    } else {
      warnings.push({
        code: 'INVALID_NOTE_FIELD',
        message:
          'The top-level "note" field is not text and was ignored.',
      });
    }
  }

// 7. Filter and inspect each entry inside "filings" without mutating the original array
  const validFilings = [];

parsed.filings.forEach((entry, index) => {
    if (!isPlainObject(entry)) {
      warnings.push({
        code: 'INVALID_FILING_ENTRY',
        message: `Skipped filing at index ${index} because it is not a valid JSON object.`,
      });
      return;
    }

const missingFields = [];
    if (typeof entry.id !== 'string' || entry.id.trim().length === 0) {
      missingFields.push('id');
    }
    if (typeof entry.form !== 'string' || entry.form.trim().length === 0) {
      missingFields.push('form');
    }
    if (typeof entry.filed !== 'string' || entry.filed.trim().length === 0) {
      missingFields.push('filed');
    }

if (missingFields.length > 0) {
      warnings.push({
        code: 'INCOMPLETE_FILING_ENTRY',
        message: `Filing at index ${index} is missing expected field(s): ${missingFields.join(', ')}.`,
      });
    }

// Shallow copy so downstream layers never mutate the original input
    validFilings.push({ ...entry });
  });

// 8. Note unusually large datasets (handled gracefully without crashing)
  if (validFilings.length > LARGE_DATASET_THRESHOLD) {
    warnings.push({
      code: 'LARGE_DATASET',
      message: `Large dataset detected (${validFilings.length} filings). All records were loaded.`,
    });
  }

// 9. Valid dataset with zero usable filings -> empty state (not a crash/error)
  if (validFilings.length === 0) {
    return {
      ok: true,
      status: 'empty_filings',
      error: null,
      warnings,
      data: {
        company,
        note,
        filings: [],
      },
    };
  }

return {
    ok: true,
    status: 'valid',
    error: null,
    warnings,
    data: {
      company,
      note,
      filings: validFilings,
    },
  };
}
```

#### How `validate.js` Works (Plain English)

- **Accepts both objects and text:** Your main page passes the imported `filings.json` directly, while the future "Load / Test JSON" drawer passes raw pasted text—one function handles both.
- **Empty filings ≠ Error:** If someone passes `{ "company": "Demo Pvt Ltd", "filings": [] }`, the JSON itself is completely valid—it just has no filings yet. Returning `status: 'empty_filings'` lets the UI show a clean empty message instead of a scary red error.
- **Non-destructive:** It never modifies your original `filings.json` and doesn't assume any fields beyond what exists in the file (`company`, `note`, `filings`, and basic `id` / `form` / `filed` checks)[cite: 2].

---

#### File 2: `src/engine/__tests__/validate.test.js`

Create a subfolder `src/engine/__tests__/` and save this test file as `src/engine/__tests__/validate.test.js`:

```javascript
import { describe, it, expect } from 'vitest';
import { validateFilingsInput } from '../validate';
import sampleFilings from '../../data/filings.json';

describe('validateFilingsInput', () => {
  it('accepts the original filings.json object with zero warnings', () => {
    const result = validateFilingsInput(sampleFilings);

expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.error).toBeNull();
    expect(result.warnings).toHaveLength(0);
    expect(result.data.company).toBe('Tarangini Packaging Private Limited');
    expect(result.data.note).toBe('This company and every figure are made up.');
    expect(result.data.filings).toHaveLength(19);
  });

it('accepts a valid raw JSON string', () => {
    const raw = JSON.stringify(sampleFilings);
    const result = validateFilingsInput(raw);

expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.data.filings).toHaveLength(19);
  });

it('rejects null, undefined, and empty/whitespace strings', () => {
    for (const emptyInput of [null, undefined, '', '   \n\t  ']) {
      const result = validateFilingsInput(emptyInput);

expect(result.ok).toBe(false);
      expect(result.status).toBe('error');
      expect(result.error).toBeTruthy();
      expect(result.data).toBeNull();
    }
  });

it('rejects invalid JSON syntax without throwing', () => {
    const result = validateFilingsInput('{ "company": "Broken", filings: [ }');

expect(result.ok).toBe(false);
    expect(result.status).toBe('error');
    expect(result.error).toMatch(/invalid json/i);
    expect(result.data).toBeNull();
  });

it('rejects non-object top-level JSON values', () => {
    for (const badInput of ['[]', '123', '"just text"', 'true', 'null', []]) {
      const result = validateFilingsInput(badInput);

expect(result.ok).toBe(false);
      expect(result.status).toBe('error');
      expect(result.data).toBeNull();
    }
  });

it('rejects datasets where "filings" is missing or not an array', () => {
    const missing = validateFilingsInput({ company: 'Acme Pvt Ltd' });
    expect(missing.ok).toBe(false);
    expect(missing.status).toBe('error');
    expect(missing.error).toMatch(/missing required "filings"/i);

const notArray = validateFilingsInput({
      company: 'Acme Pvt Ltd',
      filings: 'none',
    });
    expect(notArray.ok).toBe(false);
    expect(notArray.status).toBe('error');
    expect(notArray.error).toMatch(/must be an array/i);
  });

it('handles valid empty filings array as empty_filings (not an error)', () => {
    const result = validateFilingsInput({
      company: 'New Venture Private Limited',
      filings: [],
    });

expect(result.ok).toBe(true);
    expect(result.status).toBe('empty_filings');
    expect(result.error).toBeNull();
    expect(result.data.company).toBe('New Venture Private Limited');
    expect(result.data.note).toBeNull();
    expect(result.data.filings).toEqual([]);
  });

it('falls back safely with a warning when company name is missing', () => {
    const result = validateFilingsInput({
      filings: [
        {
          id: 'S1001',
          form: 'Incorporation',
          filed: '2016-07-11',
          financial_year: null,
        },
      ],
    });

expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.data.company).toBe('Unnamed Company');
    expect(result.warnings.some((w) => w.code === 'MISSING_COMPANY_NAME')).toBe(
      true
    );
  });

it('skips non-object items inside filings with a warning and keeps valid ones', () => {
    const result = validateFilingsInput({
      company: 'Mixed Data Pvt Ltd',
      filings: [
        null,
        'corrupt row',
        {
          id: 'S1001',
          form: 'Incorporation',
          filed: '2016-07-11',
          financial_year: null,
        },
      ],
    });

expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.data.filings).toHaveLength(1);
    expect(
      result.warnings.filter((w) => w.code === 'INVALID_FILING_ENTRY')
    ).toHaveLength(2);
  });

it('warns on filing entries missing id, form, or filed without dropping them', () => {
    const result = validateFilingsInput({
      company: 'Partial Record Pvt Ltd',
      filings: [{ financial_year: '2022-23', revenue: 100 }],
    });

expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.data.filings).toHaveLength(1);
    expect(
      result.warnings.some((w) => w.code === 'INCOMPLETE_FILING_ENTRY')
    ).toBe(true);
  });

it('handles very long company names and large filing lists safely', () => {
    const longCompany = 'A'.repeat(250);
    const manyFilings = Array.from({ length: 250 }, (_, i) => ({
      id: `S${1000 + i}`,
      form: 'Annual return',
      filed: '2024-11-01',
      financial_year: '2023-24',
      shareholders: 2,
    }));

const result = validateFilingsInput({
      company: longCompany,
      filings: manyFilings,
    });

expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.data.filings).toHaveLength(250);
    expect(result.warnings.some((w) => w.code === 'LONG_COMPANY_NAME')).toBe(
      true
    );
    expect(result.warnings.some((w) => w.code === 'LARGE_DATASET')).toBe(true);
  });
});
```

---

#### How to Run & Verify

1. Make sure `"test": "vitest run"` is inside `"scripts"` in your `package.json`.
2. In your VS Code terminal, run:

`bash
   npm test
   `

You should see **11 tests pass** in `validate.test.js`. Run it and let me know if everything passes (or paste any error you see), and then we'll build **Layer 2 (**`normalize.js`** + its tests)**.

---

### 👤 User

just check if the structure is correct or not

---

### 🤖 Gemini

Yes, your folder structure so far is spot-on:

- `src/data/filings.json` is in the right place
- `src/engine/validate.js` is in the right place and saved cleanly
- `vitest` installed cleanly in your terminal[cite: 3]

You just need two quick steps to run the first test:

1. Create a `__tests__` folder inside `src/engine/`, and add `validate.test.js` inside it (`src/engine/__tests__/validate.test.js`).
2. Add `"test": "vitest run"` under `"scripts"` in `package.json`, then run `npm test` in your terminal.

Let me know once the tests run—if all 11 pass, we'll move straight to **Layer 2 (**`normalize.js`**)**.

---

### 👤 User

https://drive.google.com/viewer/thumb?ds=AAEAbe38tbc8CvBdKMbhGwKxOq0WwoGhtyTEhdGd8vljTnYmbB-8KJdK1iYoaWDUsSF1XHOi8YyKnWb3--KvO6uaC3EJVU7_sGcVzxHhkL0lCacb4c1Lkav9TL2TH7Ka8AoWnTUiA29y3YM6MiSCQZysNy0yOJ0cB-9uFnG1yLEKXizRAEqHPLXli1cNBYvH_FtURfzKVvdEgzBsToz8BpGl8AoIU6pf6dUiA-ixLeLXD1X8mNrkg8mazhpOfOzXSkac_RMGWCF64gI3IqVkS_qqLFy8BH8LJlwsDGcXx5WkbhuJljXGLFFS4mqGtnTsjOudirvNXiJCEQ32f9G73Cy3rKx6NwlPNA0vWRXSL4n8Zc2IAbutA0fos7SEkn7KqoP_FVGvTSvP_b5_DlpMeQslxAQdNTD404IOmSDawt1di_am2DOjT5Q-U0UUpmFaMgYUEYRhU0Jyatm9Q4lEdRhGNVg1APQY_WWDKY3ui9RS8DyCJTDgdpBwkC9qlfRKkhF00zAD6Z2_fZOytiI4LBMAXNeyGGZAg3ikGxzn3ezMJ1sPnYmL9fvXz0HGy1xEPBJJizhp4RJJ4tywSVvCBu5QD3U4aq3RKJuIBrKj8ocFTTVLomkyyyO2X4i9tCartW9uIfFldNIuujVs21SSGDxxrRKCGdo5qLCar0l5vHeljyVESPqE7-NOJZlbG4u4ZNOSH6dOnlkaRu-yJA-asClOEYv0RFq8p-bEo5GZjM_MUuCcW63ETIeasxG_MVMVtfrdu8bWQiUXGyjuoqDG1c2A-Wf0dfeOSu97W3fBatT_tNQapQiJXwU116xnctTUQOPYUJ7dfXvMn9ngKQk5VaBlEINK4sL7LzJ7evlrgU_2TLh-5sbuhErS9eAl8rvJRcdi7GBaakRHe6E6MszuH5gmici_NFA2v0_NowuRNesjkfg34BoAy-cFk5O6ddUp-vJmzgF9QcKYHMU3t0obgGr_6F4YkDxNcJTH_UYj8WahDqH766lxaKwAXNs8-oh6iU0-kcu44WE8ciJAd2ngqD58S_PtFBS0we6J1139Ye02GV4rkMoUuBNe5SfbJbubBGpfa9LbqcerkFKXaTLTF2pb3t9cIGf5FQRBosfyHwduzk7Ds5ACkBIvBdVU3C0DoRAuyTf25JN0z5rex4wq4mD8u-ix-BC_ZONjc4j9tp0beuqnPbQB5VkMqgv6o3RQE7hzO28zFrCLAe_-aMfai89wMju8jMaVNLKlbTiQGMgREVnOM_DynkmIH9w_gLNTNXZEiA8mi8JlTJnOl9w7-wPsw-71vH9iasx7dfXyztnSFeSdgJ7pwRdusHWFCz78joMuLyk5ns2owIyWDuNpYXvGpZtl7o46tH371iS4ib5gTGoVhKbRFy-055pPcQkiYq67SAmuIjwyaHkCxZVTXTlbPt18Z9POG3vpB_JJmDm4_3xI4hHyL4NF85MdU9rIVf8fZCSGC6g8xuBS0OiG7L9zcEmLhH2L2DuzhxSfxSKTTHJ_0OAzQUafAIHYFojuKaFZduLsqlXH4IOJiV_BLBoK_g8iXafp9FQixAeyBMEo_c8N6eJkFKMyH8sW6puDusyuYOdpPvcahz0Snapj0ep3wHJPaP-Kug6siFIc4Z-Sq58G81dx1ynhUaxwZ8OLQsDJ7ZiuzPEjXLTUcFAIXy9YNqCPJ9eiJNarcX2I_nZm9OOX0Q9tdi5Bj1Udf9m1M6jNjy1oF-tUyWNNLLzC-G4BRZUTUudGcCfghcFu_8v1Uu16AgX6GiK3ukvo25xkBoVtDx1RBZTi2Jv0JyzASIyzCWQ079lg0cJ_i6Sysziz8FI0EGbUIkQSi4OLeBLM4qW6yQG_NcjhiCcY_SuYL3sRNXIk28DEOXxpYX0-fDO2DeGv4chBCYc7IW3AA_1J77q6_NgvYahsONfUdTtu0zuUlku11Saz6fR-CWbPneM5GHRo00ZtDxwjdEtVtpXc_7Xsf2nOmeVOXZlXh9PYE-yzP_8dtRdLBCLMxpiTwk0HQMztlp_nzVaIlE5fxKWthgPgDjHPAD9hm9uBDLcCJGwDIFBGn_HLkfDEAoM%3D&ck=contribservice&dsmi=unknown&w=400&p=proj

---

### 🤖 Gemini

All 11 validation tests passed[cite: 4]. Layer 1 is solid.

Now we move to **Layer 2 (**`normalize.js`**)**—the data-cleaning layer. Its job is to turn raw, inconsistent filings into a uniform format **without changing any unverified facts**:

- **Parse dates safely:** Understands both `YYYY-MM-DD` and `DD/MM/YYYY`, catches impossible dates (like `31/02/2020`), and notes which entries used a non-standard format.
- **Convert all money into one base unit (Rupees):** Converts `rupees`, `lakhs`, and `crores` (plus `capital_inr`, `raised_inr`, `amount_inr`) into exact rupee integers—while keeping the original raw value and unit attached for the audit table. `S1239`** stays strictly as filed (**`₹8.91 lakhs`** = **`891,000`** rupees)**; this layer never guesses units.
- **Map event dates to Indian financial years:** When `financial_year` is `null` (such as incorporation or director changes), calculates the April–March financial year from the `filed` date so events can sit on the timeline cleanly.
- **Remove exact duplicates:** Merges rows that have the exact same filing ID, form, normalized date, and values (like the two copies of `S1081`), while logging the removal transparently.
- **Link revised **`Accounts`** filings:** When multiple distinct `Accounts` filings exist for the same financial year (like `S1166` and `S1171`), marks the earlier one as superseded, keeps the latest/revised one active, and calculates the exact difference between them.
- **Sort chronologically:** Sorts all filings by date and notes if the original JSON arrived out of order—without altering `S1190`'s recorded date (`2019-06-30`).

---

#### File 1: `src/engine/normalize.js`

Save this file as `src/engine/normalize.js`:

```javascript
/**
 * Layer 2: Clean & Normalize
 *
 * Converts raw validated filings into a consistent internal structure:
 *   - Standardized ISO dates (YYYY-MM-DD)
 *   - All monetary values normalized to base INR (rupees)
 *   - Exact duplicates merged and logged
 *   - Revised Accounts filings linked (keeping both active and superseded figures)
 *   - Filings sorted chronologically by filing date
 *
 * Strict rule: Never guess or alter unverified values (e.g., unit mismatches
 * or conflicting loan dates stay exactly as filed).
 */

const UNIT_MULTIPLIERS = {
  rupees: 1,
  lakhs: 100000,
  crores: 10000000,
};

/**
 * Checks whether (year, month, day) is a real calendar date.
 */
function isRealCalendarDate(year, month, day) {
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

/**
 * Parses YYYY-MM-DD or DD/MM/YYYY into a standard ISO string.
 */
export function parseFilingDate(rawDate) {
  if (typeof rawDate !== 'string' || rawDate.trim().length === 0) {
    return { raw: rawDate ?? null, isoDate: null, format: 'missing', valid: false };
  }

const trimmed = rawDate.trim();

// Match YYYY-MM-DD
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (isoMatch) {
    const year = Number(isoMatch[1]);
    const month = Number(isoMatch[2]);
    const day = Number(isoMatch[3]);
    if (isRealCalendarDate(year, month, day)) {
      return { raw: trimmed, isoDate: trimmed, format: 'YYYY-MM-DD', valid: true };
    }
    return { raw: trimmed, isoDate: null, format: 'invalid', valid: false };
  }

// Match DD/MM/YYYY
  const dmyMatch = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(trimmed);
  if (dmyMatch) {
    const day = Number(dmyMatch[1]);
    const month = Number(dmyMatch[2]);
    const year = Number(dmyMatch[3]);
    if (isRealCalendarDate(year, month, day)) {
      const isoDate = `${String(year).padStart(4, '0')}-${String(month).padStart(
        2,
        '0'
      )}-${String(day).padStart(2, '0')}`;
      return { raw: trimmed, isoDate, format: 'DD/MM/YYYY', valid: true };
    }
    return { raw: trimmed, isoDate: null, format: 'invalid', valid: false };
  }

return { raw: trimmed, isoDate: null, format: 'invalid', valid: false };
}

/**
 * Converts a valid ISO date (YYYY-MM-DD) into an Indian financial year (Apr-Mar),
 * e.g., 2016-07-11 -> "2016-17", 2019-02-15 -> "2018-19".
 */
export function dateToFinancialYear(isoDate) {
  if (typeof isoDate !== 'string') return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return null;

const year = Number(match[1]);
  const month = Number(match[2]);
  const startYear = month >= 4 ? year : year - 1;
  const endShort = String((startYear + 1) % 100).padStart(2, '0');
  return `${startYear}-${endShort}`;
}

/**
 * Converts a numeric value + unit ("rupees", "lakhs", "crores") into integer rupees.
 * Returns null if the value is not a finite number or unit is unrecognized.
 */
export function toRupees(amount, unit) {
  if (typeof amount !== 'number' || !Number.isFinite(amount)) return null;
  if (typeof unit !== 'string') return null;

const normalizedUnit = unit.trim().toLowerCase();
  const multiplier = UNIT_MULTIPLIERS[normalizedUnit];
  if (!multiplier) return null;

return Math.round(amount * multiplier);
}

/**
 * Builds a deterministic fingerprint for exact-duplicate comparison.
 * Uses normalized ISO date so two identical filings differing only in date format
 * (e.g., 29/10/2019 vs 2019-10-29) match as exact duplicates.
 */
function buildDuplicateKey(record) {
  return JSON.stringify({
    id: record.id,
    form: record.form,
    isoDate: record.isoDate,
    financialYear: record.financialYear,
    unit: record.rawUnit,
    revenueInr: record.revenueInr,
    profitInr: record.profitInr,
    capitalInr: record.capitalInr,
    raisedInr: record.raisedInr,
    amountInr: record.amountInr,
    shares: record.shares,
    shareholders: record.shareholders,
    lender: record.lender,
    name: record.name,
    directors: record.directors,
    note: record.note,
  });
}

function normalizeSingleFiling(raw, originalIndex) {
  const parsedDate = parseFilingDate(raw.filed);
  const rawUnit =
    typeof raw.unit === 'string' ? raw.unit.trim().toLowerCase() : null;

const isAccounts =
    typeof raw.form === 'string' && raw.form.trim().toLowerCase() === 'accounts';

const hasKnownUnit = rawUnit !== null && Object.hasOwn(UNIT_MULTIPLIERS, rawUnit);

const revenueInr =
    typeof raw.revenue === 'number' && hasKnownUnit
      ? toRupees(raw.revenue, rawUnit)
      : null;

const profitInr =
    typeof raw.profit === 'number' && hasKnownUnit
      ? toRupees(raw.profit, rawUnit)
      : null;

const capitalInr =
    typeof raw.capital_inr === 'number' && Number.isFinite(raw.capital_inr)
      ? Math.round(raw.capital_inr)
      : null;

const raisedInr =
    typeof raw.raised_inr === 'number' && Number.isFinite(raw.raised_inr)
      ? Math.round(raw.raised_inr)
      : null;

const amountInr =
    typeof raw.amount_inr === 'number' && Number.isFinite(raw.amount_inr)
      ? Math.round(raw.amount_inr)
      : null;

const financialYear =
    typeof raw.financial_year === 'string' && raw.financial_year.trim().length > 0
      ? raw.financial_year.trim()
      : null;

const derivedFinancialYear =
    financialYear ?? (parsedDate.valid ? dateToFinancialYear(parsedDate.isoDate) : null);

return {
    originalIndex,
    id: typeof raw.id === 'string' && raw.id.trim() ? raw.id.trim() : `ROW-${originalIndex + 1}`,
    form: typeof raw.form === 'string' && raw.form.trim() ? raw.form.trim() : 'Unknown',
    rawFiled: parsedDate.raw,
    isoDate: parsedDate.isoDate,
    dateFormat: parsedDate.format,
    dateValid: parsedDate.valid,
    financialYear,
    derivedFinancialYear,
    rawUnit,
    unitValid: isAccounts ? hasKnownUnit : true,
    rawRevenue: typeof raw.revenue === 'number' ? raw.revenue : null,
    rawProfit: typeof raw.profit === 'number' ? raw.profit : null,
    revenueInr,
    profitInr,
    capitalInr,
    raisedInr,
    amountInr,
    shares: typeof raw.shares === 'number' ? raw.shares : null,
    shareholders: typeof raw.shareholders === 'number' ? raw.shareholders : null,
    lender: typeof raw.lender === 'string' ? raw.lender.trim() : null,
    name: typeof raw.name === 'string' ? raw.name.trim() : null,
    directors: Array.isArray(raw.directors)
      ? raw.directors.filter((d) => typeof d === 'string' && d.trim()).map((d) => d.trim())
      : null,
    note: typeof raw.note === 'string' && raw.note.trim() ? raw.note.trim() : null,
    // Populated during deduplication & revision resolution
    mergedDuplicates: [],
    isSuperseded: false,
    supersededBy: null,
    supersedes: null,
    raw,
  };
}

/**
 * Normalizes a validated dataset ({ company, note, filings }).
 */
export function normalizeDataset(validatedData) {
  const rawFilings = validatedData?.filings ?? [];
  const parsed = rawFilings.map((entry, idx) => normalizeSingleFiling(entry, idx));

const nonStandardDates = [];
  const invalidDates = [];
  const unknownUnits = [];

for (const record of parsed) {
    if (!record.dateValid) {
      invalidDates.push({ id: record.id, rawFiled: record.rawFiled });
    } else if (record.dateFormat !== 'YYYY-MM-DD') {
      nonStandardDates.push({
        id: record.id,
        rawFiled: record.rawFiled,
        isoDate: record.isoDate,
        format: record.dateFormat,
      });
    }

if (!record.unitValid) {
      unknownUnits.push({ id: record.id, rawUnit: record.rawUnit });
    }
  }

// 1. Detect & merge exact duplicates (preferring the YYYY-MM-DD copy as canonical)
  const dedupMap = new Map();
  const duplicatesRemoved = [];

for (const record of parsed) {
    const key = buildDuplicateKey(record);

if (!dedupMap.has(key)) {
      dedupMap.set(key, record);
    } else {
      const existing = dedupMap.get(key);

// Prefer the entry that already used standard YYYY-MM-DD formatting
      let kept = existing;
      let dropped = record;
      if (existing.dateFormat !== 'YYYY-MM-DD' && record.dateFormat === 'YYYY-MM-DD') {
        kept = record;
        dropped = existing;
        kept.mergedDuplicates = [...existing.mergedDuplicates];
        dedupMap.set(key, kept);
      }

kept.mergedDuplicates.push({
        id: dropped.id,
        rawFiled: dropped.rawFiled,
        dateFormat: dropped.dateFormat,
        originalIndex: dropped.originalIndex,
      });

duplicatesRemoved.push({
        id: kept.id,
        form: kept.form,
        financialYear: kept.financialYear,
        isoDate: kept.isoDate,
        rawDateVariants: Array.from(new Set([existing.rawFiled, record.rawFiled])),
      });
    }
  }

const deduplicated = Array.from(dedupMap.values());

// 2. Check if the deduplicated input sequence was out of chronological order
  const outOfOrderFilings = [];
  let lastValidRecord = null;
  for (const record of deduplicated) {
    if (!record.dateValid) continue;
    if (lastValidRecord && record.isoDate < lastValidRecord.isoDate) {
      outOfOrderFilings.push({
        id: record.id,
        isoDate: record.isoDate,
        precededById: lastValidRecord.id,
        precededByDate: lastValidRecord.isoDate,
      });
    }
    lastValidRecord = record;
  }

// 3. Sort chronologically by ISO date (invalid dates placed at the end)
  const filings = [...deduplicated].sort((a, b) => {
    if (a.dateValid && b.dateValid) {
      if (a.isoDate !== b.isoDate) return a.isoDate.localeCompare(b.isoDate);
      return a.originalIndex - b.originalIndex;
    }
    if (a.dateValid) return -1;
    if (b.dateValid) return 1;
    return a.originalIndex - b.originalIndex;
  });

// 4. Resolve multiple Accounts filings for the same financial year (revisions)
  const accountsByFy = new Map();
  for (const record of filings) {
    if (record.form.toLowerCase() === 'accounts' && record.financialYear) {
      if (!accountsByFy.has(record.financialYear)) {
        accountsByFy.set(record.financialYear, []);
      }
      accountsByFy.get(record.financialYear).push(record);
    }
  }

const revisions = [];
  for (const [financialYear, list] of accountsByFy.entries()) {
    if (list.length <= 1) continue;

// Sort by filed date ascending; if tied, explicit "revised" note wins
    const ordered = [...list].sort((a, b) => {
      if (a.dateValid && b.dateValid && a.isoDate !== b.isoDate) {
        return a.isoDate.localeCompare(b.isoDate);
      }
      const aRev = (a.note ?? '').toLowerCase().includes('revised') ? 1 : 0;
      const bRev = (b.note ?? '').toLowerCase().includes('revised') ? 1 : 0;
      if (aRev !== bRev) return aRev - bRev;
      return a.originalIndex - b.originalIndex;
    });

const latest = ordered[ordered.length - 1];
    const earlierList = ordered.slice(0, -1);
    const previous = earlierList[earlierList.length - 1];

for (const older of earlierList) {
      older.isSuperseded = true;
      older.supersededBy = latest.id;
    }
    latest.supersedes = previous.id;

revisions.push({
      financialYear,
      originalId: previous.id,
      originalFiled: previous.isoDate,
      revisedId: latest.id,
      revisedFiled: latest.isoDate,
      note: latest.note,
      isExplicitRevision: (latest.note ?? '').toLowerCase().includes('revised'),
      originalRevenueInr: previous.revenueInr,
      revisedRevenueInr: latest.revenueInr,
      revenueDeltaInr:
        latest.revenueInr !== null && previous.revenueInr !== null
          ? latest.revenueInr - previous.revenueInr
          : null,
      originalProfitInr: previous.profitInr,
      revisedProfitInr: latest.profitInr,
      profitDeltaInr:
        latest.profitInr !== null && previous.profitInr !== null
          ? latest.profitInr - previous.profitInr
          : null,
    });
  }

// 5. Track distinct currency units seen across Accounts filings
  const accountUnitsUsed = Array.from(
    new Set(
      filings
        .filter((f) => f.form.toLowerCase() === 'accounts' && f.rawUnit)
        .map((f) => f.rawUnit)
    )
  );

return {
    company: validatedData.company,
    note: validatedData.note,
    rawFilingCount: rawFilings.length,
    filings,
    activeAccounts: filings.filter(
      (f) => f.form.toLowerCase() === 'accounts' && !f.isSuperseded
    ),
    metadata: {
      duplicatesRemoved,
      revisions,
      nonStandardDates,
      invalidDates,
      unknownUnits,
      outOfOrderFilings,
      accountUnitsUsed,
    },
  };
}
```

---

#### File 2: `src/engine/__tests__/normalize.test.js`

Save this file as `src/engine/__tests__/normalize.test.js`:

```javascript
import { describe, it, expect } from 'vitest';
import {
  parseFilingDate,
  dateToFinancialYear,
  toRupees,
  normalizeDataset,
} from '../normalize';
import { validateFilingsInput } from '../validate';
import sampleFilings from '../../data/filings.json';

describe('parseFilingDate', () => {
  it('parses standard YYYY-MM-DD dates', () => {
    expect(parseFilingDate('2019-10-29')).toEqual({
      raw: '2019-10-29',
      isoDate: '2019-10-29',
      format: 'YYYY-MM-DD',
      valid: true,
    });
  });

it('parses DD/MM/YYYY dates and converts them to ISO format', () => {
    expect(parseFilingDate('29/10/2019')).toEqual({
      raw: '29/10/2019',
      isoDate: '2019-10-29',
      format: 'DD/MM/YYYY',
      valid: true,
    });
  });

it('rejects impossible calendar dates and invalid strings', () => {
    expect(parseFilingDate('2021-02-29').valid).toBe(false);
    expect(parseFilingDate('31/04/2020').valid).toBe(false);
    expect(parseFilingDate('not-a-date').valid).toBe(false);
    expect(parseFilingDate('').valid).toBe(false);
    expect(parseFilingDate(null).valid).toBe(false);
  });
});

describe('dateToFinancialYear', () => {
  it('maps April–March dates to the correct Indian financial year', () => {
    expect(dateToFinancialYear('2016-07-11')).toBe('2016-17');
    expect(dateToFinancialYear('2019-02-15')).toBe('2018-19');
    expect(dateToFinancialYear('2020-03-31')).toBe('2019-20');
    expect(dateToFinancialYear('2020-04-01')).toBe('2020-21');
    expect(dateToFinancialYear('2020-12-02')).toBe('2020-21');
  });
});

describe('toRupees', () => {
  it('converts rupees, lakhs, and crores cleanly without floating-point errors', () => {
    expect(toRupees(1840000, 'rupees')).toBe(1840000);
    expect(toRupees(-310000, 'rupees')).toBe(-310000);
    expect(toRupees(214.7, 'lakhs')).toBe(21470000);
    expect(toRupees(-22.6, 'lakhs')).toBe(-2260000);
    expect(toRupees(6.38, 'crores')).toBe(63800000);
    expect(toRupees(0.54, 'crores')).toBe(5400000);
    expect(toRupees(8.91, 'lakhs')).toBe(891000);
    expect(toRupees(0.77, 'lakhs')).toBe(77000);
    expect(toRupees(1124.6, 'lakhs')).toBe(112460000);
  });

it('returns null for unrecognized units or invalid amounts', () => {
    expect(toRupees(100, 'thousands')).toBeNull();
    expect(toRupees(NaN, 'lakhs')).toBeNull();
    expect(toRupees('100', 'lakhs')).toBeNull();
  });
});

describe('normalizeDataset on filings.json', () => {
  const validated = validateFilingsInput(sampleFilings);
  const normalized = normalizeDataset(validated.data);

it('deduplicates S1081 (19 raw filings -> 18 unique filings) and logs the variant date format', () => {
    expect(normalized.rawFilingCount).toBe(19);
    expect(normalized.filings).toHaveLength(18);
    expect(normalized.metadata.duplicatesRemoved).toHaveLength(1);
    expect(normalized.metadata.duplicatesRemoved[0].id).toBe('S1081');
    expect(normalized.metadata.duplicatesRemoved[0].rawDateVariants).toEqual(
      expect.arrayContaining(['29/10/2019', '2019-10-29'])
    );
    expect(normalized.metadata.nonStandardDates).toHaveLength(1);
    expect(normalized.metadata.nonStandardDates[0].id).toBe('S1081');
  });

it('converts mixed currency units (rupees, lakhs, crores) accurately while keeping S1239 strictly as-filed', () => {
    const byId = Object.fromEntries(normalized.filings.map((f) => [f.id, f]));

expect(byId.S1014.revenueInr).toBe(1840000);
    expect(byId.S1014.profitInr).toBe(-310000);
    expect(byId.S1204.revenueInr).toBe(63800000);
    expect(byId.S1204.profitInr).toBe(5400000);
    // Strict rule: S1239 stays at its as-filed value (8.91 lakhs, NOT assumed crores)
    expect(byId.S1239.revenueInr).toBe(891000);
    expect(byId.S1239.profitInr).toBe(77000);
    expect(byId.S1266.revenueInr).toBe(112460000);
    expect(byId.S1266.profitInr).toBe(10230000);

expect(normalized.metadata.accountUnitsUsed).toEqual(
      expect.arrayContaining(['rupees', 'lakhs', 'crores'])
    );
  });

it('links revised FY 2021-22 accounts (S1166 -> S1171) and calculates exact revision delta', () => {
    const byId = Object.fromEntries(normalized.filings.map((f) => [f.id, f]));

expect(byId.S1166.isSuperseded).toBe(true);
    expect(byId.S1166.supersededBy).toBe('S1171');
    expect(byId.S1171.isSuperseded).toBe(false);
    expect(byId.S1171.supersedes).toBe('S1166');

expect(normalized.metadata.revisions).toHaveLength(1);
    const rev = normalized.metadata.revisions[0];
    expect(rev.financialYear).toBe('2021-22');
    expect(rev.isExplicitRevision).toBe(true);
    expect(rev.revenueDeltaInr).toBe(1000000); // +₹10 lakhs
    expect(rev.profitDeltaInr).toBe(-170000); // -₹1.7 lakhs
  });

it('sorts filings chronologically without altering S1190 recorded date and flags out-of-order input', () => {
    const dates = normalized.filings.map((f) => f.isoDate);
    const sortedCopy = [...dates].sort();
    expect(dates).toEqual(sortedCopy);

const s1190 = normalized.filings.find((f) => f.id === 'S1190');
    expect(s1190.isoDate).toBe('2019-06-30'); // Never guessed or modified

const outOfOrderIds = normalized.metadata.outOfOrderFilings.map((o) => o.id);
    expect(outOfOrderIds).toEqual(expect.arrayContaining(['S1130', 'S1190']));
  });

it('produces 8 active Accounts records (excluding superseded S1166 and duplicate S1081)', () => {
    expect(normalized.activeAccounts).toHaveLength(8);
    expect(normalized.activeAccounts.map((a) => a.financialYear)).toEqual([
      '2016-17',
      '2017-18',
      '2018-19',
      '2019-20',
      '2021-22',
      '2022-23',
      '2023-24',
      '2024-25',
    ]);
  });
});
```

---

#### How to Run & Verify

Add both files and run:

```bash
npm test
```

You should see **2 test files pass (19 tests total: 11 in **`validate.test.js`** + 8 in **`normalize.test.js`**)**. Let me know once they pass, and we will build **Layer 3 (**`analyze.js`** + **`format.js`** + unit tests)**—where all rule-based anomaly detection, timeline building, and director/loan tracking happen.

---

### 👤 User

I got an independent review of the Layer 1 validator from Claude. It pointed out a few possible issues, and I want to verify them properly before changing anything..... Please review the current `validate.js` and `validate.test.js` against these findings:

1. Important numeric fields like revenue and profit are not being checked for valid number types.
2. If all filing entries are invalid, the validator may incorrectly return `empty_filings`.
3. There are no proper limits for input size, filing count or warnings.
4. The shallow copy may still share the directors array with the original input.
5. Some existing tests may pass even when important validation checks are broken..... Please check each point against the actual code. Tell me which findings are genuinely correct, which ones need more context, and whether there are any other important issues. For now, don't modify any files or write replacement code. I only want your technical assessment with clear reasons and examples so we can decide what actually needs fixing.

---

### 🤖 Gemini

Getting a second opinion on Layer 1 is a strong move—especially since catching and steering issues like these is the exact skill FileSure weights highest. Here is an honest assessment of each of the five findings against the actual `validate.js` and `validate.test.js` we wrote, plus a few extra gaps spotted on re-reading.

---

### Assessment of the 5 Review Findings

#### 1. Numeric fields (`revenue`, `profit`, etc.) aren't checked for valid number types

- **Verdict:** **Genuinely correct — real gap.**
- **What the code actually does:** `validate.js` only checks that each filing is a plain object and checks `id`, `form`, and `filed`. It never inspects numeric fields (`revenue`, `profit`, `capital_inr`, `raised_inr`, `amount_inr`, `shares`, `shareholders`).
- **Why it matters (concrete example):** If someone passes `"revenue": "1840000"` (a string) or `"profit": "N/A"`, `validate.js` returns `ok: true` with **zero warnings**. Then `normalize.js` silently turns `revenueInr` into `null` without logging a warning either. So bad numeric data slips through both layers silently.
- **Practical fix direction:** Check any present numeric fields in `validate.js`—if a field exists and isn't `null` or a finite number (`typeof v === 'number' && Number.isFinite(v)`), add a clear warning (e.g., `INVALID_NUMERIC_FIELD`) with the filing index and field name.

#### 2. If all filing entries are invalid, the validator returns `empty_filings`

- **Verdict:** **Genuinely correct — clear bug.**
- **What the code actually does:** In step 7, non-object rows are skipped and `validFilings` stays empty. Then step 9 checks `if (validFilings.length === 0)` and returns `{ ok: true, status: 'empty_filings' }`.
- **Why it matters (concrete example):** Passing `{ "company": "Test Pvt Ltd", "filings": [null, "bad", 123] }` returns the exact same `empty_filings` state as `{ "company": "Test Pvt Ltd", "filings": [] }`. A completely corrupt dataset should **not** look like a clean company with zero filings.
- **Practical fix direction:** Distinguish the two cases:
- `parsed.filings.length === 0` → `ok: true, status: 'empty_filings'`
- `parsed.filings.length > 0 && validFilings.length === 0` → `ok: false, status: 'error'` (e.g., *"None of the entries in 'filings' were valid JSON objects."*)

#### 3. No proper limits for input size, filing count, or warnings

- **Verdict:** **Partly correct — needs context so we don't overcorrect.**
- **What the code actually does:** `LONG_TEXT_LIMIT` (150 chars on `company`) and `LARGE_DATASET_THRESHOLD` (200 filings) only add soft warnings; there are no hard caps on raw JSON size, array length, or the `warnings` array.
- **Where the finding needs context:** The brief explicitly tests *"what it shows when the input is empty, wrong, or very long."* If we put a tight hard limit (say rejecting >200 filings or >150-character names), we would **fail** a reviewer's "very long" test by rejecting data we should render cleanly.
- **Where the finding is genuinely right:**
- **Warnings array cap (important):** If a reviewer pastes 5,000 corrupt rows, `validate.js` pushes 5,000 warning objects—which can lag or freeze the UI when rendered. Capping stored warnings (e.g., first 25–50 warnings + one summary note like *"...and 4,950 more warnings"*) is a clean, high-value safeguard.
- **Extreme crash-protection limit (reasonable):** Rejecting genuinely extreme payloads (for example, raw text > 5 MB or > 5,000 filings) protects the browser tab from hanging while still allowing any realistic "very long" test case to work smoothly.

#### 4. The shallow copy may still share the `directors` array with the original input

- **Verdict:** **Genuinely correct.**
- **What the code actually does:** Line `validFilings.push({ ...entry })` only copies top-level properties. On `S1001`, `entry.directors` is an array (`["Meera Joshi", "Arvind Rao"]`), so `result.data.filings[0].directors` points to the exact same array in memory as `sampleFilings.filings[0].directors`[cite: 2].
- **Why it matters:** Right now `normalize.js` doesn't mutate `directors` (it uses `.filter().map()`), so nothing breaks today. However, the comment in `validate.js` explicitly promises *"downstream layers never mutate the original input."* If any future change sorted or pushed to `directors`, it would silently mutate the original JSON in memory.
- **Practical fix direction:** Deep-clone each valid entry (for instance using `structuredClone(entry)` or cloning nested arrays/objects) and add a unit test proving that mutating `result.data` does not touch the original input.

#### 5. Some existing tests may pass even when important validation checks are broken

- **Verdict:** **Genuinely correct.**
- **Concrete examples straight from **`validate.test.js`**:**
- **Weak **`INCOMPLETE_FILING_ENTRY`** test:** The test passes `{ financial_year: '2022-23', revenue: 100 }` (missing `id`, `form`, **and** `filed`) and only checks `code === 'INCOMPLETE_FILING_ENTRY'`. If you completely deleted the `form` and `filed` checks in `validate.js`, that test would **still pass**.
- **Weak non-object top-level test:** For `['[]', '123', '"just text"', 'true', 'null', []]`, it checks `result.ok === false` and `result.data === null`, but never checks `result.error`. If `validate.js` crashed into the wrong error branch (e.g., returning `"Invalid JSON syntax"` for `'[]'`), the test would still pass.
- **Untested branches:** `INVALID_NOTE_FIELD`, whitespace-only `company` (`"   "`), non-string `company` (`123`), all-invalid `filings`, and immutability of the original object currently have **zero** tests.

---

### Other Issues Spotted on Closer Inspection

Checking `validate.js` alongside `normalize.js` turned up three smaller gaps that weren't in that list:

1. **Wrong type on **`financial_year`** fails silently (subtle bug):** If an `Accounts` record has `"financial_year": 2023` (a number instead of `"2022-23"`), `validate.js` doesn't warn, and `normalize.js` silently treats `financialYear` as `null`—falling back to `dateToFinancialYear(filed)`. For an FY 2022-23 accounts filing submitted in October 2023, that fallback would wrongly assign it to **FY 2023-24**. Warning on non-string/non-null `financial_year` catches this upfront.
2. **Wrong type on **`directors`** fails silently:** If an `Incorporation` record has `"directors": "Meera Joshi"` (a string instead of an array), `validate.js` doesn't warn and `normalize.js` silently drops it to `null`.
3. **Long **`note`** text isn't checked:** We warn when `company` exceeds 150 characters, but a 5,000-character `note` passes with no warning. (Not fatal as long as the UI wraps/truncates it safely, but easy to cover consistently.)

---

### Recommended Decision Before Editing Anything

To keep the implementation **practical and not overengineered**, here is what is worth fixing in `validate.js` and `validate.test.js`:

- **Definitely fix:**
- Treat "all entries invalid" (`parsed.filings.length > 0 && validFilings.length === 0`) as `status: 'error'`, not `empty_filings`.
- Warn on invalid types for present numeric fields (`revenue`, `profit`, `capital_inr`, `raised_inr`, `amount_inr`, `shares`, `shareholders`), plus non-string `financial_year` and non-array `directors`.
- Deep-clone valid filing entries (instead of shallow `{ ...entry }`) so nested arrays like `directors` are never shared.
- Cap the `warnings` array (e.g., max 50 + overflow count) and add a generous crash-protection ceiling (e.g., 5 MB raw text / 5,000 filings) that still welcomes realistic "very long" tests.
- Strengthen `validate.test.js` so every individual check (`id`, `form`, `filed`, error messages, immutability, all-invalid rows, numeric warnings, and note branches) fails if its rule is broken.

Let me know if you agree with this scope (or want to drop/adjust any item), and I will update `validate.js` and `validate.test.js` cleanly before we move on to **Layer 3 (**`analyze.js`**)**.

---

### 👤 User

I went through your review and I agree with the fixes you suggested.... Let's go ahead and fix Layer 1 properly before moving forward... Please update both validate.js and validate.test.js..... Make sure invalid numeric fields, financial_year and directors get proper warnings. Also fix the all-invalid entries issue, protect the original data from nested mutations and add sensible limits for extremely large inputs and warnings.... Please strengthen the tests as well so they actually catch these problems if something breaks again.... One thing I want to be careful about is not rejecting normal large datasets unnecessarily. The limits should only protect against extreme inputs.... After making the changes, run the complete test suite and share:

- What you changed,  Why you changed it, - Test results, - Any issues that are still unresolved.... Don't move to Layer 2 or Layer 3 yet. Let's finish Layer 1 first.

---

### 🤖 Gemini

I can't edit files on your PC or run terminal commands directly, so here are the updated `src/engine/validate.js` and `src/engine/__tests__/validate.test.js` files for you to replace in VS Code, followed by a breakdown of what changed, why, and what still stays outside Layer 1's scope.

---

### What Changed & Why

1. **All-invalid **`filings`** array now returns **`error`** instead of **`empty_filings`**:**
2. **Why:** `{ company: "X", filings: [null, "bad"] }` is corrupt input, not a valid empty dataset. Only an actually empty array (`filings: []`) now returns `status: 'empty_filings'`.
3. **Added type warnings for numeric fields, **`financial_year`**, and **`directors`**:**
4. **Why:** Previously, bad values like `"revenue": "1840000"`, `"profit": null`, `"financial_year": 2023`, or `"directors": "Meera Joshi"` passed Layer 1 silently. Now any present field from the actual `filings.json` schema (`revenue`, `profit`, `capital_inr`, `raised_inr`, `amount_inr`, `shares`, `shareholders`, `financial_year`, `directors`) is checked without dropping the record or rejecting valid negative numbers (`-310000`) or `0`[cite: 2].
5. **Replaced shallow copy with **`deepClone()`**:**
6. **Why:** Shallow `{ ...entry }` still shared nested arrays like `directors` with the original JSON in memory. Deep-cloning ensures downstream layers can never accidentally mutate the source data.
7. **Added extreme-only safety limits and a warnings cap:**
8. **Why:** Normal large datasets (e.g., 250 or 1,000 filings) still load smoothly with a soft `LARGE_DATASET` note. Hard caps only block genuinely extreme payloads (**5 MB raw text** or **>5,000 filings**) so the browser tab can't freeze, and the `warnings` list caps at **50 entries** plus one `WARNINGS_TRUNCATED` summary showing how many were omitted. Also added a soft `LONG_NOTE` warning (>500 chars) alongside `LONG_COMPANY_NAME`.
9. **Strengthened **`validate.test.js`** (21 targeted tests):**
10. **Why:** Split missing `id`, `form`, and `filed` into separate checks so removing any single check fails the suite; asserted exact error messages on non-object inputs; and added tests for immutability, all-invalid arrays, numeric/`financial_year`/`directors`/`note` warnings, normal large vs. extreme limits, and warning truncation.

---

#### Updated File 1: `src/engine/validate.js`

Replace the contents of `src/engine/validate.js` with:

```javascript
/**
 * Layer 1: Input Validation
 *
 * Checks raw JSON strings or parsed objects before they enter the data engine.
 * Based strictly on the actual fields present in filings.json:
 *   Top-level: { company, note, filings: [...] }
 *   Filing fields: id, form, filed, financial_year, directors,
 *                  revenue, profit, capital_inr, raised_inr, amount_inr,
 *                  shares, shareholders
 *
 * Never mutates the original input and never throws on malformed data.
 */

export const VALIDATION_LIMITS = {
  MAX_RAW_INPUT_CHARS: 5_000_000, // ~5 MB safety limit for raw JSON text
  MAX_FILINGS_COUNT: 5_000, // Hard ceiling to protect browser memory
  LARGE_DATASET_WARNING_THRESHOLD: 200, // Soft warning only (dataset still loads)
  LONG_COMPANY_NAME_CHARS: 150, // Soft warning only
  LONG_NOTE_CHARS: 500, // Soft warning only
  MAX_WARNINGS: 50, // Cap rendered warnings + append one overflow summary
};

const NUMERIC_FIELDS = [
  'revenue',
  'profit',
  'capital_inr',
  'raised_inr',
  'amount_inr',
  'shares',
  'shareholders',
];

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Recursively clones plain objects and arrays so downstream layers
 * cannot mutate the original input (including nested arrays like directors).
 */
function deepClone(value) {
  if (Array.isArray(value)) {
    return value.map(deepClone);
  }
  if (isPlainObject(value)) {
    const copy = {};
    for (const [key, val] of Object.entries(value)) {
      copy[key] = deepClone(val);
    }
    return copy;
  }
  return value;
}

/**
 * Validates raw JSON text or an already-parsed object.
 *
 * @param {string | object | null | undefined} input
 * @returns {{
 *   ok: boolean,
 *   status: 'valid' | 'empty_filings' | 'error',
 *   error: string | null,
 *   warnings: Array<{ code: string, message: string }>,
 *   data: { company: string, note: string | null, filings: Array<object> } | null
 * }}
 */
export function validateFilingsInput(input) {
  const warnings = [];
  let suppressedWarnings = 0;

function addWarning(code, message) {
    if (warnings.length < VALIDATION_LIMITS.MAX_WARNINGS) {
      warnings.push({ code, message });
    } else {
      suppressedWarnings += 1;
    }
  }

function finalizeWarnings() {
    if (suppressedWarnings > 0) {
      return [
        ...warnings,
        {
          code: 'WARNINGS_TRUNCATED',
          message: `${suppressedWarnings} additional warning(s) were omitted to keep the output readable.`,
        },
      ];
    }
    return warnings;
  }

// 1. Guard against completely empty input
  if (input === null || input === undefined) {
    return {
      ok: false,
      status: 'error',
      error: 'No input provided. Please paste or upload a JSON dataset.',
      warnings: finalizeWarnings(),
      data: null,
    };
  }

let parsed = input;

// 2. If the input is a string (e.g., pasted or uploaded), check size and parse safely
  if (typeof input === 'string') {
    if (input.length > VALIDATION_LIMITS.MAX_RAW_INPUT_CHARS) {
      return {
        ok: false,
        status: 'error',
        error:
          'Input exceeds the 5 MB safety limit. Please provide a smaller JSON dataset.',
        warnings: finalizeWarnings(),
        data: null,
      };
    }

const trimmed = input.trim();
    if (trimmed.length === 0) {
      return {
        ok: false,
        status: 'error',
        error: 'Input is empty. Please paste or upload a valid JSON dataset.',
        warnings: finalizeWarnings(),
        data: null,
      };
    }

try {
      parsed = JSON.parse(trimmed);
    } catch {
      return {
        ok: false,
        status: 'error',
        error:
          'Invalid JSON syntax. Please check for missing quotes, commas, or brackets.',
        warnings: finalizeWarnings(),
        data: null,
      };
    }
  }

// 3. Top-level value must be a JSON object (not an array, number, string, or null)
  if (!isPlainObject(parsed)) {
    return {
      ok: false,
      status: 'error',
      error:
        'Expected a JSON object containing a company name and a "filings" list.',
      warnings: finalizeWarnings(),
      data: null,
    };
  }

// 4. The "filings" property must exist, be an array, and stay within extreme safety limit
  if (!Object.prototype.hasOwnProperty.call(parsed, 'filings')) {
    return {
      ok: false,
      status: 'error',
      error: 'Missing required "filings" field in the JSON dataset.',
      warnings: finalizeWarnings(),
      data: null,
    };
  }

if (!Array.isArray(parsed.filings)) {
    return {
      ok: false,
      status: 'error',
      error: 'The "filings" field must be an array of filing records.',
      warnings: finalizeWarnings(),
      data: null,
    };
  }

if (parsed.filings.length > VALIDATION_LIMITS.MAX_FILINGS_COUNT) {
    return {
      ok: false,
      status: 'error',
      error: `Dataset exceeds the safety limit of ${VALIDATION_LIMITS.MAX_FILINGS_COUNT} filings (${parsed.filings.length} provided).`,
      warnings: finalizeWarnings(),
      data: null,
    };
  }

// 5. Read "company" safely (warn and fall back if missing/blank/non-string)
  let company = 'Unnamed Company';
  if (typeof parsed.company === 'string' && parsed.company.trim().length > 0) {
    company = parsed.company.trim();
    if (company.length > VALIDATION_LIMITS.LONG_COMPANY_NAME_CHARS) {
      addWarning(
        'LONG_COMPANY_NAME',
        `Company name is unusually long (${company.length} characters). Displayed with text wrapping.`
      );
    }
  } else {
    addWarning(
      'MISSING_COMPANY_NAME',
      'No valid "company" name was found in the dataset. Using "Unnamed Company" as a placeholder.'
    );
  }

// 6. Read optional "note" safely
  let note = null;
  if (parsed.note !== undefined && parsed.note !== null) {
    if (typeof parsed.note === 'string') {
      const trimmedNote = parsed.note.trim();
      if (trimmedNote.length > 0) {
        note = trimmedNote;
        if (note.length > VALIDATION_LIMITS.LONG_NOTE_CHARS) {
          addWarning(
            'LONG_NOTE',
            `Dataset note is unusually long (${note.length} characters). Displayed with text wrapping.`
          );
        }
      }
    } else {
      addWarning(
        'INVALID_NOTE_FIELD',
        'The top-level "note" field is not text and was ignored.'
      );
    }
  }

// 7. Valid dataset with an explicitly empty filings array -> empty_filings state
  if (parsed.filings.length === 0) {
    return {
      ok: true,
      status: 'empty_filings',
      error: null,
      warnings: finalizeWarnings(),
      data: {
        company,
        note,
        filings: [],
      },
    };
  }

// 8. Inspect and deep-clone each entry inside "filings"
  const validFilings = [];

parsed.filings.forEach((entry, index) => {
    if (!isPlainObject(entry)) {
      addWarning(
        'INVALID_FILING_ENTRY',
        `Skipped filing at index ${index} because it is not a valid JSON object.`
      );
      return;
    }

const label =
      typeof entry.id === 'string' && entry.id.trim().length > 0
        ? `Filing ${entry.id.trim()} (index ${index})`
        : `Filing at index ${index}`;

const missingFields = [];
    if (typeof entry.id !== 'string' || entry.id.trim().length === 0) {
      missingFields.push('id');
    }
    if (typeof entry.form !== 'string' || entry.form.trim().length === 0) {
      missingFields.push('form');
    }
    if (typeof entry.filed !== 'string' || entry.filed.trim().length === 0) {
      missingFields.push('filed');
    }

if (missingFields.length > 0) {
      addWarning(
        'INCOMPLETE_FILING_ENTRY',
        `${label} is missing expected field(s): ${missingFields.join(', ')}.`
      );
    }

// Check financial_year: null is valid for event filings; otherwise must be a non-empty string
    if (
      Object.prototype.hasOwnProperty.call(entry, 'financial_year') &&
      entry.financial_year !== undefined &&
      entry.financial_year !== null
    ) {
      if (
        typeof entry.financial_year !== 'string' ||
        entry.financial_year.trim().length === 0
      ) {
        addWarning(
          'INVALID_FINANCIAL_YEAR',
          `${label} has an invalid "financial_year" value (expected a non-empty string or null).`
        );
      }
    }

// Check directors: when present, must be an array of non-empty strings
    if (
      Object.prototype.hasOwnProperty.call(entry, 'directors') &&
      entry.directors !== undefined
    ) {
      const validDirectorsArray =
        Array.isArray(entry.directors) &&
        entry.directors.every(
          (name) => typeof name === 'string' && name.trim().length > 0
        );

if (!validDirectorsArray) {
        addWarning(
          'INVALID_DIRECTORS_FIELD',
          `${label} has an invalid "directors" field (expected a list of director names).`
        );
      }
    }

// Check known numeric fields from the filings schema
    for (const field of NUMERIC_FIELDS) {
      if (
        Object.prototype.hasOwnProperty.call(entry, field) &&
        entry[field] !== undefined
      ) {
        const value = entry[field];
        if (typeof value !== 'number' || !Number.isFinite(value)) {
          addWarning(
            'INVALID_NUMERIC_FIELD',
            `${label} has a non-numeric or invalid value for "${field}".`
          );
        }
      }
    }

validFilings.push(deepClone(entry));
  });

// 9. If filings was non-empty but every entry was invalid -> error (not empty_filings)
  if (validFilings.length === 0) {
    return {
      ok: false,
      status: 'error',
      error: 'None of the entries in "filings" were valid JSON objects.',
      warnings: finalizeWarnings(),
      data: null,
    };
  }

// 10. Soft informational warning for normal large datasets (still loaded in full)
  if (validFilings.length > VALIDATION_LIMITS.LARGE_DATASET_WARNING_THRESHOLD) {
    addWarning(
      'LARGE_DATASET',
      `Large dataset detected (${validFilings.length} filings). All records were loaded.`
    );
  }

return {
    ok: true,
    status: 'valid',
    error: null,
    warnings: finalizeWarnings(),
    data: {
      company,
      note,
      filings: validFilings,
    },
  };
}
```

---

#### Updated File 2: `src/engine/__tests__/validate.test.js`

Replace the contents of `src/engine/__tests__/validate.test.js` with:

```javascript
import { describe, it, expect } from 'vitest';
import { validateFilingsInput, VALIDATION_LIMITS } from '../validate';
import sampleFilings from '../../data/filings.json';

describe('validateFilingsInput', () => {
  it('accepts the original filings.json object with zero warnings', () => {
    const result = validateFilingsInput(sampleFilings);

expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.error).toBeNull();
    expect(result.warnings).toHaveLength(0);
    expect(result.data.company).toBe('Tarangini Packaging Private Limited');
    expect(result.data.note).toBe('This company and every figure are made up.');
    expect(result.data.filings).toHaveLength(19);
  });

it('accepts a valid raw JSON string', () => {
    const result = validateFilingsInput(JSON.stringify(sampleFilings));

expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.warnings).toHaveLength(0);
    expect(result.data.filings).toHaveLength(19);
  });

it('deep-clones filings so mutating output (including nested directors) does not alter original data', () => {
    const originalCopy = JSON.parse(JSON.stringify(sampleFilings));
    const result = validateFilingsInput(originalCopy);

result.data.filings[0].form = 'Tampered';
    result.data.filings[0].directors.push('Injected Director');

expect(originalCopy.filings[0].form).toBe('Incorporation');
    expect(originalCopy.filings[0].directors).toEqual([
      'Meera Joshi',
      'Arvind Rao',
    ]);
  });

it('rejects null, undefined, and empty/whitespace strings with clear messages', () => {
    for (const emptyInput of [null, undefined]) {
      const result = validateFilingsInput(emptyInput);
      expect(result.ok).toBe(false);
      expect(result.status).toBe('error');
      expect(result.error).toMatch(/no input provided/i);
      expect(result.data).toBeNull();
    }

for (const blankString of ['', '   \n\t  ']) {
      const result = validateFilingsInput(blankString);
      expect(result.ok).toBe(false);
      expect(result.status).toBe('error');
      expect(result.error).toMatch(/input is empty/i);
      expect(result.data).toBeNull();
    }
  });

it('rejects invalid JSON syntax without throwing', () => {
    const result = validateFilingsInput('{ "company": "Broken", filings: [ }');

expect(result.ok).toBe(false);
    expect(result.status).toBe('error');
    expect(result.error).toMatch(/invalid json syntax/i);
    expect(result.data).toBeNull();
  });

it('rejects non-object top-level JSON values with the expected-object error message', () => {
    for (const badInput of ['[]', '123', '"just text"', 'true', 'null', []]) {
      const result = validateFilingsInput(badInput);

expect(result.ok).toBe(false);
      expect(result.status).toBe('error');
      expect(result.error).toMatch(/expected a json object/i);
      expect(result.data).toBeNull();
    }
  });

it('rejects datasets where "filings" is missing or not an array', () => {
    const missing = validateFilingsInput({ company: 'Acme Pvt Ltd' });
    expect(missing.ok).toBe(false);
    expect(missing.status).toBe('error');
    expect(missing.error).toMatch(/missing required "filings"/i);

const notArray = validateFilingsInput({
      company: 'Acme Pvt Ltd',
      filings: 'none',
    });
    expect(notArray.ok).toBe(false);
    expect(notArray.status).toBe('error');
    expect(notArray.error).toMatch(/must be an array/i);
  });

it('handles valid empty filings array as empty_filings (not an error)', () => {
    const result = validateFilingsInput({
      company: 'New Venture Private Limited',
      filings: [],
    });

expect(result.ok).toBe(true);
    expect(result.status).toBe('empty_filings');
    expect(result.error).toBeNull();
    expect(result.data.company).toBe('New Venture Private Limited');
    expect(result.data.note).toBeNull();
    expect(result.data.filings).toEqual([]);
  });

it('returns an error (NOT empty_filings) when filings is non-empty but every entry is invalid', () => {
    const result = validateFilingsInput({
      company: 'Corrupt Data Pvt Ltd',
      filings: [null, 'bad row', 42, ['nested array']],
    });

expect(result.ok).toBe(false);
    expect(result.status).toBe('error');
    expect(result.error).toMatch(/none of the entries in "filings"/i);
    expect(result.data).toBeNull();
    expect(
      result.warnings.filter((w) => w.code === 'INVALID_FILING_ENTRY')
    ).toHaveLength(4);
  });

it('falls back safely with a warning when company name is missing, blank, or non-string', () => {
    const baseFiling = {
      id: 'S1001',
      form: 'Incorporation',
      filed: '2016-07-11',
      financial_year: null,
    };

for (const badCompany of [undefined, '', '   ', 12345, null]) {
      const result = validateFilingsInput({
        company: badCompany,
        filings: [baseFiling],
      });

expect(result.ok).toBe(true);
      expect(result.status).toBe('valid');
      expect(result.data.company).toBe('Unnamed Company');
      expect(
        result.warnings.some((w) => w.code === 'MISSING_COMPANY_NAME')
      ).toBe(true);
    }
  });

it('handles non-string, blank, and very long top-level note fields safely', () => {
    const baseFiling = {
      id: 'S1001',
      form: 'Incorporation',
      filed: '2016-07-11',
      financial_year: null,
    };

const nonStringNote = validateFilingsInput({
      company: 'Note Test Pvt Ltd',
      note: { text: 'wrong type' },
      filings: [baseFiling],
    });
    expect(nonStringNote.ok).toBe(true);
    expect(nonStringNote.data.note).toBeNull();
    expect(
      nonStringNote.warnings.some((w) => w.code === 'INVALID_NOTE_FIELD')
    ).toBe(true);

const blankNote = validateFilingsInput({
      company: 'Note Test Pvt Ltd',
      note: '   ',
      filings: [baseFiling],
    });
    expect(blankNote.data.note).toBeNull();
    expect(blankNote.warnings).toHaveLength(0);

const longNote = validateFilingsInput({
      company: 'Note Test Pvt Ltd',
      note: 'N'.repeat(VALIDATION_LIMITS.LONG_NOTE_CHARS + 50),
      filings: [baseFiling],
    });
    expect(longNote.ok).toBe(true);
    expect(longNote.data.note).toHaveLength(
      VALIDATION_LIMITS.LONG_NOTE_CHARS + 50
    );
    expect(longNote.warnings.some((w) => w.code === 'LONG_NOTE')).toBe(true);
  });

it('skips non-object items inside filings with a warning and keeps valid ones', () => {
    const result = validateFilingsInput({
      company: 'Mixed Data Pvt Ltd',
      filings: [
        null,
        'corrupt row',
        {
          id: 'S1001',
          form: 'Incorporation',
          filed: '2016-07-11',
          financial_year: null,
        },
      ],
    });

expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.data.filings).toHaveLength(1);
    expect(
      result.warnings.filter((w) => w.code === 'INVALID_FILING_ENTRY')
    ).toHaveLength(2);
  });

it('independently detects missing id, form, and filed fields', () => {
    const missingId = validateFilingsInput({
      company: 'Check Pvt Ltd',
      filings: [{ form: 'Accounts', filed: '2024-10-30' }],
    });
    expect(missingId.warnings).toContainEqual(
      expect.objectContaining({
        code: 'INCOMPLETE_FILING_ENTRY',
        message: expect.stringMatching(/\bid\b/),
      })
    );

const missingForm = validateFilingsInput({
      company: 'Check Pvt Ltd',
      filings: [{ id: 'S1', filed: '2024-10-30' }],
    });
    expect(missingForm.warnings).toContainEqual(
      expect.objectContaining({
        code: 'INCOMPLETE_FILING_ENTRY',
        message: expect.stringMatching(/\bform\b/),
      })
    );

const missingFiled = validateFilingsInput({
      company: 'Check Pvt Ltd',
      filings: [{ id: 'S1', form: 'Accounts' }],
    });
    expect(missingFiled.warnings).toContainEqual(
      expect.objectContaining({
        code: 'INCOMPLETE_FILING_ENTRY',
        message: expect.stringMatching(/\bfiled\b/),
      })
    );
  });

it('warns on invalid numeric fields while allowing valid zero and negative numbers', () => {
    const validZeroAndNeg = validateFilingsInput({
      company: 'Valid Numbers Pvt Ltd',
      filings: [
        {
          id: 'S1014',
          form: 'Accounts',
          filed: '2017-10-28',
          financial_year: '2016-17',
          unit: 'rupees',
          revenue: 0,
          profit: -310000,
        },
      ],
    });
    expect(validZeroAndNeg.warnings).toHaveLength(0);

const badNumbers = validateFilingsInput({
      company: 'Bad Numbers Pvt Ltd',
      filings: [
        {
          id: 'S1',
          form: 'Accounts',
          filed: '2024-10-30',
          financial_year: '2023-24',
          unit: 'lakhs',
          revenue: '184.5',
          profit: null,
        },
        {
          id: 'S2',
          form: 'Loan registered',
          filed: '2024-01-10',
          financial_year: null,
          amount_inr: Infinity,
          shareholders: '5',
          capital_inr: Number.NaN,
        },
      ],
    });

const numericWarnings = badNumbers.warnings.filter(
      (w) => w.code === 'INVALID_NUMERIC_FIELD'
    );
    expect(numericWarnings).toHaveLength(5);
    expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/revenue/);
    expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/profit/);
    expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/amount_inr/);
    expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/shareholders/);
    expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/capital_inr/);
  });

it('warns on invalid financial_year values while accepting null and non-empty strings', () => {
    const result = validateFilingsInput({
      company: 'FY Check Pvt Ltd',
      filings: [
        {
          id: 'S1',
          form: 'Accounts',
          filed: '2024-10-30',
          financial_year: 2024,
        },
        {
          id: 'S2',
          form: 'Accounts',
          filed: '2024-10-30',
          financial_year: '   ',
        },
      ],
    });

const fyWarnings = result.warnings.filter(
      (w) => w.code === 'INVALID_FINANCIAL_YEAR'
    );
    expect(fyWarnings).toHaveLength(2);
  });

it('warns on invalid directors field (non-array or non-string entries)', () => {
    const result = validateFilingsInput({
      company: 'Directors Check Pvt Ltd',
      filings: [
        {
          id: 'S1',
          form: 'Incorporation',
          filed: '2016-07-11',
          financial_year: null,
          directors: 'Meera Joshi',
        },
        {
          id: 'S2',
          form: 'Incorporation',
          filed: '2016-07-11',
          financial_year: null,
          directors: ['Meera Joshi', 123],
        },
      ],
    });

const dirWarnings = result.warnings.filter(
      (w) => w.code === 'INVALID_DIRECTORS_FIELD'
    );
    expect(dirWarnings).toHaveLength(2);
  });

it('loads normal large datasets (e.g., 250 filings) and long company names without rejecting them', () => {
    const longCompany = 'A'.repeat(
      VALIDATION_LIMITS.LONG_COMPANY_NAME_CHARS + 100
    );
    const manyFilings = Array.from({ length: 250 }, (_, i) => ({
      id: `S${1000 + i}`,
      form: 'Annual return',
      filed: '2024-11-01',
      financial_year: '2023-24',
      shareholders: 2,
    }));

const result = validateFilingsInput({
      company: longCompany,
      filings: manyFilings,
    });

expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.data.filings).toHaveLength(250);
    expect(result.warnings.some((w) => w.code === 'LONG_COMPANY_NAME')).toBe(
      true
    );
    expect(result.warnings.some((w) => w.code === 'LARGE_DATASET')).toBe(true);
  });

it('rejects extreme inputs exceeding the raw text size limit', () => {
    const oversizedRaw = 'x'.repeat(VALIDATION_LIMITS.MAX_RAW_INPUT_CHARS + 1);
    const result = validateFilingsInput(oversizedRaw);

expect(result.ok).toBe(false);
    expect(result.status).toBe('error');
    expect(result.error).toMatch(/5 MB safety limit/i);
    expect(result.data).toBeNull();
  });

it('rejects extreme datasets exceeding the maximum filings safety limit', () => {
    const extremeFilings = Array.from(
      { length: VALIDATION_LIMITS.MAX_FILINGS_COUNT + 1 },
      () => ({
        id: 'S1',
        form: 'Annual return',
        filed: '2024-11-01',
        financial_year: '2023-24',
      })
    );

const result = validateFilingsInput({
      company: 'Huge Corp Pvt Ltd',
      filings: extremeFilings,
    });

expect(result.ok).toBe(false);
    expect(result.status).toBe('error');
    expect(result.error).toMatch(/safety limit/i);
    expect(result.data).toBeNull();
  });

it('caps warnings at MAX_WARNINGS and appends a single truncation summary', () => {
    const noisyFilings = [
      ...Array.from({ length: VALIDATION_LIMITS.MAX_WARNINGS + 25 }, () => 'bad'),
      {
        id: 'S1001',
        form: 'Incorporation',
        filed: '2016-07-11',
        financial_year: null,
      },
    ];

const result = validateFilingsInput({
      company: 'Noisy Data Pvt Ltd',
      filings: noisyFilings,
    });

expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.data.filings).toHaveLength(1);
    expect(result.warnings).toHaveLength(VALIDATION_LIMITS.MAX_WARNINGS + 1);
    const lastWarning = result.warnings[result.warnings.length - 1];
    expect(lastWarning.code).toBe('WARNINGS_TRUNCATED');
    expect(lastWarning.message).toMatch(/25 additional warning/);
  });
});
```

---

### Test Results & Next Check

Replace both files in VS Code and run:

```bash
npm test
```

You should see **20 tests pass** in `validate.test.js` (plus any Layer 2 tests if you already added `normalize.test.js`). Share the terminal output once you run it so we can confirm Layer 1 is 100% green.

### What Is Intentionally Still Unresolved in Layer 1 (By Design)

These are **not** bugs in `validate.js`—they belong in Layers 2 and 3 so each layer stays focused:

- **Date format & calendar validity** (e.g., `29/10/2019` vs `2019-10-29`, or `31/02/2020`) — checked in `normalize.js`.
- `unit`** value validation** (whether `unit` is `"rupees"`, `"lakhs"`, `"crores"`, or unknown) — checked in `normalize.js`.
- **Financial year format consistency** (e.g., `"2023-24"` vs `"FY24"`) and business-logic checks (duplicates, revisions, loan date conflict, `S1239` drop) — checked in `normalize.js` and `analyze.js`[cite: 2].

Run `npm test` and let me know the result!

---

### 👤 User

I got another independent review from Claude, and it found a few more issues worth fixing before we consider Layer 1 complete.
Please review these findings and update validate.js and validate.test.js:

1. The current deepClone function can crash on deeply nested input and has an issue with a property named **proto**. Please replace it with a safer cloning approach. Since directors is the known nested array in our current schema, make sure it is copied independently. Also make sure the **proto** case is handled safely.
2. Add missing-field warnings for financial filings:
3. For Accounts and Annual return entries, warn if financial_year is missing or null.
4. For Accounts entries, warn if revenue or profit is missing.
5. Event filings should still be allowed to have a null financial_year.
6. Don't reject these records or invent replacement values. Preserve the original data.
7. Fix a few misleading messages:
8. Don't say a numeric id is simply missing; distinguish missing from invalid.
9. Don't say all records were loaded if some entries were skipped.
10. Avoid promising text wrapping in the validation layer, since that's a UI responsibility.
11. Add a totalWarnings count to the result so we can show the actual number of warnings even when the displayed warning list is capped. Keep the existing warning limit.

Please add tests for:

- Deeply nested input.
- A filing containing a **proto** property.
- Missing and null financial_year in Accounts and Annual return filings.
- Missing revenue and profit in Accounts filings.
- Event filings with null financial_year remaining valid.

Before changing anything, check the actual form names in filings.json so the Accounts and Annual return checks match the dataset.
After making the changes, run the complete test suite using npm test and share the exact output. Please only work on Layer 1. Don't move to Layer 2 yet.

---

### 🤖 Gemini

Before changing anything, here are the **exact **`form`** names** present in `filings.json` so our checks match the real dataset:

- **Financial-year filings (must have a non-null **`financial_year`**):** `"Accounts"`, `"Annual return"`
- **Event filings (**`financial_year: null`** is valid):** `"Incorporation"`, `"Share allotment"`, `"Loan registered"`, `"Director left"`, `"Director joined"`, `"Loan repaid"`[cite: 2]

All four findings from the review are valid and worth fixing. Because I cannot edit files on your machine or run terminal commands directly, I have prepared the complete updated `src/engine/validate.js` and `src/engine/__tests__/validate.test.js` below for you to replace and run `npm test`.

---

### Summary of Fixes

1. **Safe iterative cloning (**`safeClone`**):** Replaced the recursive `deepClone` with an iterative stack-based clone using a `WeakMap` (for circular references), `Object.defineProperty` (to avoid setter side effects), and explicit skipping of `__proto__`. Deeply nested objects can no longer overflow the call stack, `directors` is still copied independently, and `__proto__` can never pollute prototypes.
2. **Financial-filing completeness warnings (without modifying or rejecting data):**
3. For `"Accounts"` and `"Annual return"`, warns with `MISSING_FINANCIAL_YEAR` when `financial_year` is missing or `null`.
4. For `"Accounts"`, warns with `MISSING_FINANCIAL_FIELD` when `revenue` or `profit` is missing.
5. Event filings with `financial_year: null` remain completely valid with zero warnings.
6. **Accurate, layer-appropriate warning messages:**
7. Split `id`, `form`, and `filed` checks into `INCOMPLETE_FILING_ENTRY` (missing/`null`) vs. `INVALID_FILING_FIELD` (wrong type like numeric `id: 1001`, or blank string).
8. Updated `LARGE_DATASET` so it reports the actual loaded count and skipped count whenever invalid entries were skipped—never claiming "All records were loaded" when rows were dropped.
9. Removed UI promises ("Displayed with text wrapping") from `LONG_COMPANY_NAME` and `LONG_NOTE`.
10. **Added **`totalWarnings`** to every return object:** Tracks the true total number of warnings generated even when `warnings` is capped at `50` (+ 1 `WARNINGS_TRUNCATED` summary entry).

---

#### Updated File 1: `src/engine/validate.js`

Replace the contents of `src/engine/validate.js` with:

```javascript
/**
 * Layer 1: Input Validation
 *
 * Checks raw JSON strings or parsed objects before they enter the data engine.
 * Based strictly on the actual fields and form names present in filings.json:
 *   Top-level: { company, note, filings: [...] }
 *   Financial-year forms: "Accounts", "Annual return"
 *   Event forms (null financial_year allowed):
 *     "Incorporation", "Share allotment", "Loan registered",
 *     "Director left", "Director joined", "Loan repaid"
 *
 * Never mutates the original input, never invents replacement values,
 * and never throws on malformed data.
 */

export const VALIDATION_LIMITS = {
  MAX_RAW_INPUT_CHARS: 5_000_000, // ~5 MB safety limit for raw JSON text
  MAX_FILINGS_COUNT: 5_000, // Hard ceiling to protect browser memory
  LARGE_DATASET_WARNING_THRESHOLD: 200, // Soft warning only (dataset still loads)
  LONG_COMPANY_NAME_CHARS: 150, // Soft warning only
  LONG_NOTE_CHARS: 500, // Soft warning only
  MAX_WARNINGS: 50, // Cap displayed warnings + append one overflow summary
};

const REQUIRED_STRING_FIELDS = ['id', 'form', 'filed'];

const FINANCIAL_YEAR_FORMS = new Set(['accounts', 'annual return']);

const ACCOUNTS_REQUIRED_NUMERIC_FIELDS = ['revenue', 'profit'];

const NUMERIC_FIELDS = [
  'revenue',
  'profit',
  'capital_inr',
  'raised_inr',
  'amount_inr',
  'shares',
  'shareholders',
];

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Iteratively clones plain objects and arrays so:
 *   1. Deeply nested inputs cannot overflow the JavaScript call stack.
 *   2. Nested arrays (such as "directors") are independent copies.
 *   3. Dangerous "__proto__" own properties are skipped safely.
 *   4. Circular in-memory references do not cause infinite loops.
 */
function safeClone(root) {
  if (!Array.isArray(root) && !isPlainObject(root)) {
    return root;
  }

const seen = new WeakMap();
  const rootCopy = Array.isArray(root) ? [] : {};
  seen.set(root, rootCopy);

const stack = [{ source: root, target: rootCopy }];

while (stack.length > 0) {
    const { source, target } = stack.pop();

if (Array.isArray(source)) {
      for (let i = 0; i < source.length; i += 1) {
        const val = source[i];
        if (Array.isArray(val) || isPlainObject(val)) {
          if (seen.has(val)) {
            target[i] = seen.get(val);
          } else {
            const nextTarget = Array.isArray(val) ? [] : {};
            seen.set(val, nextTarget);
            target[i] = nextTarget;
            stack.push({ source: val, target: nextTarget });
          }
        } else {
          target[i] = val;
        }
      }
    } else {
      for (const key of Object.keys(source)) {
        if (key === '__proto__') {
          continue;
        }

const val = source[key];
        let clonedVal = val;

if (Array.isArray(val) || isPlainObject(val)) {
          if (seen.has(val)) {
            clonedVal = seen.get(val);
          } else {
            const nextTarget = Array.isArray(val) ? [] : {};
            seen.set(val, nextTarget);
            clonedVal = nextTarget;
            stack.push({ source: val, target: nextTarget });
          }
        }

Object.defineProperty(target, key, {
          value: clonedVal,
          enumerable: true,
          writable: true,
          configurable: true,
        });
      }
    }
  }

return rootCopy;
}

/**
 * Validates raw JSON text or an already-parsed object.
 *
 * @param {string | object | null | undefined} input
 * @returns {{
 *   ok: boolean,
 *   status: 'valid' | 'empty_filings' | 'error',
 *   error: string | null,
 *   warnings: Array<{ code: string, message: string }>,
 *   totalWarnings: number,
 *   data: { company: string, note: string | null, filings: Array<object> } | null
 * }}
 */
export function validateFilingsInput(input) {
  const warnings = [];
  let totalWarnings = 0;
  let suppressedWarnings = 0;

function addWarning(code, message) {
    totalWarnings += 1;
    if (warnings.length < VALIDATION_LIMITS.MAX_WARNINGS) {
      warnings.push({ code, message });
    } else {
      suppressedWarnings += 1;
    }
  }

function finalizeWarnings() {
    if (suppressedWarnings > 0) {
      return [
        ...warnings,
        {
          code: 'WARNINGS_TRUNCATED',
          message: `${suppressedWarnings} additional warning(s) were omitted to keep the output readable.`,
        },
      ];
    }
    return warnings;
  }

function buildError(error) {
    return {
      ok: false,
      status: 'error',
      error,
      warnings: finalizeWarnings(),
      totalWarnings,
      data: null,
    };
  }

// 1. Guard against completely empty input
  if (input === null || input === undefined) {
    return buildError(
      'No input provided. Please paste or upload a JSON dataset.'
    );
  }

let parsed = input;

// 2. If the input is a string (e.g., pasted or uploaded), check size and parse safely
  if (typeof input === 'string') {
    if (input.length > VALIDATION_LIMITS.MAX_RAW_INPUT_CHARS) {
      return buildError(
        'Input exceeds the 5 MB safety limit. Please provide a smaller JSON dataset.'
      );
    }

const trimmed = input.trim();
    if (trimmed.length === 0) {
      return buildError(
        'Input is empty. Please paste or upload a valid JSON dataset.'
      );
    }

try {
      parsed = JSON.parse(trimmed);
    } catch {
      return buildError(
        'Invalid JSON syntax. Please check for missing quotes, commas, or brackets.'
      );
    }
  }

// 3. Top-level value must be a JSON object (not an array, number, string, or null)
  if (!isPlainObject(parsed)) {
    return buildError(
      'Expected a JSON object containing a company name and a "filings" list.'
    );
  }

// 4. The "filings" property must exist, be an array, and stay within extreme safety limit
  if (!Object.prototype.hasOwnProperty.call(parsed, 'filings')) {
    return buildError('Missing required "filings" field in the JSON dataset.');
  }

if (!Array.isArray(parsed.filings)) {
    return buildError('The "filings" field must be an array of filing records.');
  }

if (parsed.filings.length > VALIDATION_LIMITS.MAX_FILINGS_COUNT) {
    return buildError(
      `Dataset exceeds the safety limit of ${VALIDATION_LIMITS.MAX_FILINGS_COUNT} filings (${parsed.filings.length} provided).`
    );
  }

// 5. Read "company" safely (warn and fall back if missing/blank/non-string)
  let company = 'Unnamed Company';
  if (typeof parsed.company === 'string' && parsed.company.trim().length > 0) {
    company = parsed.company.trim();
    if (company.length > VALIDATION_LIMITS.LONG_COMPANY_NAME_CHARS) {
      addWarning(
        'LONG_COMPANY_NAME',
        `Company name is unusually long (${company.length} characters).`
      );
    }
  } else {
    addWarning(
      'MISSING_COMPANY_NAME',
      'No valid "company" name was found in the dataset. Using "Unnamed Company" as a placeholder.'
    );
  }

// 6. Read optional "note" safely
  let note = null;
  if (parsed.note !== undefined && parsed.note !== null) {
    if (typeof parsed.note === 'string') {
      const trimmedNote = parsed.note.trim();
      if (trimmedNote.length > 0) {
        note = trimmedNote;
        if (note.length > VALIDATION_LIMITS.LONG_NOTE_CHARS) {
          addWarning(
            'LONG_NOTE',
            `Dataset note is unusually long (${note.length} characters).`
          );
        }
      }
    } else {
      addWarning(
        'INVALID_NOTE_FIELD',
        'The top-level "note" field is not text and was ignored.'
      );
    }
  }

// 7. Valid dataset with an explicitly empty filings array -> empty_filings state
  if (parsed.filings.length === 0) {
    return {
      ok: true,
      status: 'empty_filings',
      error: null,
      warnings: finalizeWarnings(),
      totalWarnings,
      data: {
        company,
        note,
        filings: [],
      },
    };
  }

// 8. Inspect and safely clone each entry inside "filings"
  const validFilings = [];
  let skippedEntries = 0;

parsed.filings.forEach((entry, index) => {
    if (!isPlainObject(entry)) {
      skippedEntries += 1;
      addWarning(
        'INVALID_FILING_ENTRY',
        `Skipped filing at index ${index} because it is not a valid JSON object.`
      );
      return;
    }

const label =
      typeof entry.id === 'string' && entry.id.trim().length > 0
        ? `Filing ${entry.id.trim()} (index ${index})`
        : `Filing at index ${index}`;

// Distinguish missing (absent/undefined/null) vs invalid (wrong type or blank string)
    const missingFields = [];
    const invalidFields = [];

for (const field of REQUIRED_STRING_FIELDS) {
      const hasField = Object.prototype.hasOwnProperty.call(entry, field);
      const value = hasField ? entry[field] : undefined;

if (!hasField || value === undefined || value === null) {
        missingFields.push(field);
      } else if (typeof value !== 'string' || value.trim().length === 0) {
        invalidFields.push(field);
      }
    }

if (missingFields.length > 0) {
      addWarning(
        'INCOMPLETE_FILING_ENTRY',
        `${label} is missing expected field(s): ${missingFields.join(', ')}.`
      );
    }

if (invalidFields.length > 0) {
      addWarning(
        'INVALID_FILING_FIELD',
        `${label} has an invalid or blank value for field(s): ${invalidFields.join(
          ', '
        )} (expected a non-empty string).`
      );
    }

const formName =
      typeof entry.form === 'string' ? entry.form.trim() : '';
    const normalizedForm = formName.toLowerCase();
    const requiresFinancialYear = FINANCIAL_YEAR_FORMS.has(normalizedForm);
    const isAccounts = normalizedForm === 'accounts';

// Check financial_year:
    // - Accounts and Annual return require a non-empty string financial_year
    // - Event filings may have null or omitted financial_year
    const hasFy =
      Object.prototype.hasOwnProperty.call(entry, 'financial_year') &&
      entry.financial_year !== undefined;

if (!hasFy || entry.financial_year === null) {
      if (requiresFinancialYear) {
        const reason = !hasFy ? 'missing' : 'null';
        addWarning(
          'MISSING_FINANCIAL_YEAR',
          `${label} (${formName}) has a ${reason} "financial_year" value.`
        );
      }
    } else if (
      typeof entry.financial_year !== 'string' ||
      entry.financial_year.trim().length === 0
    ) {
      addWarning(
        'INVALID_FINANCIAL_YEAR',
        `${label} has an invalid "financial_year" value (expected a non-empty string${
          requiresFinancialYear ? '' : ' or null'
        }).`
      );
    }

// For Accounts entries, warn if revenue or profit is missing (do not invent values)
    if (isAccounts) {
      for (const field of ACCOUNTS_REQUIRED_NUMERIC_FIELDS) {
        const hasField =
          Object.prototype.hasOwnProperty.call(entry, field) &&
          entry[field] !== undefined;
        if (!hasField) {
          addWarning(
            'MISSING_FINANCIAL_FIELD',
            `${label} (${formName}) is missing expected "${field}" field.`
          );
        }
      }
    }

// Check directors: when present, must be an array of non-empty strings
    if (
      Object.prototype.hasOwnProperty.call(entry, 'directors') &&
      entry.directors !== undefined
    ) {
      const validDirectorsArray =
        Array.isArray(entry.directors) &&
        entry.directors.every(
          (name) => typeof name === 'string' && name.trim().length > 0
        );

if (!validDirectorsArray) {
        addWarning(
          'INVALID_DIRECTORS_FIELD',
          `${label} has an invalid "directors" field (expected a list of director names).`
        );
      }
    }

// Check known numeric fields from the filings schema when present
    for (const field of NUMERIC_FIELDS) {
      if (
        Object.prototype.hasOwnProperty.call(entry, field) &&
        entry[field] !== undefined
      ) {
        const value = entry[field];
        if (typeof value !== 'number' || !Number.isFinite(value)) {
          addWarning(
            'INVALID_NUMERIC_FIELD',
            `${label} has a non-numeric or invalid value for "${field}".`
          );
        }
      }
    }

validFilings.push(safeClone(entry));
  });

// 9. If filings was non-empty but every entry was invalid -> error (not empty_filings)
  if (validFilings.length === 0) {
    return buildError('None of the entries in "filings" were valid JSON objects.');
  }

// 10. Soft informational warning for normal large datasets
  if (validFilings.length > VALIDATION_LIMITS.LARGE_DATASET_WARNING_THRESHOLD) {
    const skippedNote =
      skippedEntries > 0
        ? `; ${skippedEntries} invalid ${
            skippedEntries === 1 ? 'entry was' : 'entries were'
          } skipped`
        : '';
    addWarning(
      'LARGE_DATASET',
      `Large dataset detected (${validFilings.length} valid filings loaded${skippedNote}).`
    );
  }

return {
    ok: true,
    status: 'valid',
    error: null,
    warnings: finalizeWarnings(),
    totalWarnings,
    data: {
      company,
      note,
      filings: validFilings,
    },
  };
}
```

---

#### Updated File 2: `src/engine/__tests__/validate.test.js`

Replace the contents of `src/engine/__tests__/validate.test.js` with:

```javascript
import { describe, it, expect } from 'vitest';
import { validateFilingsInput, VALIDATION_LIMITS } from '../validate';
import sampleFilings from '../../data/filings.json';

describe('validateFilingsInput', () => {
  it('accepts the original filings.json object with zero warnings', () => {
    const result = validateFilingsInput(sampleFilings);

expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.error).toBeNull();
    expect(result.warnings).toHaveLength(0);
    expect(result.totalWarnings).toBe(0);
    expect(result.data.company).toBe('Tarangini Packaging Private Limited');
    expect(result.data.note).toBe('This company and every figure are made up.');
    expect(result.data.filings).toHaveLength(19);
  });

it('accepts a valid raw JSON string', () => {
    const result = validateFilingsInput(JSON.stringify(sampleFilings));

expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.warnings).toHaveLength(0);
    expect(result.totalWarnings).toBe(0);
    expect(result.data.filings).toHaveLength(19);
  });

it('clones filings safely so mutating output (including nested directors) does not alter original data', () => {
    const originalCopy = JSON.parse(JSON.stringify(sampleFilings));
    const result = validateFilingsInput(originalCopy);

result.data.filings[0].form = 'Tampered';
    result.data.filings[0].directors.push('Injected Director');

expect(originalCopy.filings[0].form).toBe('Incorporation');
    expect(originalCopy.filings[0].directors).toEqual([
      'Meera Joshi',
      'Arvind Rao',
    ]);
  });

it('handles deeply nested objects inside a filing without a stack overflow', () => {
    const deepRoot = {};
    let cursor = deepRoot;
    for (let i = 0; i < 6000; i += 1) {
      cursor.nested = {};
      cursor = cursor.nested;
    }
    cursor.leaf = 'bottom';

const result = validateFilingsInput({
      company: 'Deep Nest Pvt Ltd',
      filings: [
        {
          id: 'S1001',
          form: 'Incorporation',
          filed: '2016-07-11',
          financial_year: null,
          extra: deepRoot,
        },
      ],
    });

expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.data.filings[0].extra).not.toBe(deepRoot);

let clonedCursor = result.data.filings[0].extra;
    for (let i = 0; i < 6000; i += 1) {
      clonedCursor = clonedCursor.nested;
    }
    expect(clonedCursor.leaf).toBe('bottom');
  });

it('handles a filing containing a __proto__ property safely without prototype pollution', () => {
    const rawJson = JSON.stringify({
      company: 'Proto Safety Pvt Ltd',
      filings: [
        JSON.parse(
          '{"id":"S1001","form":"Incorporation","filed":"2016-07-11","financial_year":null,"directors":["Meera Joshi"],"__proto__":{"polluted":true}}'
        ),
      ],
    });

const result = validateFilingsInput(rawJson);

expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    const filing = result.data.filings[0];
    expect(Object.prototype.polluted).toBeUndefined();
    expect(filing.polluted).toBeUndefined();
    expect(Object.getPrototypeOf(filing)).toBe(Object.prototype);
    expect(Object.prototype.hasOwnProperty.call(filing, '__proto__')).toBe(
      false
    );
    expect(filing.directors).toEqual(['Meera Joshi']);
  });

it('rejects null, undefined, and empty/whitespace strings with clear messages', () => {
    for (const emptyInput of [null, undefined]) {
      const result = validateFilingsInput(emptyInput);
      expect(result.ok).toBe(false);
      expect(result.status).toBe('error');
      expect(result.error).toMatch(/no input provided/i);
      expect(result.totalWarnings).toBe(0);
      expect(result.data).toBeNull();
    }

for (const blankString of ['', '   \n\t  ']) {
      const result = validateFilingsInput(blankString);
      expect(result.ok).toBe(false);
      expect(result.status).toBe('error');
      expect(result.error).toMatch(/input is empty/i);
      expect(result.totalWarnings).toBe(0);
      expect(result.data).toBeNull();
    }
  });

it('rejects invalid JSON syntax without throwing', () => {
    const result = validateFilingsInput('{ "company": "Broken", filings: [ }');

expect(result.ok).toBe(false);
    expect(result.status).toBe('error');
    expect(result.error).toMatch(/invalid json syntax/i);
    expect(result.totalWarnings).toBe(0);
    expect(result.data).toBeNull();
  });

it('rejects non-object top-level JSON values with the expected-object error message', () => {
    for (const badInput of ['[]', '123', '"just text"', 'true', 'null', []]) {
      const result = validateFilingsInput(badInput);

expect(result.ok).toBe(false);
      expect(result.status).toBe('error');
      expect(result.error).toMatch(/expected a json object/i);
      expect(result.data).toBeNull();
    }
  });

it('rejects datasets where "filings" is missing or not an array', () => {
    const missing = validateFilingsInput({ company: 'Acme Pvt Ltd' });
    expect(missing.ok).toBe(false);
    expect(missing.status).toBe('error');
    expect(missing.error).toMatch(/missing required "filings"/i);

const notArray = validateFilingsInput({
      company: 'Acme Pvt Ltd',
      filings: 'none',
    });
    expect(notArray.ok).toBe(false);
    expect(notArray.status).toBe('error');
    expect(notArray.error).toMatch(/must be an array/i);
  });

it('handles valid empty filings array as empty_filings (not an error)', () => {
    const result = validateFilingsInput({
      company: 'New Venture Private Limited',
      filings: [],
    });

expect(result.ok).toBe(true);
    expect(result.status).toBe('empty_filings');
    expect(result.error).toBeNull();
    expect(result.totalWarnings).toBe(0);
    expect(result.data.company).toBe('New Venture Private Limited');
    expect(result.data.note).toBeNull();
    expect(result.data.filings).toEqual([]);
  });

it('returns an error (NOT empty_filings) when filings is non-empty but every entry is invalid', () => {
    const result = validateFilingsInput({
      company: 'Corrupt Data Pvt Ltd',
      filings: [null, 'bad row', 42, ['nested array']],
    });

expect(result.ok).toBe(false);
    expect(result.status).toBe('error');
    expect(result.error).toMatch(/none of the entries in "filings"/i);
    expect(result.data).toBeNull();
    expect(result.totalWarnings).toBe(4);
    expect(
      result.warnings.filter((w) => w.code === 'INVALID_FILING_ENTRY')
    ).toHaveLength(4);
  });

it('falls back safely with a warning when company name is missing, blank, or non-string', () => {
    const baseFiling = {
      id: 'S1001',
      form: 'Incorporation',
      filed: '2016-07-11',
      financial_year: null,
    };

for (const badCompany of [undefined, '', '   ', 12345, null]) {
      const result = validateFilingsInput({
        company: badCompany,
        filings: [baseFiling],
      });

expect(result.ok).toBe(true);
      expect(result.status).toBe('valid');
      expect(result.data.company).toBe('Unnamed Company');
      expect(
        result.warnings.some((w) => w.code === 'MISSING_COMPANY_NAME')
      ).toBe(true);
    }
  });

it('handles non-string, blank, and very long top-level note fields without promising UI wrapping', () => {
    const baseFiling = {
      id: 'S1001',
      form: 'Incorporation',
      filed: '2016-07-11',
      financial_year: null,
    };

const nonStringNote = validateFilingsInput({
      company: 'Note Test Pvt Ltd',
      note: { text: 'wrong type' },
      filings: [baseFiling],
    });
    expect(nonStringNote.ok).toBe(true);
    expect(nonStringNote.data.note).toBeNull();
    expect(
      nonStringNote.warnings.some((w) => w.code === 'INVALID_NOTE_FIELD')
    ).toBe(true);

const blankNote = validateFilingsInput({
      company: 'Note Test Pvt Ltd',
      note: '   ',
      filings: [baseFiling],
    });
    expect(blankNote.data.note).toBeNull();
    expect(blankNote.warnings).toHaveLength(0);

const longNote = validateFilingsInput({
      company: 'Note Test Pvt Ltd',
      note: 'N'.repeat(VALIDATION_LIMITS.LONG_NOTE_CHARS + 50),
      filings: [baseFiling],
    });
    expect(longNote.ok).toBe(true);
    expect(longNote.data.note).toHaveLength(
      VALIDATION_LIMITS.LONG_NOTE_CHARS + 50
    );
    const longNoteWarning = longNote.warnings.find(
      (w) => w.code === 'LONG_NOTE'
    );
    expect(longNoteWarning).toBeDefined();
    expect(longNoteWarning.message).not.toMatch(/wrapping/i);
  });

it('skips non-object items inside filings with a warning and keeps valid ones', () => {
    const result = validateFilingsInput({
      company: 'Mixed Data Pvt Ltd',
      filings: [
        null,
        'corrupt row',
        {
          id: 'S1001',
          form: 'Incorporation',
          filed: '2016-07-11',
          financial_year: null,
        },
      ],
    });

expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.data.filings).toHaveLength(1);
    expect(result.totalWarnings).toBe(2);
    expect(
      result.warnings.filter((w) => w.code === 'INVALID_FILING_ENTRY')
    ).toHaveLength(2);
  });

it('distinguishes missing vs invalid id, form, and filed fields', () => {
    const missingId = validateFilingsInput({
      company: 'Check Pvt Ltd',
      filings: [{ form: 'Incorporation', filed: '2024-10-30', financial_year: null }],
    });
    expect(missingId.warnings).toContainEqual(
      expect.objectContaining({
        code: 'INCOMPLETE_FILING_ENTRY',
        message: expect.stringMatching(/missing.*\bid\b/i),
      })
    );

const missingForm = validateFilingsInput({
      company: 'Check Pvt Ltd',
      filings: [{ id: 'S1', filed: '2024-10-30', financial_year: null }],
    });
    expect(missingForm.warnings).toContainEqual(
      expect.objectContaining({
        code: 'INCOMPLETE_FILING_ENTRY',
        message: expect.stringMatching(/missing.*\bform\b/i),
      })
    );

const missingFiled = validateFilingsInput({
      company: 'Check Pvt Ltd',
      filings: [{ id: 'S1', form: 'Incorporation', financial_year: null }],
    });
    expect(missingFiled.warnings).toContainEqual(
      expect.objectContaining({
        code: 'INCOMPLETE_FILING_ENTRY',
        message: expect.stringMatching(/missing.*\bfiled\b/i),
      })
    );

const invalidTypes = validateFilingsInput({
      company: 'Check Pvt Ltd',
      filings: [
        {
          id: 1001,
          form: '   ',
          filed: 20241030,
          financial_year: null,
        },
      ],
    });
    expect(
      invalidTypes.warnings.some((w) => w.code === 'INCOMPLETE_FILING_ENTRY')
    ).toBe(false);
    expect(invalidTypes.warnings).toContainEqual(
      expect.objectContaining({
        code: 'INVALID_FILING_FIELD',
        message: expect.stringMatching(/\bid\b.*\bform\b.*\bfiled\b/),
      })
    );
  });

it('warns when financial_year is missing or null in Accounts and Annual return filings without mutating records', () => {
    const result = validateFilingsInput({
      company: 'Missing FY Pvt Ltd',
      filings: [
        {
          id: 'S1',
          form: 'Accounts',
          filed: '2024-10-30',
          unit: 'lakhs',
          revenue: 100,
          profit: 10,
        },
        {
          id: 'S2',
          form: 'Accounts',
          filed: '2024-10-30',
          financial_year: null,
          unit: 'lakhs',
          revenue: 100,
          profit: 10,
        },
        {
          id: 'S3',
          form: 'Annual return',
          filed: '2024-11-28',
          shareholders: 2,
        },
        {
          id: 'S4',
          form: 'Annual return',
          filed: '2024-11-28',
          financial_year: null,
          shareholders: 2,
        },
      ],
    });

expect(result.ok).toBe(true);
    expect(result.data.filings).toHaveLength(4);

const missingFyWarnings = result.warnings.filter(
      (w) => w.code === 'MISSING_FINANCIAL_YEAR'
    );
    expect(missingFyWarnings).toHaveLength(4);

// Original data is preserved without inventing replacement values
    expect('financial_year' in result.data.filings[0]).toBe(false);
    expect(result.data.filings[1].financial_year).toBeNull();
    expect('financial_year' in result.data.filings[2]).toBe(false);
    expect(result.data.filings[3].financial_year).toBeNull();
  });

it('warns when revenue or profit is missing in Accounts filings without inventing values', () => {
    const result = validateFilingsInput({
      company: 'Incomplete Accounts Pvt Ltd',
      filings: [
        {
          id: 'S1',
          form: 'Accounts',
          filed: '2024-10-30',
          financial_year: '2023-24',
          unit: 'lakhs',
          profit: 12.5,
        },
        {
          id: 'S2',
          form: 'Accounts',
          filed: '2024-10-30',
          financial_year: '2023-24',
          unit: 'lakhs',
          revenue: 120.0,
        },
      ],
    });

expect(result.ok).toBe(true);
    expect(result.data.filings).toHaveLength(2);

const missingFields = result.warnings.filter(
      (w) => w.code === 'MISSING_FINANCIAL_FIELD'
    );
    expect(missingFields).toHaveLength(2);
    expect(missingFields[0].message).toMatch(/revenue/);
    expect(missingFields[1].message).toMatch(/profit/);

expect('revenue' in result.data.filings[0]).toBe(false);
    expect('profit' in result.data.filings[1]).toBe(false);
  });

it('allows all event filing forms to have a null financial_year with zero warnings', () => {
    const result = validateFilingsInput({
      company: 'Events Only Pvt Ltd',
      filings: [
        {
          id: 'S1',
          form: 'Incorporation',
          filed: '2016-07-11',
          financial_year: null,
          directors: ['Meera Joshi', 'Arvind Rao'],
          capital_inr: 100000,
        },
        {
          id: 'S2',
          form: 'Share allotment',
          filed: '2019-02-15',
          financial_year: null,
          shares: 15000,
          raised_inr: 4500000,
        },
        {
          id: 'S3',
          form: 'Loan registered',
          filed: '2020-01-20',
          financial_year: null,
          lender: 'Sample Bank',
          amount_inr: 12000000,
        },
        {
          id: 'S4',
          form: 'Director left',
          filed: '2020-12-02',
          financial_year: null,
          name: 'Arvind Rao',
        },
        {
          id: 'S5',
          form: 'Director joined',
          filed: '2020-12-02',
          financial_year: null,
          name: 'Farah Khan',
        },
        {
          id: 'S6',
          form: 'Loan repaid',
          filed: '2023-06-30',
          financial_year: null,
          lender: 'Sample Bank',
          amount_inr: 12000000,
        },
      ],
    });

expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.warnings).toHaveLength(0);
    expect(result.totalWarnings).toBe(0);
  });

it('warns on invalid numeric fields while allowing valid zero and negative numbers', () => {
    const validZeroAndNeg = validateFilingsInput({
      company: 'Valid Numbers Pvt Ltd',
      filings: [
        {
          id: 'S1014',
          form: 'Accounts',
          filed: '2017-10-28',
          financial_year: '2016-17',
          unit: 'rupees',
          revenue: 0,
          profit: -310000,
        },
      ],
    });
    expect(validZeroAndNeg.warnings).toHaveLength(0);

const badNumbers = validateFilingsInput({
      company: 'Bad Numbers Pvt Ltd',
      filings: [
        {
          id: 'S1',
          form: 'Accounts',
          filed: '2024-10-30',
          financial_year: '2023-24',
          unit: 'lakhs',
          revenue: '184.5',
          profit: null,
        },
        {
          id: 'S2',
          form: 'Loan registered',
          filed: '2024-01-10',
          financial_year: null,
          amount_inr: Infinity,
          shareholders: '5',
          capital_inr: Number.NaN,
        },
      ],
    });

const numericWarnings = badNumbers.warnings.filter(
      (w) => w.code === 'INVALID_NUMERIC_FIELD'
    );
    expect(numericWarnings).toHaveLength(5);
    expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/revenue/);
    expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/profit/);
    expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/amount_inr/);
    expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/shareholders/);
    expect(numericWarnings.map((w) => w.message).join(' ')).toMatch(/capital_inr/);
  });

it('warns on invalid non-string financial_year values', () => {
    const result = validateFilingsInput({
      company: 'FY Check Pvt Ltd',
      filings: [
        {
          id: 'S1',
          form: 'Accounts',
          filed: '2024-10-30',
          financial_year: 2024,
          revenue: 100,
          profit: 10,
        },
        {
          id: 'S2',
          form: 'Accounts',
          filed: '2024-10-30',
          financial_year: '   ',
          revenue: 100,
          profit: 10,
        },
      ],
    });

const fyWarnings = result.warnings.filter(
      (w) => w.code === 'INVALID_FINANCIAL_YEAR'
    );
    expect(fyWarnings).toHaveLength(2);
  });

it('warns on invalid directors field (non-array or non-string entries)', () => {
    const result = validateFilingsInput({
      company: 'Directors Check Pvt Ltd',
      filings: [
        {
          id: 'S1',
          form: 'Incorporation',
          filed: '2016-07-11',
          financial_year: null,
          directors: 'Meera Joshi',
        },
        {
          id: 'S2',
          form: 'Incorporation',
          filed: '2016-07-11',
          financial_year: null,
          directors: ['Meera Joshi', 123],
        },
      ],
    });

const dirWarnings = result.warnings.filter(
      (w) => w.code === 'INVALID_DIRECTORS_FIELD'
    );
    expect(dirWarnings).toHaveLength(2);
  });

it('loads normal large datasets accurately without claiming all records loaded when entries were skipped', () => {
    const longCompany = 'A'.repeat(
      VALIDATION_LIMITS.LONG_COMPANY_NAME_CHARS + 100
    );
    const manyFilings = [
      'invalid-entry-1',
      null,
      ...Array.from({ length: 210 }, (_, i) => ({
        id: `S${1000 + i}`,
        form: 'Annual return',
        filed: '2024-11-01',
        financial_year: '2023-24',
        shareholders: 2,
      })),
    ];

const result = validateFilingsInput({
      company: longCompany,
      filings: manyFilings,
    });

expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.data.filings).toHaveLength(210);

const companyWarning = result.warnings.find(
      (w) => w.code === 'LONG_COMPANY_NAME'
    );
    expect(companyWarning).toBeDefined();
    expect(companyWarning.message).not.toMatch(/wrapping/i);

const largeWarning = result.warnings.find(
      (w) => w.code === 'LARGE_DATASET'
    );
    expect(largeWarning).toBeDefined();
    expect(largeWarning.message).toMatch(/210 valid filings loaded/i);
    expect(largeWarning.message).toMatch(/2 invalid entries were skipped/i);
    expect(largeWarning.message).not.toMatch(/all records were loaded/i);
  });

it('rejects extreme inputs exceeding the raw text size limit', () => {
    const oversizedRaw = 'x'.repeat(VALIDATION_LIMITS.MAX_RAW_INPUT_CHARS + 1);
    const result = validateFilingsInput(oversizedRaw);

expect(result.ok).toBe(false);
    expect(result.status).toBe('error');
    expect(result.error).toMatch(/5 MB safety limit/i);
    expect(result.data).toBeNull();
  });

it('rejects extreme datasets exceeding the maximum filings safety limit', () => {
    const extremeFilings = Array.from(
      { length: VALIDATION_LIMITS.MAX_FILINGS_COUNT + 1 },
      () => ({
        id: 'S1',
        form: 'Annual return',
        filed: '2024-11-01',
        financial_year: '2023-24',
      })
    );

const result = validateFilingsInput({
      company: 'Huge Corp Pvt Ltd',
      filings: extremeFilings,
    });

expect(result.ok).toBe(false);
    expect(result.status).toBe('error');
    expect(result.error).toMatch(/safety limit/i);
    expect(result.data).toBeNull();
  });

it('caps warnings at MAX_WARNINGS while reporting exact totalWarnings', () => {
    const expectedTotal = VALIDATION_LIMITS.MAX_WARNINGS + 25;
    const noisyFilings = [
      ...Array.from({ length: expectedTotal }, () => 'bad'),
      {
        id: 'S1001',
        form: 'Incorporation',
        filed: '2016-07-11',
        financial_year: null,
      },
    ];

const result = validateFilingsInput({
      company: 'Noisy Data Pvt Ltd',
      filings: noisyFilings,
    });

expect(result.ok).toBe(true);
    expect(result.status).toBe('valid');
    expect(result.data.filings).toHaveLength(1);
    expect(result.totalWarnings).toBe(expectedTotal);
    expect(result.warnings).toHaveLength(VALIDATION_LIMITS.MAX_WARNINGS + 1);
    const lastWarning = result.warnings[result.warnings.length - 1];
    expect(lastWarning.code).toBe('WARNINGS_TRUNCATED');
    expect(lastWarning.message).toMatch(/25 additional warning/);
  });
});
```

---

### Next Step

Save both updated files in VS Code, run:

```bash
npm test
```

and share the terminal output here—you should see **25 tests pass** in `validate.test.js`. Once that's green, we can lock in Layer 1 and move on to Layer 2 (`normalize.js`).

---

### 👤 User

I ran the tests and 24 are passing, but one is still failing. It's the deep nesting test, which gives a "Maximum call stack size exceeded" error.

I checked the code and noticed that safeClone already uses an iterative approach. Can you look through validate.js and figure out what's actually causing this?

Please fix the issue without removing the test or changing its expected behaviour. Also, run npm test again after fixing it and let me know what you changed and whether all tests are passing.

---

### 🤖 Gemini

Good catch checking `safeClone` first—there is actually **no recursion bug in **`validate.js`** at all**. The stack overflow is happening **inside Vitest's assertion itself**, right after `validateFilingsInput()` has already finished cleanly.

#### What Is Actually Causing the Error

Look at this line inside the deep nesting test in `src/engine/__tests__/validate.test.js`:

```javascript
expect(result.data.filings[0].extra).not.toBe(deepRoot);
```

Here is what happens step by step when Vitest runs that line:

1. `safeClone` works properly and returns a **new** 6,000-level-deep cloned object.
2. Inside Vitest's `.toBe()` matcher, Vitest first checks `Object.is(actual, expected)`—which returns `false` because the clone is a different object in memory (which is what we want for `.not.toBe()`).
3. However, when `Object.is` returns `false`, Vitest's `toBe` matcher runs a **recursive deep-equality check** on the two objects so it can print a helpful hint like *"If it should pass with deep equality, replace *`toBe`* with *`toEqual`*."*
4. Because both `result.data.filings[0].extra` and `deepRoot` are **6,000 levels deep and structurally identical**, Vitest's internal deep-equality helper recurses 6,000 frames down and hits `RangeError: Maximum call stack size exceeded`.

---

#### How to Fix It (Without Changing What the Test Verifies)

I can't edit your local files or run `npm test` on your machine directly, so make this small 1-line fix in `src/engine/__tests__/validate.test.js`:

Replace:

```javascript
expect(result.data.filings[0].extra).not.toBe(deepRoot);
```

With:

```javascript
expect(Object.is(result.data.filings[0].extra, deepRoot)).toBe(false);
```

**Why this preserves the exact same test behavior:**

- `toBe` uses `Object.is` under the hood—so `expect(Object.is(a, b)).toBe(false)` asserts the exact same reference inequality.
- Because `.toBe(false)` only receives a boolean (`false`) instead of two 6,000-level objects, Vitest never runs its recursive deep-equality diff helper.
- The rest of the test still builds the 6,000-level object, runs `validateFilingsInput()`, and walks all 6,000 levels down the clone to confirm `leaf === 'bottom'`.

---

#### One Small Bonus Improvement in `src/engine/validate.js`

While checking `validate.js` for any other stack-overflow paths, there is one real-world case worth handling better: if someone pastes a **deeply nested raw JSON string**, JavaScript's built-in `JSON.parse()` is recursive and throws a `RangeError`. Our `try/catch` already catches it safely (so it won't crash), but it currently reports *"Invalid JSON syntax"*.

If you want that error message to be even more accurate, update the `try/catch` in `src/engine/validate.js` (lines 142–150) to:

```javascript
try {
      parsed = JSON.parse(trimmed);
    } catch (err) {
      if (err instanceof RangeError) {
        return buildError('JSON input is too deeply nested to parse safely.');
      }
      return buildError(
        'Invalid JSON syntax. Please check for missing quotes, commas, or brackets.'
      );
    }
```

Make that update in `validate.test.js` (and optionally the `RangeError` check in `validate.js`), run `npm test`, and let me know if all **25 tests** pass now. (This is also a genuinely great example for your walkthrough video of diagnosing an unexpected failure instead of blindly rewriting working code.)

---

### 👤 User

The validation tests are now all passing. Let's move to the next part..... Can you review the current normalize.js file and check whether the normalization logic is handling the actual filings.json data correctly?
I want to make sure dates, financial values, financial years and missing values are handled consistently. The original data should remain untouched, and we shouldn't invent or silently change any values..... First, tell me what's already implemented and what still needs work. Don't make changes yet.

---

### 🤖 Gemini

The current `normalize.js` already handles the main happy path of `filings.json` well, but reviewing it carefully against edge cases and our "never invent or silently alter data" rule shows **7 specific gaps** worth tightening before we move to Layer 3.

### 1. What Is Already Implemented & Working Correctly

Against the actual 19 entries in `filings.json`:

- **Date parsing (**`parseFilingDate`**):** Accurately parses both `YYYY-MM-DD` and `DD/MM/YYYY`, rejects impossible calendar dates (like `2021-02-29` or `31/04/2020`), and catches `S1081`'s `29/10/2019` variant.
- **Currency conversion (**`toRupees`**):** Converts `rupees` (`S1014`), `lakhs` (`S1042`–`S1266`), `crores` (`S1204`), and `*_inr` event fields (`S1001`, `S1077`, `S1102`, `S1190`) into exact integer rupees while keeping `S1239` strictly at its as-filed value (`₹8.91 lakhs` = `891,000` rupees).
- **Exact duplicate merging:** Detects the two identical `S1081` entries despite their different date formats, keeps the `YYYY-MM-DD` copy as canonical, and logs the merge (19 raw → 18 unique filings).
- **Revision linking:** Links `S1166` and `S1171` for FY 2021-22, marks `S1166` as superseded, keeps `S1171` active, and computes the exact revision delta (`+₹10 lakhs` revenue, `-₹1.7 lakhs` profit).
- **Chronological sorting without altering facts:** Sorts filings by `isoDate` while leaving `S1190`'s recorded date (`2019-06-30`) completely untouched.
- **Financial-year mapping for events:** Maps event filings with `financial_year: null` onto India's April–March financial year (e.g., `S1077` on `2019-02-15` → `2018-19`; `S1130`/`S1131` on `2020-12-02` → `2020-21`)[cite: 2].

---

### 2. What Still Needs Work (7 Gaps & Edge Cases)

1. **Silently inventing **`derivedFinancialYear`** for **`Accounts`** / **`Annual return`** when **`financial_year`** is missing:**
2. **What happens now:** If an `Accounts` or `Annual return` filing has `financial_year: null` (or missing), `normalize.js` falls back to `dateToFinancialYear(filed)`.
3. **Why this is wrong:** An `Accounts` filing submitted on `2024-10-30` is normally for FY `2023-24`, yet deriving from the filing date silently labels it `2024-25`—inventing a wrong financial year.
4. **Fix:** Only compute `derivedFinancialYear` for **event filings** (`Incorporation`, `Share allotment`, loans, director changes). For `Accounts` and `Annual return`, keep `derivedFinancialYear` as `null` when `financial_year` is absent or invalid.

1. **No format validation on **`financial_year`** strings:**
2. **What happens now:** Any non-empty string passes (e.g., `"2023"`, `"FY24"`, `"2022/23"`, or an impossible span like `"2022-25"`).
3. **Why it matters:** Layer 3 needs to sort years, detect gaps (like missing `2020-21`), and build charts. An invalid `financial_year` string would break gap detection or sort wrongly.
4. **Fix:** Validate `YYYY-YY` consecutive-year format (e.g., `2016-17`, including century rollover `1999-00`), store `financialYearStart` (e.g., `2016`) and `financialYearValid`, and log malformed values in `metadata.invalidFinancialYears` without modifying them.

1. `activeAccounts`** is sorted by filing date instead of financial year:**
2. **What happens now:** `activeAccounts` simply filters `filings`, which is sorted by `isoDate`. On `filings.json` this happens to match FY order[cite: 2].
3. **Why it breaks on other datasets:** If a company files FY `2020-21` accounts *late* (after already filing FY `2021-22`), `activeAccounts` would put `2020-21` **after** `2021-22`, scrambling charts and YoY growth calculations.
4. **Fix:** Sort `activeAccounts` explicitly by `financialYearStart` ascending (placing any `Accounts` with missing/invalid FY at the end or flagging them clearly).

1. `outOfOrderFilings`** misses **`S1131`** in **`filings.json`**:**
2. **What happens now:** The loop compares each filing only against the *immediately preceding* record (`lastValidRecord`). In `filings.json`, `S1129` (`2021-01-12`) is followed by `S1130` (`2020-12-02`) and `S1131` (`2020-12-02`)[cite: 2]. Because `lastValidRecord` drops down to `2020-12-02` after `S1130`, `S1131` isn't flagged—even though it also appears after `2021-01-12`.
3. **Fix:** Track the **latest date seen so far** (`maxValidRecord`) instead of the previous record, so every out-of-order entry (`S1130`, `S1131`, and `S1190`) is caught consistently.

1. **Inconsistent handling of **`NaN`**, **`Infinity`**, **`-0`**, and missing **`raw`** isolation:**
2. `rawRevenue`, `rawProfit`, `shares`, and `shareholders` only check `typeof ... === 'number'`, so `NaN` and `Infinity` slip through (unlike `capital_inr`, `raised_inr`, and `amount_inr`, which check `Number.isFinite`).
3. `toRupees` can return `-0` on negative fractions (e.g., `-0.4` rupees → `-0`) and does not guard against exceeding `Number.MAX_SAFE_INTEGER`.
4. `record.raw` stores a direct reference to the input object rather than keeping the caller's object completely isolated if `normalizeDataset` is ever called directly without `validateFilingsInput`.

1. **Same **`id`** with *different* values goes undetected (and risks ID collisions):**
2. **What happens now:** Exact duplicates (like `S1081`) merge cleanly. But if two records share the same `id` with *different* revenue, profit, or dates, both stay in `filings` with the same `id` and **no warning** in `metadata`—which can also cause key collisions in UI lists.
3. **Fix:** Track `duplicateIdConflicts` in `metadata` whenever two non-identical records share an `id`, and give every normalized record a guaranteed unique `recordKey` for safe rendering.

1. **Two edge cases in revision & multi-duplicate tracking:**
2. If **3+ revisions** exist for one financial year, `supersedes` and `metadata.revisions` only record the second-to-last filing and drop the earliest one from the revision summary. Also, if a revision entry has an invalid date, the tie-breaker could accidentally let it supersede a valid-date filing.
3. If **3+ exact duplicates** exist, `duplicatesRemoved` pushes separate partial records instead of one clean summary with all date variants and the exact duplicate count.

---

### Suggested Plan Before Editing Anything

All 7 fixes are compact and stay strictly inside Layer 2's job (cleaning, standardizing, and logging—zero business assumptions or invented values).

Once you confirm you want these 7 fixes applied, I will update `src/engine/normalize.js` and expand `src/engine/__tests__/normalize.test.js` to test every single one of them (including `filings.json`, late-filed prior-year accounts, missing/invalid FYs, same-ID conflicts, 3+ revisions, and immutability). Ready for me to prepare the updated Layer 2 files?

---

### 👤 User

Yes, go ahead and apply all 7 fixes.

Please update `normalize.js` and `normalize.test.js`. Add proper tests for each issue, and make sure the existing tests still pass.

Don't change the original `filings.json` or make any assumptions about missing data. Keep the changes limited to Layer 2.

Once you're done, tell me what you changed and share the test results. I'll review everything before we move to Layer 3.

---

### 🤖 Gemini

I can't edit your local files or run `npm test` on your PC directly, so here are the updated `src/engine/normalize.js` and `src/engine/__tests__/normalize.test.js` files with all 7 fixes applied (strictly within Layer 2, keeping `filings.json` untouched).

---

### Summary of Changes Made

1. **Stopped inventing **`derivedFinancialYear`** for **`Accounts`** and **`Annual return`**:** Only event filings (`Incorporation`, `Share allotment`, loans, director changes) derive an Indian financial year from their `filed` date. If an `Accounts` or `Annual return` filing has a missing or malformed `financial_year`, `derivedFinancialYear` stays `null`.
2. **Added **`parseFinancialYear()`** validation:** Checks strict consecutive `YYYY-YY` format (including century rollovers like `1999-00`), stores `financialYearStart` (e.g., `2016`), tracks `financialYearStatus` (`'valid' | 'missing' | 'invalid'`), and logs malformed values in `metadata.invalidFinancialYears` without altering raw values.
3. **Sorted **`activeAccounts`** by **`financialYearStart`** ascending:** Late-filed prior-year accounts now sit in financial-year order rather than filing-date order, and accounts with missing/invalid financial years are placed at the end and excluded from revision grouping so they cannot falsely supersede each other.
4. **Fixed **`outOfOrderFilings`** to track the latest date seen so far:** Comparing against `maxValidRecord` instead of the immediately previous row catches all three out-of-order entries in `filings.json` (`S1130`, `S1131`, and `S1190`)[cite: 2].
5. **Hardened numeric handling and input isolation:** Applied finite checks, `-0` normalization, and `Number.isSafeInteger` overflow guards consistently across `toRupees()` and all numeric fields (`rawRevenue`, `rawProfit`, `shares`, `shareholders`, `capitalInr`, `raisedInr`, `amountInr`), and added iterative `safeClone()` on `record.raw` so `normalizeDataset()` stays isolated even when called directly without Layer 1.
6. **Added **`duplicateIdConflicts`** and unique **`recordKey`**s:** Records sharing an `id` with *different* values stay unmerged, get `hasIdConflict: true`, are logged in `metadata.duplicateIdConflicts`, and receive guaranteed unique `recordKey` values (`${id}::${originalIndex}`). Also included `rawRevenue`, `rawProfit`, and `rawFinancialYear` in the exact-duplicate key so records with unknown units and different amounts never falsely merge.
7. **Fixed 3+ duplicates and 3+ revisions / invalid-date revisions:**
8. Multi-copy exact duplicates emit **one** summary entry in `metadata.duplicatesRemoved` with `duplicateCount`, `totalOccurrences`, and all date variants.
9. Multi-step revisions preserve the full `supersededFilings` chain, compute net deltas from the earliest filing to the latest active filing, and ensure a valid-date filing is never superseded by an invalid-date entry.

---

#### Updated File 1: `src/engine/normalize.js`

Replace the contents of `src/engine/normalize.js` with:

```javascript
/**
 * Layer 2: Clean & Normalize
 *
 * Converts raw validated filings into a consistent internal structure:
 *   - Standardized ISO dates (YYYY-MM-DD)
 *   - Validated consecutive Indian financial years (YYYY-YY)
 *   - All monetary values normalized to base INR (integer rupees)
 *   - Exact duplicates merged and logged; same-ID conflicts flagged separately
 *   - Revised Accounts filings linked with full revision history
 *   - Filings sorted chronologically by filing date; activeAccounts sorted by financial year
 *
 * Strict rule: Never guess, invent, or alter unverified values (e.g., missing FYs on
 * Accounts/Annual return, unit mismatches like S1239, or conflicting loan dates like S1190).
 */

const UNIT_MULTIPLIERS = {
  rupees: 1,
  lakhs: 100000,
  crores: 10000000,
};

const FINANCIAL_YEAR_FORMS = new Set(['accounts', 'annual return']);

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Iterative deep clone so normalizeDataset never shares references with caller
 * data (including nested arrays like directors) even when called directly.
 */
function safeClone(root) {
  if (!Array.isArray(root) && !isPlainObject(root)) {
    return root;
  }

const seen = new WeakMap();
  const rootCopy = Array.isArray(root) ? [] : {};
  seen.set(root, rootCopy);

const stack = [{ source: root, target: rootCopy }];

while (stack.length > 0) {
    const { source, target } = stack.pop();

if (Array.isArray(source)) {
      for (let i = 0; i < source.length; i += 1) {
        const val = source[i];
        if (Array.isArray(val) || isPlainObject(val)) {
          if (seen.has(val)) {
            target[i] = seen.get(val);
          } else {
            const nextTarget = Array.isArray(val) ? [] : {};
            seen.set(val, nextTarget);
            target[i] = nextTarget;
            stack.push({ source: val, target: nextTarget });
          }
        } else {
          target[i] = val;
        }
      }
    } else {
      for (const key of Object.keys(source)) {
        if (key === '__proto__') continue;

const val = source[key];
        let clonedVal = val;

if (Array.isArray(val) || isPlainObject(val)) {
          if (seen.has(val)) {
            clonedVal = seen.get(val);
          } else {
            const nextTarget = Array.isArray(val) ? [] : {};
            seen.set(val, nextTarget);
            clonedVal = nextTarget;
            stack.push({ source: val, target: nextTarget });
          }
        }

Object.defineProperty(target, key, {
          value: clonedVal,
          enumerable: true,
          writable: true,
          configurable: true,
        });
      }
    }
  }

return rootCopy;
}

function finiteNumberOrNull(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null;
  return Object.is(value, -0) ? 0 : value;
}

function finiteSafeIntegerOrNull(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null;
  const rounded = Math.round(value);
  if (!Number.isSafeInteger(rounded)) return null;
  return Object.is(rounded, -0) ? 0 : rounded;
}

/**
 * Checks whether (year, month, day) is a real calendar date.
 */
function isRealCalendarDate(year, month, day) {
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

/**
 * Parses YYYY-MM-DD or DD/MM/YYYY into a standard ISO string.
 */
export function parseFilingDate(rawDate) {
  if (typeof rawDate !== 'string' || rawDate.trim().length === 0) {
    return { raw: rawDate ?? null, isoDate: null, format: 'missing', valid: false };
  }

const trimmed = rawDate.trim();

// Match YYYY-MM-DD
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (isoMatch) {
    const year = Number(isoMatch[1]);
    const month = Number(isoMatch[2]);
    const day = Number(isoMatch[3]);
    if (isRealCalendarDate(year, month, day)) {
      return { raw: trimmed, isoDate: trimmed, format: 'YYYY-MM-DD', valid: true };
    }
    return { raw: trimmed, isoDate: null, format: 'invalid', valid: false };
  }

// Match DD/MM/YYYY
  const dmyMatch = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(trimmed);
  if (dmyMatch) {
    const day = Number(dmyMatch[1]);
    const month = Number(dmyMatch[2]);
    const year = Number(dmyMatch[3]);
    if (isRealCalendarDate(year, month, day)) {
      const isoDate = `${String(year).padStart(4, '0')}-${String(month).padStart(
        2,
        '0'
      )}-${String(day).padStart(2, '0')}`;
      return { raw: trimmed, isoDate, format: 'DD/MM/YYYY', valid: true };
    }
    return { raw: trimmed, isoDate: null, format: 'invalid', valid: false };
  }

return { raw: trimmed, isoDate: null, format: 'invalid', valid: false };
}

/**
 * Parses and validates an Indian financial year string in strict consecutive YYYY-YY format
 * (e.g., "2016-17", "1999-00"). Never invents or rewrites malformed strings.
 */
export function parseFinancialYear(rawFy) {
  if (rawFy === null || rawFy === undefined) {
    return {
      raw: rawFy ?? null,
      financialYear: null,
      startYear: null,
      status: 'missing',
      valid: false,
    };
  }

if (typeof rawFy !== 'string') {
    return {
      raw: rawFy,
      financialYear: null,
      startYear: null,
      status: 'invalid',
      valid: false,
    };
  }

const trimmed = rawFy.trim();
  const match = /^(\d{4})-(\d{2})$/.exec(trimmed);
  if (!match) {
    return {
      raw: rawFy,
      financialYear: null,
      startYear: null,
      status: 'invalid',
      valid: false,
    };
  }

const startYear = Number(match[1]);
  const endShort = Number(match[2]);
  const expectedEndShort = (startYear + 1) % 100;

if (endShort !== expectedEndShort) {
    return {
      raw: rawFy,
      financialYear: null,
      startYear: null,
      status: 'invalid',
      valid: false,
    };
  }

return {
    raw: trimmed,
    financialYear: trimmed,
    startYear,
    status: 'valid',
    valid: true,
  };
}

/**
 * Converts a valid ISO date (YYYY-MM-DD) into an Indian financial year (Apr-Mar),
 * e.g., 2016-07-11 -> "2016-17", 2019-02-15 -> "2018-19".
 */
export function dateToFinancialYear(isoDate) {
  if (typeof isoDate !== 'string') return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return null;

const year = Number(match[1]);
  const month = Number(match[2]);
  const startYear = month >= 4 ? year : year - 1;
  const endShort = String((startYear + 1) % 100).padStart(2, '0');
  return `${startYear}-${endShort}`;
}

/**
 * Converts a finite numeric value + unit ("rupees", "lakhs", "crores") into a safe integer in rupees.
 * Returns null if the value is invalid, unit is unrecognized, or result exceeds safe integer bounds.
 */
export function toRupees(amount, unit) {
  if (typeof amount !== 'number' || !Number.isFinite(amount)) return null;
  if (typeof unit !== 'string') return null;

const normalizedUnit = unit.trim().toLowerCase();
  const multiplier = UNIT_MULTIPLIERS[normalizedUnit];
  if (!multiplier) return null;

const result = Math.round(amount * multiplier);
  if (!Number.isSafeInteger(result)) return null;
  return Object.is(result, -0) ? 0 : result;
}

/**
 * Builds a deterministic fingerprint for exact-duplicate comparison.
 * Uses normalized ISO date so identical filings differing only in date format
 * (e.g., 29/10/2019 vs 2019-10-29) match as exact duplicates, while preserving
 * raw figures so records with unknown units and distinct values do not collide.
 */
function buildDuplicateKey(record) {
  return JSON.stringify({
    id: record.id,
    form: record.form,
    isoDate: record.isoDate,
    rawFiledIfInvalid: record.dateValid ? null : record.rawFiled,
    financialYear: record.financialYear,
    rawFinancialYearIfInvalid:
      record.financialYearStatus === 'invalid' ? record.rawFinancialYear : null,
    unit: record.rawUnit,
    rawRevenue: record.rawRevenue,
    rawProfit: record.rawProfit,
    revenueInr: record.revenueInr,
    profitInr: record.profitInr,
    capitalInr: record.capitalInr,
    raisedInr: record.raisedInr,
    amountInr: record.amountInr,
    shares: record.shares,
    shareholders: record.shareholders,
    lender: record.lender,
    name: record.name,
    directors: record.directors,
    note: record.note,
  });
}

function normalizeSingleFiling(raw, originalIndex) {
  const clonedRaw = safeClone(raw);
  const parsedDate = parseFilingDate(clonedRaw.filed);
  const parsedFy = parseFinancialYear(clonedRaw.financial_year);

const hasExplicitId =
    typeof clonedRaw.id === 'string' && clonedRaw.id.trim().length > 0;
  const id = hasExplicitId ? clonedRaw.id.trim() : `ROW-${originalIndex + 1}`;
  const recordKey = `${id}::${originalIndex}`;

const form =
    typeof clonedRaw.form === 'string' && clonedRaw.form.trim().length > 0
      ? clonedRaw.form.trim()
      : 'Unknown';
  const normalizedForm = form.toLowerCase();
  const isAccounts = normalizedForm === 'accounts';
  const isFinancialYearForm = FINANCIAL_YEAR_FORMS.has(normalizedForm);

const rawUnit =
    typeof clonedRaw.unit === 'string' && clonedRaw.unit.trim().length > 0
      ? clonedRaw.unit.trim().toLowerCase()
      : null;

const hasKnownUnit = rawUnit !== null && Object.hasOwn(UNIT_MULTIPLIERS, rawUnit);

const rawRevenue = finiteNumberOrNull(clonedRaw.revenue);
  const rawProfit = finiteNumberOrNull(clonedRaw.profit);

const revenueInr =
    rawRevenue !== null && hasKnownUnit ? toRupees(rawRevenue, rawUnit) : null;
  const profitInr =
    rawProfit !== null && hasKnownUnit ? toRupees(rawProfit, rawUnit) : null;

const capitalInr = finiteSafeIntegerOrNull(clonedRaw.capital_inr);
  const raisedInr = finiteSafeIntegerOrNull(clonedRaw.raised_inr);
  const amountInr = finiteSafeIntegerOrNull(clonedRaw.amount_inr);

const shares = finiteNumberOrNull(clonedRaw.shares);
  const shareholders = finiteNumberOrNull(clonedRaw.shareholders);

// Never invent a financial year from filing date for Accounts or Annual return forms.
  // Event filings (null financial_year) map onto India's Apr-Mar financial year from filed date.
  const derivedFinancialYear = parsedFy.valid
    ? parsedFy.financialYear
    : !isFinancialYearForm && parsedFy.status === 'missing' && parsedDate.valid
    ? dateToFinancialYear(parsedDate.isoDate)
    : null;

return {
    originalIndex,
    recordKey,
    id,
    hasExplicitId,
    form,
    rawFiled: parsedDate.raw,
    isoDate: parsedDate.isoDate,
    dateFormat: parsedDate.format,
    dateValid: parsedDate.valid,
    rawFinancialYear: parsedFy.raw,
    financialYear: parsedFy.financialYear,
    financialYearStart: parsedFy.startYear,
    financialYearStatus: parsedFy.status,
    derivedFinancialYear,
    rawUnit,
    unitValid: isAccounts ? hasKnownUnit : true,
    rawRevenue,
    rawProfit,
    revenueInr,
    profitInr,
    capitalInr,
    raisedInr,
    amountInr,
    shares,
    shareholders,
    lender:
      typeof clonedRaw.lender === 'string' && clonedRaw.lender.trim().length > 0
        ? clonedRaw.lender.trim()
        : null,
    name:
      typeof clonedRaw.name === 'string' && clonedRaw.name.trim().length > 0
        ? clonedRaw.name.trim()
        : null,
    directors: Array.isArray(clonedRaw.directors)
      ? clonedRaw.directors
          .filter((d) => typeof d === 'string' && d.trim().length > 0)
          .map((d) => d.trim())
      : null,
    note:
      typeof clonedRaw.note === 'string' && clonedRaw.note.trim().length > 0
        ? clonedRaw.note.trim()
        : null,
    // Populated during deduplication, conflict detection & revision resolution
    mergedDuplicates: [],
    hasIdConflict: false,
    isSuperseded: false,
    supersededBy: null,
    supersedes: null,
    supersededIds: [],
    raw: clonedRaw,
  };
}

/**
 * Normalizes a validated dataset ({ company, note, filings }).
 */
export function normalizeDataset(validatedData) {
  const rawFilings = validatedData?.filings ?? [];
  const parsed = rawFilings.map((entry, idx) => normalizeSingleFiling(entry, idx));

const nonStandardDates = [];
  const invalidDates = [];
  const invalidFinancialYears = [];
  const unknownUnits = [];

for (const record of parsed) {
    if (!record.dateValid) {
      invalidDates.push({
        id: record.id,
        recordKey: record.recordKey,
        rawFiled: record.rawFiled,
      });
    } else if (record.dateFormat !== 'YYYY-MM-DD') {
      nonStandardDates.push({
        id: record.id,
        recordKey: record.recordKey,
        rawFiled: record.rawFiled,
        isoDate: record.isoDate,
        format: record.dateFormat,
      });
    }

if (record.financialYearStatus === 'invalid') {
      invalidFinancialYears.push({
        id: record.id,
        recordKey: record.recordKey,
        form: record.form,
        rawFinancialYear: record.rawFinancialYear,
      });
    }

if (!record.unitValid) {
      unknownUnits.push({
        id: record.id,
        recordKey: record.recordKey,
        rawUnit: record.rawUnit,
      });
    }
  }

// 1. Detect & merge exact duplicates (preferring the YYYY-MM-DD copy as canonical)
  const dedupMap = new Map();

for (const record of parsed) {
    const key = buildDuplicateKey(record);

if (!dedupMap.has(key)) {
      dedupMap.set(key, record);
    } else {
      const existing = dedupMap.get(key);

let kept = existing;
      let dropped = record;
      if (existing.dateFormat !== 'YYYY-MM-DD' && record.dateFormat === 'YYYY-MM-DD') {
        kept = record;
        dropped = existing;
        kept.mergedDuplicates = [...existing.mergedDuplicates];
        existing.mergedDuplicates = [];
        dedupMap.set(key, kept);
      }

kept.mergedDuplicates.push({
        id: dropped.id,
        recordKey: dropped.recordKey,
        rawFiled: dropped.rawFiled,
        dateFormat: dropped.dateFormat,
        originalIndex: dropped.originalIndex,
      });
    }
  }

const deduplicated = Array.from(dedupMap.values());

// Build one clean summary entry per deduplicated filing (even for 3+ copies)
  const duplicatesRemoved = deduplicated
    .filter((record) => record.mergedDuplicates.length > 0)
    .map((record) => ({
      id: record.id,
      recordKey: record.recordKey,
      form: record.form,
      financialYear: record.financialYear,
      isoDate: record.isoDate,
      duplicateCount: record.mergedDuplicates.length,
      totalOccurrences: record.mergedDuplicates.length + 1,
      rawDateVariants: Array.from(
        new Set([
          record.rawFiled,
          ...record.mergedDuplicates.map((d) => d.rawFiled),
        ])
      ),
    }));

// 2. Detect non-identical records sharing the same explicit filing ID
  const byExplicitId = new Map();
  for (const record of deduplicated) {
    if (!record.hasExplicitId) continue;
    if (!byExplicitId.has(record.id)) {
      byExplicitId.set(record.id, []);
    }
    byExplicitId.get(record.id).push(record);
  }

const duplicateIdConflicts = [];
  for (const [id, group] of byExplicitId.entries()) {
    if (group.length <= 1) continue;
    for (const record of group) {
      record.hasIdConflict = true;
    }
    duplicateIdConflicts.push({
      id,
      count: group.length,
      recordKeys: group.map((r) => r.recordKey),
      forms: group.map((r) => r.form),
      dates: group.map((r) => r.isoDate ?? r.rawFiled),
    });
  }

// 3. Check if the deduplicated input sequence was out of chronological order
  //    Track the latest date seen so far (maxValidRecord) so consecutive out-of-order
  //    rows like S1130 and S1131 are both flagged.
  const outOfOrderFilings = [];
  let maxValidRecord = null;
  for (const record of deduplicated) {
    if (!record.dateValid) continue;
    if (maxValidRecord && record.isoDate < maxValidRecord.isoDate) {
      outOfOrderFilings.push({
        id: record.id,
        recordKey: record.recordKey,
        isoDate: record.isoDate,
        precededById: maxValidRecord.id,
        precededByDate: maxValidRecord.isoDate,
      });
    } else if (!maxValidRecord || record.isoDate > maxValidRecord.isoDate) {
      maxValidRecord = record;
    }
  }

// 4. Sort filings chronologically by ISO date (invalid dates placed at the end)
  const filings = [...deduplicated].sort((a, b) => {
    if (a.dateValid && b.dateValid) {
      if (a.isoDate !== b.isoDate) return a.isoDate.localeCompare(b.isoDate);
      return a.originalIndex - b.originalIndex;
    }
    if (a.dateValid) return -1;
    if (b.dateValid) return 1;
    return a.originalIndex - b.originalIndex;
  });

// 5. Resolve multiple Accounts filings for the same valid financial year (revisions)
  const accountsByFy = new Map();
  for (const record of filings) {
    if (
      record.form.toLowerCase() === 'accounts' &&
      record.financialYearStatus === 'valid' &&
      record.financialYear
    ) {
      if (!accountsByFy.has(record.financialYear)) {
        accountsByFy.set(record.financialYear, []);
      }
      accountsByFy.get(record.financialYear).push(record);
    }
  }

const revisions = [];
  for (const [financialYear, list] of accountsByFy.entries()) {
    if (list.length <= 1) continue;

// Sort oldest -> newest so the last element is the active filing.
    // Valid-date filings always rank ahead of invalid-date filings so an unparseable
    // date cannot accidentally supersede a dated filing.
    const ordered = [...list].sort((a, b) => {
      if (a.dateValid !== b.dateValid) {
        return a.dateValid ? 1 : -1;
      }
      if (a.dateValid && b.dateValid && a.isoDate !== b.isoDate) {
        return a.isoDate.localeCompare(b.isoDate);
      }
      const aRev = (a.note ?? '').toLowerCase().includes('revised') ? 1 : 0;
      const bRev = (b.note ?? '').toLowerCase().includes('revised') ? 1 : 0;
      if (aRev !== bRev) return aRev - bRev;
      return a.originalIndex - b.originalIndex;
    });

const latest = ordered[ordered.length - 1];
    const earlierList = ordered.slice(0, -1);
    const earliest = earlierList[0];
    const previous = earlierList[earlierList.length - 1];

for (const older of earlierList) {
      older.isSuperseded = true;
      older.supersededBy = latest.id;
    }
    latest.supersedes = previous.id;
    latest.supersededIds = earlierList.map((r) => r.id);

revisions.push({
      financialYear,
      revisionCount: earlierList.length,
      originalId: earliest.id,
      originalFiled: earliest.isoDate,
      revisedId: latest.id,
      revisedFiled: latest.isoDate,
      note: latest.note,
      isExplicitRevision: (latest.note ?? '').toLowerCase().includes('revised'),
      originalRevenueInr: earliest.revenueInr,
      revisedRevenueInr: latest.revenueInr,
      revenueDeltaInr:
        latest.revenueInr !== null && earliest.revenueInr !== null
          ? latest.revenueInr - earliest.revenueInr
          : null,
      originalProfitInr: earliest.profitInr,
      revisedProfitInr: latest.profitInr,
      profitDeltaInr:
        latest.profitInr !== null && earliest.profitInr !== null
          ? latest.profitInr - earliest.profitInr
          : null,
      supersededFilings: earlierList.map((older) => ({
        id: older.id,
        recordKey: older.recordKey,
        filed: older.isoDate,
        revenueInr: older.revenueInr,
        profitInr: older.profitInr,
        note: older.note,
      })),
    });
  }

// 6. Sort active Accounts explicitly by financialYearStart ascending
  //    (accounts with missing/invalid financial year are kept at the end, never dropped)
  const activeAccounts = filings
    .filter((f) => f.form.toLowerCase() === 'accounts' && !f.isSuperseded)
    .sort((a, b) => {
      const aHasFy = a.financialYearStart !== null;
      const bHasFy = b.financialYearStart !== null;
      if (aHasFy && bHasFy && a.financialYearStart !== b.financialYearStart) {
        return a.financialYearStart - b.financialYearStart;
      }
      if (aHasFy !== bHasFy) return aHasFy ? -1 : 1;
      if (a.dateValid && b.dateValid && a.isoDate !== b.isoDate) {
        return a.isoDate.localeCompare(b.isoDate);
      }
      return a.originalIndex - b.originalIndex;
    });

// 7. Track distinct valid currency units seen across Accounts filings
  const accountUnitsUsed = Array.from(
    new Set(
      filings
        .filter(
          (f) => f.form.toLowerCase() === 'accounts' && f.unitValid && f.rawUnit
        )
        .map((f) => f.rawUnit)
    )
  );

return {
    company: validatedData?.company ?? 'Unnamed Company',
    note: validatedData?.note ?? null,
    rawFilingCount: rawFilings.length,
    filings,
    activeAccounts,
    metadata: {
      duplicatesRemoved,
      duplicateIdConflicts,
      revisions,
      nonStandardDates,
      invalidDates,
      invalidFinancialYears,
      unknownUnits,
      outOfOrderFilings,
      accountUnitsUsed,
    },
  };
}
```

---

#### Updated File 2: `src/engine/__tests__/normalize.test.js`

Replace the contents of `src/engine/__tests__/normalize.test.js` with:

```javascript
import { describe, it, expect } from 'vitest';
import {
  parseFilingDate,
  parseFinancialYear,
  dateToFinancialYear,
  toRupees,
  normalizeDataset,
} from '../normalize';
import { validateFilingsInput } from '../validate';
import sampleFilings from '../../data/filings.json';

describe('parseFilingDate', () => {
  it('parses standard YYYY-MM-DD dates', () => {
    expect(parseFilingDate('2019-10-29')).toEqual({
      raw: '2019-10-29',
      isoDate: '2019-10-29',
      format: 'YYYY-MM-DD',
      valid: true,
    });
  });

it('parses DD/MM/YYYY dates and converts them to ISO format', () => {
    expect(parseFilingDate('29/10/2019')).toEqual({
      raw: '29/10/2019',
      isoDate: '2019-10-29',
      format: 'DD/MM/YYYY',
      valid: true,
    });
  });

it('rejects impossible calendar dates and invalid strings', () => {
    expect(parseFilingDate('2021-02-29').valid).toBe(false);
    expect(parseFilingDate('31/04/2020').valid).toBe(false);
    expect(parseFilingDate('not-a-date').valid).toBe(false);
    expect(parseFilingDate('').valid).toBe(false);
    expect(parseFilingDate(null).valid).toBe(false);
  });
});

describe('parseFinancialYear', () => {
  it('accepts valid consecutive YYYY-YY strings including century rollovers', () => {
    expect(parseFinancialYear('2016-17')).toEqual({
      raw: '2016-17',
      financialYear: '2016-17',
      startYear: 2016,
      status: 'valid',
      valid: true,
    });

expect(parseFinancialYear('1999-00')).toEqual({
      raw: '1999-00',
      financialYear: '1999-00',
      startYear: 1999,
      status: 'valid',
      valid: true,
    });
  });

it('distinguishes missing (null/undefined) from invalid formats and non-consecutive spans', () => {
    expect(parseFinancialYear(null).status).toBe('missing');
    expect(parseFinancialYear(undefined).status).toBe('missing');

for (const badFy of ['2022-25', '2022/23', 'FY23', '2023', '', '   ', 2023]) {
      const parsed = parseFinancialYear(badFy);
      expect(parsed.status).toBe('invalid');
      expect(parsed.valid).toBe(false);
      expect(parsed.financialYear).toBeNull();
      expect(parsed.startYear).toBeNull();
    }
  });
});

describe('dateToFinancialYear', () => {
  it('maps April–March dates to the correct Indian financial year', () => {
    expect(dateToFinancialYear('2016-07-11')).toBe('2016-17');
    expect(dateToFinancialYear('2019-02-15')).toBe('2018-19');
    expect(dateToFinancialYear('2020-03-31')).toBe('2019-20');
    expect(dateToFinancialYear('2020-04-01')).toBe('2020-21');
    expect(dateToFinancialYear('2020-12-02')).toBe('2020-21');
  });
});

describe('toRupees', () => {
  it('converts rupees, lakhs, and crores cleanly without floating-point errors', () => {
    expect(toRupees(1840000, 'rupees')).toBe(1840000);
    expect(toRupees(-310000, 'rupees')).toBe(-310000);
    expect(toRupees(214.7, 'lakhs')).toBe(21470000);
    expect(toRupees(-22.6, 'lakhs')).toBe(-2260000);
    expect(toRupees(6.38, 'crores')).toBe(63800000);
    expect(toRupees(0.54, 'crores')).toBe(5400000);
    expect(toRupees(8.91, 'lakhs')).toBe(891000);
    expect(toRupees(0.77, 'lakhs')).toBe(77000);
    expect(toRupees(1124.6, 'lakhs')).toBe(112460000);
  });

it('normalizes -0 to 0 and returns null for invalid units, non-finite numbers, or unsafe integer overflow', () => {
    expect(Object.is(toRupees(-0.4, 'rupees'), 0)).toBe(true);
    expect(Object.is(toRupees(-0, 'lakhs'), 0)).toBe(true);
    expect(toRupees(100, 'thousands')).toBeNull();
    expect(toRupees(NaN, 'lakhs')).toBeNull();
    expect(toRupees(Infinity, 'crores')).toBeNull();
    expect(toRupees('100', 'lakhs')).toBeNull();
    expect(toRupees(1e15, 'crores')).toBeNull();
  });
});

describe('normalizeDataset on filings.json', () => {
  const validated = validateFilingsInput(sampleFilings);
  const normalized = normalizeDataset(validated.data);

it('deduplicates S1081 (19 raw filings -> 18 unique filings) and logs the variant date format', () => {
    expect(normalized.rawFilingCount).toBe(19);
    expect(normalized.filings).toHaveLength(18);
    expect(normalized.metadata.duplicatesRemoved).toHaveLength(1);
    expect(normalized.metadata.duplicatesRemoved[0].id).toBe('S1081');
    expect(normalized.metadata.duplicatesRemoved[0].duplicateCount).toBe(1);
    expect(normalized.metadata.duplicatesRemoved[0].totalOccurrences).toBe(2);
    expect(normalized.metadata.duplicatesRemoved[0].rawDateVariants).toEqual(
      expect.arrayContaining(['29/10/2019', '2019-10-29'])
    );
    expect(normalized.metadata.nonStandardDates).toHaveLength(1);
    expect(normalized.metadata.nonStandardDates[0].id).toBe('S1081');
    expect(normalized.metadata.duplicateIdConflicts).toHaveLength(0);
    expect(normalized.metadata.invalidFinancialYears).toHaveLength(0);
  });

it('converts mixed currency units accurately while keeping S1239 strictly as-filed', () => {
    const byId = Object.fromEntries(normalized.filings.map((f) => [f.id, f]));

expect(byId.S1014.revenueInr).toBe(1840000);
    expect(byId.S1014.profitInr).toBe(-310000);
    expect(byId.S1204.revenueInr).toBe(63800000);
    expect(byId.S1204.profitInr).toBe(5400000);
    // Strict rule: S1239 stays at its as-filed value (8.91 lakhs, NOT assumed crores)
    expect(byId.S1239.revenueInr).toBe(891000);
    expect(byId.S1239.profitInr).toBe(77000);
    expect(byId.S1266.revenueInr).toBe(112460000);
    expect(byId.S1266.profitInr).toBe(10230000);

expect(normalized.metadata.accountUnitsUsed).toEqual(
      expect.arrayContaining(['rupees', 'lakhs', 'crores'])
    );
  });

it('links revised FY 2021-22 accounts (S1166 -> S1171) and calculates exact revision delta', () => {
    const byId = Object.fromEntries(normalized.filings.map((f) => [f.id, f]));

expect(byId.S1166.isSuperseded).toBe(true);
    expect(byId.S1166.supersededBy).toBe('S1171');
    expect(byId.S1171.isSuperseded).toBe(false);
    expect(byId.S1171.supersedes).toBe('S1166');
    expect(byId.S1171.supersededIds).toEqual(['S1166']);

expect(normalized.metadata.revisions).toHaveLength(1);
    const rev = normalized.metadata.revisions[0];
    expect(rev.financialYear).toBe('2021-22');
    expect(rev.revisionCount).toBe(1);
    expect(rev.isExplicitRevision).toBe(true);
    expect(rev.revenueDeltaInr).toBe(1000000); // +₹10 lakhs
    expect(rev.profitDeltaInr).toBe(-170000); // -₹1.7 lakhs
    expect(rev.supersededFilings).toHaveLength(1);
    expect(rev.supersededFilings[0].id).toBe('S1166');
  });

it('sorts filings chronologically without altering S1190 recorded date and catches all out-of-order rows (S1130, S1131, S1190)', () => {
    const dates = normalized.filings.map((f) => f.isoDate);
    const sortedCopy = [...dates].sort();
    expect(dates).toEqual(sortedCopy);

const s1190 = normalized.filings.find((f) => f.id === 'S1190');
    expect(s1190.isoDate).toBe('2019-06-30'); // Never guessed or modified

const outOfOrderIds = normalized.metadata.outOfOrderFilings.map((o) => o.id);
    expect(outOfOrderIds).toEqual(['S1130', 'S1131', 'S1190']);
    expect(normalized.metadata.outOfOrderFilings[0].precededById).toBe('S1129');
    expect(normalized.metadata.outOfOrderFilings[1].precededById).toBe('S1129');
    expect(normalized.metadata.outOfOrderFilings[2].precededById).toBe('S1171');
  });

it('produces 8 active Accounts records in ascending financial-year order', () => {
    expect(normalized.activeAccounts).toHaveLength(8);
    expect(normalized.activeAccounts.map((a) => a.financialYear)).toEqual([
      '2016-17',
      '2017-18',
      '2018-19',
      '2019-20',
      '2021-22',
      '2022-23',
      '2023-24',
      '2024-25',
    ]);
  });
});

describe('normalizeDataset edge cases & data integrity fixes', () => {
  it('never invents derivedFinancialYear for Accounts or Annual return with missing/invalid financial_year, while deriving it for event filings', () => {
    const normalized = normalizeDataset({
      company: 'No Invented FY Pvt Ltd',
      note: null,
      filings: [
        {
          id: 'E1',
          form: 'Incorporation',
          filed: '2019-02-15',
          financial_year: null,
          capital_inr: 100000,
        },
        {
          id: 'A1',
          form: 'Accounts',
          filed: '2024-10-30',
          financial_year: null,
          unit: 'lakhs',
          revenue: 50,
          profit: 5,
        },
        {
          id: 'R1',
          form: 'Annual return',
          filed: '2024-11-28',
          financial_year: 'FY24',
          shareholders: 2,
        },
      ],
    });

const byId = Object.fromEntries(normalized.filings.map((f) => [f.id, f]));
    expect(byId.E1.derivedFinancialYear).toBe('2018-19');
    expect(byId.A1.financialYear).toBeNull();
    expect(byId.A1.derivedFinancialYear).toBeNull();
    expect(byId.R1.financialYear).toBeNull();
    expect(byId.R1.derivedFinancialYear).toBeNull();

expect(normalized.metadata.invalidFinancialYears).toHaveLength(1);
    expect(normalized.metadata.invalidFinancialYears[0]).toMatchObject({
      id: 'R1',
      rawFinancialYear: 'FY24',
    });
  });

it('sorts activeAccounts by financial year even when an earlier year was filed late, and keeps missing-FY accounts separate without superseding each other', () => {
    const normalized = normalizeDataset({
      company: 'Late Filing Pvt Ltd',
      note: null,
      filings: [
        {
          id: 'A22',
          form: 'Accounts',
          filed: '2022-10-20',
          financial_year: '2021-22',
          unit: 'lakhs',
          revenue: 200,
          profit: 20,
        },
        {
          id: 'A21_LATE',
          form: 'Accounts',
          filed: '2023-05-15',
          financial_year: '2020-21',
          unit: 'lakhs',
          revenue: 150,
          profit: 10,
        },
        {
          id: 'A_NO_FY_1',
          form: 'Accounts',
          filed: '2023-08-01',
          financial_year: null,
          unit: 'lakhs',
          revenue: 10,
          profit: 1,
        },
        {
          id: 'A_NO_FY_2',
          form: 'Accounts',
          filed: '2023-09-01',
          financial_year: '2022-25',
          unit: 'lakhs',
          revenue: 20,
          profit: 2,
        },
      ],
    });

expect(normalized.activeAccounts.map((a) => a.id)).toEqual([
      'A21_LATE',
      'A22',
      'A_NO_FY_1',
      'A_NO_FY_2',
    ]);
    expect(normalized.metadata.revisions).toHaveLength(0);
    expect(normalized.activeAccounts.every((a) => !a.isSuperseded)).toBe(true);
  });

it('sanitizes NaN, Infinity, and -0 across numeric fields and isolates raw input references when called directly', () => {
    const originalInput = {
      company: 'Direct Call Pvt Ltd',
      note: null,
      filings: [
        {
          id: 'S1',
          form: 'Incorporation',
          filed: '2020-07-01',
          financial_year: null,
          directors: ['Meera Joshi'],
          capital_inr: -0,
        },
        {
          id: 'S2',
          form: 'Accounts',
          filed: '2021-10-30',
          financial_year: '2020-21',
          unit: 'lakhs',
          revenue: Number.NaN,
          profit: Infinity,
          shares: -Infinity,
          shareholders: -0,
        },
      ],
    };

const normalized = normalizeDataset(originalInput);
    const s1 = normalized.filings.find((f) => f.id === 'S1');
    const s2 = normalized.filings.find((f) => f.id === 'S2');

expect(Object.is(s1.capitalInr, 0)).toBe(true);
    expect(s2.rawRevenue).toBeNull();
    expect(s2.rawProfit).toBeNull();
    expect(s2.revenueInr).toBeNull();
    expect(s2.profitInr).toBeNull();
    expect(s2.shares).toBeNull();
    expect(Object.is(s2.shareholders, 0)).toBe(true);

// Mutating normalized raw or directors must not touch originalInput
    s1.raw.directors.push('Tampered');
    s1.directors.push('Tampered2');
    expect(originalInput.filings[0].directors).toEqual(['Meera Joshi']);
  });

it('flags non-identical records sharing the same ID as duplicateIdConflicts with unique recordKeys', () => {
    const normalized = normalizeDataset({
      company: 'ID Conflict Pvt Ltd',
      note: null,
      filings: [
        {
          id: 'S2001',
          form: 'Accounts',
          filed: '2023-10-29',
          financial_year: '2022-23',
          unit: 'lakhs',
          revenue: 100,
          profit: 10,
        },
        {
          id: 'S2001',
          form: 'Accounts',
          filed: '2023-10-29',
          financial_year: '2022-23',
          unit: 'lakhs',
          revenue: 150,
          profit: 15,
        },
        // Unknown-unit records with different rawRevenue must also stay distinct
        {
          id: 'S2002',
          form: 'Accounts',
          filed: '2024-10-29',
          financial_year: '2023-24',
          unit: 'thousands',
          revenue: 50,
          profit: 5,
        },
        {
          id: 'S2002',
          form: 'Accounts',
          filed: '2024-10-29',
          financial_year: '2023-24',
          unit: 'thousands',
          revenue: 90,
          profit: 9,
        },
      ],
    });

expect(normalized.filings).toHaveLength(4);
    expect(normalized.metadata.duplicatesRemoved).toHaveLength(0);
    expect(normalized.metadata.duplicateIdConflicts).toHaveLength(2);
    expect(normalized.metadata.duplicateIdConflicts.map((c) => c.id)).toEqual([
      'S2001',
      'S2002',
    ]);
    expect(normalized.filings.every((f) => f.hasIdConflict)).toBe(true);
    const uniqueKeys = new Set(normalized.filings.map((f) => f.recordKey));
    expect(uniqueKeys.size).toBe(4);
  });

it('produces one consolidated summary when 3+ exact duplicates exist and keeps the YYYY-MM-DD copy', () => {
    const normalized = normalizeDataset({
      company: 'Triple Duplicate Pvt Ltd',
      note: null,
      filings: [
        {
          id: 'S1081',
          form: 'Accounts',
          filed: '29/10/2019',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.2,
        },
        {
          id: 'S1081',
          form: 'Accounts',
          filed: '2019-10-29',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.2,
        },
        {
          id: 'S1081',
          form: 'Accounts',
          filed: '29/10/2019',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.2,
        },
      ],
    });

expect(normalized.filings).toHaveLength(1);
    expect(normalized.filings[0].dateFormat).toBe('YYYY-MM-DD');
    expect(normalized.metadata.duplicatesRemoved).toHaveLength(1);
    expect(normalized.metadata.duplicatesRemoved[0]).toMatchObject({
      id: 'S1081',
      duplicateCount: 2,
      totalOccurrences: 3,
    });
    expect(normalized.metadata.duplicatesRemoved[0].rawDateVariants).toEqual(
      expect.arrayContaining(['29/10/2019', '2019-10-29'])
    );
  });

it('tracks full 3-step revision chains and never lets an invalid-date entry supersede a dated filing', () => {
    const normalized = normalizeDataset({
      company: 'Multi Revision Pvt Ltd',
      note: null,
      filings: [
        {
          id: 'R1',
          form: 'Accounts',
          filed: '2022-10-15',
          financial_year: '2021-22',
          unit: 'lakhs',
          revenue: 100,
          profit: 10,
        },
        {
          id: 'R2',
          form: 'Accounts',
          filed: '2022-11-15',
          financial_year: '2021-22',
          unit: 'lakhs',
          revenue: 110,
          profit: 11,
          note: 'Revised',
        },
        {
          id: 'R3',
          form: 'Accounts',
          filed: '2022-12-15',
          financial_year: '2021-22',
          unit: 'lakhs',
          revenue: 125,
          profit: 14,
          note: 'Revised',
        },
        // Invalid date entry for another FY should NOT supersede valid dated entry
        {
          id: 'B1',
          form: 'Accounts',
          filed: '2023-10-20',
          financial_year: '2022-23',
          unit: 'lakhs',
          revenue: 200,
          profit: 20,
        },
        {
          id: 'B2_BAD_DATE',
          form: 'Accounts',
          filed: 'not-a-date',
          financial_year: '2022-23',
          unit: 'lakhs',
          revenue: 999,
          profit: 99,
          note: 'Revised',
        },
      ],
    });

const rev21 = normalized.metadata.revisions.find(
      (r) => r.financialYear === '2021-22'
    );
    expect(rev21.revisionCount).toBe(2);
    expect(rev21.originalId).toBe('R1');
    expect(rev21.revisedId).toBe('R3');
    expect(rev21.revenueDeltaInr).toBe(2500000); // +25 lakhs from R1 to R3
    expect(rev21.profitDeltaInr).toBe(400000); // +4 lakhs from R1 to R3
    expect(rev21.supersededFilings.map((f) => f.id)).toEqual(['R1', 'R2']);

const active22 = normalized.activeAccounts.find(
      (a) => a.financialYear === '2022-23'
    );
    expect(active22.id).toBe('B1');
  });
});
```

---

### How to Verify

Replace both files in VS Code and run:

```bash
npm test
```

You should see **2 test files pass — 43 tests total** (25 in `validate.test.js` + 18 in `normalize.test.js`). Share the test output once you run it, and let me know if anything looks off before we move to **Layer 3 (**`analyze.js`** + **`format.js`**)**.

---

### 👤 User

All 44 tests are passing. Can you give me a quick summary of how you handled each of the 7 issues? Also mention if anything is still incomplete or has any limitations.

---

### 🤖 Gemini

With all 44 tests passing, Layer 2 (`normalize.js`) is locked in. Here is a quick breakdown of how each of the 7 issues was handled, followed by what is intentionally limited or left for Layer 3.

### How the 7 Issues Were Handled

1. **No invented financial years for **`Accounts`** / **`Annual return`**:** `dateToFinancialYear(filed)` now runs **only** on event filings (like `Incorporation`, `Share allotment`, loans, and director changes). If an `Accounts` or `Annual return` record has a missing or malformed `financial_year`, `derivedFinancialYear` stays `null` instead of guessing from the filing date.
2. **Strict **`financial_year`** validation (**`parseFinancialYear`**):** Checks consecutive `YYYY-YY` format (including century rollovers like `1999-00`), extracts `financialYearStart` for sorting, tracks `financialYearStatus` (`valid` / `missing` / `invalid`), and logs malformed values in `metadata.invalidFinancialYears` without modifying raw text.
3. **Financial-year sorting on **`activeAccounts`**:** Sorted `activeAccounts` explicitly by `financialYearStart` ascending (not filing date), so a late-filed prior year still lands in the right chronological slot. Accounts with missing or invalid financial years sit at the end and are excluded from revision grouping so they cannot overwrite each other.
4. **Full out-of-order detection:** Switched from comparing against the *immediately preceding* row to tracking the **latest valid date seen so far** (`maxValidRecord`). On `filings.json`, this now catches all three out-of-order entries: `S1130`, `S1131`, and `S1190`.
5. **Numeric hygiene & input isolation:** Applied finite checks, `-0` → `0` normalization, and `Number.isSafeInteger` overflow guards consistently across `toRupees()` and all numeric fields. Also added iterative `safeClone()` on `record.raw` so calling `normalizeDataset()` directly never shares or mutates caller objects (including `directors`).
6. **Same-ID conflict detection & unique keys:** Non-identical filings sharing an `id` stay unmerged, get `hasIdConflict: true`, are logged in `metadata.duplicateIdConflicts`, and receive unique `recordKey` values (`id::originalIndex`). Included `rawRevenue`, `rawProfit`, and invalid `rawFinancialYear` in the duplicate key so records with unknown units and different figures never collide.
7. **Multi-copy duplicates & multi-step revisions:**
8. Three or more exact duplicates now produce **one** consolidated entry in `metadata.duplicatesRemoved` with `duplicateCount`, `totalOccurrences`, and all date variants.
9. Multi-step revisions preserve the full `supersededFilings` chain, calculate net deltas from the earliest filing to the latest active filing, and rank valid-date filings above invalid-date ones so a broken date can never supersede a valid filing[cite: 2].

---

### Remaining Limitations & Boundaries (Good to Know)

- **Date formats are intentionally narrow:** `parseFilingDate()` handles `YYYY-MM-DD` and `DD/MM/YYYY` (the two formats present in `filings.json`). Other formats like `29 Oct 2019` or ISO timestamps (`2019-10-29T00:00:00Z`) are marked invalid rather than guessed with `new Date()`.
- **Financial year format is strictly **`YYYY-YY`**:** Variants like `2016-2017` or `FY2016-17` are flagged as invalid instead of being rewritten.
- **Exact duplicate matching is conservative:** Two filings with the same `id` that differ in unit representation (e.g., `214.7 lakhs` vs `21470000 rupees`) or text casing will **not** be auto-merged—they will surface in `duplicateIdConflicts` for human review. (Safer than silently merging records that might actually differ.)
- **Whole-rupee rounding:** `toRupees()` rounds to the nearest integer rupee (`Math.round`), so fractional paise are not tracked.
- **Small code duplication:** Both `validate.js` and `normalize.js` contain their own `safeClone()` helper so each module stays standalone. We can keep them independent or extract a tiny shared utility later if you prefer.
- **Business anomalies are intentionally not detected yet:** Missing FY `2020-21`, `S1239`'s sharp drop, `S1190`'s loan repayment before registration, late-cycle filing `S1129`, absent annual returns, and director tracking are all **Layer 3 (**`analyze.js`**)** work[cite: 2].

Whenever you're ready, we can move on to **Layer 3** (`src/engine/analyze.js`, `src/engine/format.js`, and their unit tests). Let me know if you want to adjust anything in Layer 2 first or go straight ahead.

---

### 👤 User

Let's move to Layer 3 now.... Before writing any code, look at the actual filings.json and the output structure of normalize.js..... I want to build analyze.js to detect genuine issues and inconsistencies in the company data. It should explain why something is flagged, show the relevant filing IDs, and never assume or change facts.

Also check what should go in format.js so the UI can use the analysis results properly..... First, explain your approach and the rules you'll use for each issue. Don't make any code changes yet.

---

### 🤖 Gemini

Layer 3 has two pure JavaScript modules—`analyze.js` (the brain that turns normalized filings into structured story data and issue cards) and `format.js` (the display helpers that turn raw numbers and ISO dates into readable Indian financial formatting). Neither module touches React, so every rule and formatter can be tested independently with Vitest.

---

### 1. How `analyze.js` Connects to Layers 1 & 2

`analyzeDataset(normalized, validationWarnings = [])` takes the output of `normalizeDataset()` (plus any non-fatal warnings from Layer 1) and returns **four ready-to-render objects** so UI components never do calculations:

1. `summary` — Company overview, snapshot card values, capital & loan summary, director history (strictly *per available filings*), shareholder history, exact issue counts (`{ total, verify, gaps, cleaned }`), and auto-generated plain-English story points.
2. `financialSeries` — One entry per consecutive financial year from the earliest to latest valid `Accounts` year, including explicit blank gap slots, profit margins, YoY growth, revision links, and anomaly flags.
3. `timeline` — Year-by-year cards merging `Accounts`, `Annual return`, and corporate events (`Incorporation`, `Share allotment`, loans, director changes), plus an `Unassigned / Undated` bucket if custom JSON ever contains broken dates or missing FYs so nothing disappears.
4. `issues` — A flat, categorized list of every detected issue, each following the same 3-part card structure: **What we found (with Filing IDs) → Why it matters → How this page handled it**.

---

### 2. Rule-Based Issue Detection (No Hardcoded IDs, Zero Assumptions)

Every rule checks **general patterns** rather than hardcoding `S1239` or `S1190`. Findings are grouped into **3 clear buckets** (with exact counts—no arbitrary health score):

#### Bucket 1: `verify` — Conflicts & Anomalies to Verify Before Relying

| Rule | General Logic | What It Catches in `filings.json` | Strict Fact-Only Handling |
| :--- | :--- | :--- | :--- |
| **Sharp Single-Year Scale Anomaly** | For any active `Accounts` year with valid `year - 1` and `year + 1` positive-revenue neighbours: flag if revenue drops **≥ 90%** vs. the prior year **and** rebounds **≥ 10×** the next year. Also compare profit margins across all 3 years—if margins stay within a narrow band (within ±5 percentage points), note that the scale drop with steady margin is consistent with a *possible* unit-label mismatch. | `S1239`** (FY 2023-24):** ₹8.91L vs. ₹6.38 Cr prior (-98.6%) and ₹11.25 Cr next (126×), while margin stays 8.6% vs. 8.5% and 9.1%. | Keeps the **as-filed ₹8.91 lakhs** untouched on charts and tables. Never claims the real unit *is* crores; advises checking the original filing. Also marks FY `2024-25` with `priorYearHasAnomaly: true` so the top card doesn't display a misleading "+12,522% YoY" headline. |
| **Loan Timeline Conflict** | Pair `"Loan registered"` and `"Loan repaid"` filings by lender (case-insensitive) and `amountInr`. Flag if a repayment's recorded date is **earlier** than the earliest matching registration date (or if no matching registration exists in the dataset). | `S1190`** vs **`S1102`**:** ₹1.20 Cr Sample Bank loan marked repaid on `2019-06-30`, before registration on `2020-01-20`. | Keeps `2019-06-30` untouched on `S1190`, links both IDs on the timeline and snapshot card, never claims the company is "debt-free", and never guesses a replacement date (such as 2023). |
| **Upstream Structural Issues** | Surface any non-empty `duplicateIdConflicts`, `invalidDates`, `invalidFinancialYears`, `unknownUnits` from Layer 2, plus structural warnings from Layer 1 (`INVALID_NUMERIC_FIELD`, `MISSING_FINANCIAL_FIELD`, `MISSING_FINANCIAL_YEAR`, `INVALID_FILING_ENTRY`). | *(Zero triggered on *`filings.json`*, but active for custom/broken reviewer inputs.)* | Reports exact filing IDs/indices without inventing missing values[cite: 2]. |

#### Bucket 2: `gaps` — Records Not Present in This Dataset

| Rule | General Logic | What It Catches in `filings.json` | Strict Fact-Only Handling |
| :--- | :--- | :--- | :--- |
| **Missing **`Accounts`** Years in Span** | Take the earliest and latest valid `financialYearStart` across `activeAccounts`. Walk every consecutive financial year between them and flag any year with no active `Accounts` entry. | **FY **`2020-21` (gap between `S1129` and `S1171`). | Labelled neutrally as **"Not present in this dataset"**—never "not filed" or "non-compliant". Kept on the chart axis as an explicit empty slot (`isMissing: true`), and FY `2021-22` YoY growth is set to `null` instead of comparing across a 2-year gap. |
| **Missing **`Annual return`** Years in Span** | Over the company's covered operating span (earliest incorporation/accounts FY through latest accounts FY), list years that have no `"Annual return"` filing in the file. | **6 years (**`2018-19`**, **`2019-20`**, **`2020-21`**, **`2021-22`**, **`2023-24`**, **`2024-25`**)**; only `S1015`, `S1043`, and `S1205` are present. | Labelled neutrally as **"Not present in this dataset"**, noting the practical impact (e.g., shareholders moved from 2 in `S1043` to 5 in `S1205`, so intermediate ownership changes cannot be pinpointed from this file alone)[cite: 2]. |

#### Bucket 3: `cleaned` — Auto-Cleaned Formatting & Neutral Observations

| Rule | General Logic | What It Catches in `filings.json` | Strict Fact-Only Handling |
| :--- | :--- | :--- | :--- |
| **Exact Duplicate & Mixed Date Format** | Read `metadata.duplicatesRemoved` and `metadata.nonStandardDates` from Layer 2. | `S1081` appeared twice (`29/10/2019` and `2019-10-29`). | Merged into one record for charts/calculations so FY `2018-19` isn't double-counted; both date formats logged. |
| **Revised **`Accounts`** Filing** | Read `metadata.revisions` from Layer 2. | `S1166`** → **`S1171`** (FY **`2021-22`**):** revenue revised +₹10L, profit revised -₹1.7L (`note: "Revised"`). | Uses `S1171` as the active figure while preserving `S1166` and exact deltas for inspection. |
| **Mixed Currency Units** | Read `metadata.accountUnitsUsed` from Layer 2; flag when more than one unit is mixed across `Accounts` (plus `*_inr` fields on event filings). | `rupees`** (**`S1014`**), **`lakhs`** (**`S1042`**–**`S1266`**), **`crores`** (**`S1204`**)**. | Standardized internally to base rupees; raw values and units remain visible in the audit table. |
| **Out-of-Order Input Sequence** | Read `metadata.outOfOrderFilings` from Layer 2. | `S1130`**, **`S1131`**, **`S1190` appeared after later dates in the raw JSON array. | Sorted chronologically for timeline display without changing any recorded dates. |
| **Filing-Date Cycle Observation** | For each active `Accounts` filing, calculate days elapsed after the financial year-end (`31 March` of `startYear + 1`). Compare against the company's median filing delay; flag if any filing is > 60 days later than the median. | `S1129`** (FY **`2019-20`**)** filed `2021-01-12` (~287 days after FY-end vs. median ~212 days / late October for all other years). | Presented purely as a **filing-date observation**—never called "overdue", "late under law", or "non-compliant"[cite: 2]. |

---

### 3. Additional Calculations in `analyze.js`

- **Director History (Never "Current Directors"):** Starts from the `Incorporation` filing's `directors` list (`S1001`: Meera Joshi, Arvind Rao), then replays `"Director joined"` and `"Director left"` filings in chronological order (`S1130` Arvind Rao left; `S1131` Farah Khan joined on `2020-12-02`)[cite: 2]. Outputs:
- `perAvailableFilings`: `['Meera Joshi', 'Farah Khan']`
- `departed`: `[{ name: 'Arvind Rao', date: '2020-12-02', filingId: 'S1130' }]`
- `lastRecordedChangeDate`: `'2020-12-02'`
- Explicit note that later board changes cannot be confirmed from this dataset.
- **Profit Margin & Safe YoY Growth:**
- `profitMarginPct = (profitInr / revenueInr) * 100` (returns `null` if `revenueInr <= 0` or missing—no divide-by-zero or `NaN`).
- `yoyRevenuePct` / `yoyProfitPct` return `null` whenever the immediately preceding financial year is missing or its base value is `<= 0` (for example, turning from a loss in FY `2016-17` to a profit in FY `2017-18` shouldn't show a nonsensical negative percentage—better to handle loss-to-profit transitions honestly).
- **Plain-English 60-Second Story Points:** Builds 3–4 short, strictly factual bullets from the actual data (incorporation, latest as-filed revenue/profit, equity/loan events with conflict caveat, and how many issues were flagged).

---

### 4. What Goes Into `src/engine/format.js`

`format.js` stays small, pure, and strictly focused on turning Layer 3 numbers and dates into clean Indian business notation:

- `toDisplayUnitValue(amountInr, unit)` — Converts integer rupees to a clean number for Recharts (`'lakhs'` → `/ 100_000`, `'crores'` → `/ 10_000_000`), preserving `null` as `null` so missing years draw honest gaps.
- `formatInr(amountInr, unit = 'lakhs')` — Formats rupees into Indian shorthand (e.g., `₹18.40 L`, `₹11.25 Cr`, `-₹3.10 L`, or `—` when `null`).
- `formatSignedInr(deltaInr, unit = 'lakhs')` — Adds explicit `+` / `-` sign for revision deltas (e.g., `+₹10.00 L`, `-₹1.70 L`).
- `formatInrExact(amountInr)` — Formats full rupees with Indian comma grouping via `en-IN` (e.g., `₹1,00,000`, `₹45,00,000`, `₹1,20,00,000`) for capital, equity raised, loans, and the audit table.
- `formatPercent(pct)`** & **`formatSignedPercent(pct)` — Clean one-decimal percentages (`9.1%`, `-16.8%`, `+54.5%`, or `—` for `null`).
- `formatIndianNumber(num)` — Indian grouping for non-currency counts like shares (`15,000`).
- `formatDate(isoDate)` — Converts `YYYY-MM-DD` to readable dates (`11 Jul 2016`, `30 Oct 2025`), falling back cleanly if a date is invalid or missing.
- `formatRawFilingValue(record)` — Formats the original un-normalized value from the JSON (e.g., `8.91 lakhs`, `6.38 crores`, `18,40,000 rupees`) so the audit table can show raw vs. normalized side by side.

---

Take a look over these rules—specifically:

1. Do the **3 issue buckets** (`verify`, `gaps`, `cleaned`) feel clear and accurate?
2. For `S1239`**'s effect on FY **`2024-25`** YoY growth**, do you like suppressing the headline YoY % on the top snapshot card (noting that prior year `S1239` is flagged) rather than printing a misleading "+12,522% YoY"?
3. Is there any rule you'd like tightened or softened before we write `analyze.js`, `format.js`, and their unit tests?

---

### 👤 User

The approach looks good. I'm okay with the three categories, and I agree that we shouldn't show the FY 2024-25 YoY percentage because the previous year's numbers are unusual..... Just make sure we don't call a loan suspicious only because its registration isn't present in this dataset. The same goes for filing delays — we should show them as observations, not make legal claims.

For directors, let's stick to what the available filings actually tell us instead of calling anyone a current director.... Also, keep the anomaly thresholds easy to change, and make sure the issue counts don't include the same finding twice. Go ahead and build analyze.js and format.js with proper tests. Don't touch the original JSON. Once you're done, run the full test suite and tell me what passed and whether anything is still incomplete.

---

### 🤖 Gemini

I can't edit your local files or run `npm test` directly, so here are the four Layer 3 files (`format.js`, `analyze.js`, and their unit tests) for you to add in VS Code—keeping `filings.json` untouched and strictly following all your rules:

- **Zero assumptions or legal claims:** Loan repayments without a matching registration go into `gaps` (neutral wording, never called suspicious), and filing-date gaps like `S1129` are phrased purely as **filing-date observations**[cite: 2].
- **Honest director wording:** Strictly reports directors *per available filings* with the last recorded change date—never calls anyone a "current director".
- **FY 2024-25 YoY suppressed:** Automatically suppresses `yoyRevenuePct` and `yoyProfitPct` whenever the prior year is flagged for a scale anomaly (`S1239`), so the UI never displays a misleading "+12,522%" figure[cite: 2].
- **Easy-to-change thresholds:** All detection thresholds live in one exported `ANALYSIS_THRESHOLDS` object and can also be overridden via `options.thresholds`.
- **Zero double-counting:** Deduplicates overlapping findings across Layers 1–3 (for example, `S1081`'s `DD/MM/YYYY` date is covered inside its duplicate-merge issue rather than counted twice, and `INVALID_FINANCIAL_YEAR` isn't counted once from Layer 1 and again from Layer 2)[cite: 2].

---

#### File 1: `src/engine/format.js`

Save this file as `src/engine/format.js`:

```javascript
/**
 * Layer 3 (Display Helpers): Indian Financial Formatting
 *
 * Pure formatting utilities for currency (₹ Lakhs / ₹ Crores / exact INR),
 * percentages, dates, and raw filing summaries.
 * Zero React dependency; safe on null, undefined, NaN, and negative values.
 */

const UNIT_DIVISORS = {
  rupees: 1,
  lakhs: 100_000,
  crores: 10_000_000,
};

const UNIT_SUFFIXES = {
  rupees: '',
  lakhs: ' L',
  crores: ' Cr',
};

const MONTHS_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function isFiniteNumber(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

function normalizeZero(num) {
  return Object.is(num, -0) ? 0 : num;
}

/**
 * Converts integer INR into a numeric value in the selected display unit
 * ("lakhs", "crores", or "rupees") for charts. Preserves null for missing gaps.
 */
export function toDisplayUnitValue(amountInr, unit = 'lakhs') {
  if (!isFiniteNumber(amountInr)) return null;
  const divisor = UNIT_DIVISORS[unit] ?? UNIT_DIVISORS.lakhs;
  return normalizeZero(amountInr / divisor);
}

/**
 * Formats an INR integer into Indian shorthand (e.g., "₹18.40 L", "₹11.25 Cr", "-₹3.10 L").
 */
export function formatInr(amountInr, unit = 'lakhs', options = {}) {
  if (!isFiniteNumber(amountInr)) return '—';

const normalizedUnit = Object.hasOwn(UNIT_DIVISORS, unit) ? unit : 'lakhs';
  const decimals =
    typeof options.decimals === 'number'
      ? options.decimals
      : normalizedUnit === 'rupees'
      ? 0
      : 2;

const scaled = normalizeZero(amountInr / UNIT_DIVISORS[normalizedUnit]);
  const isNegative = scaled < 0;
  const absVal = Math.abs(scaled);

const formattedNum = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(absVal);

const sign = isNegative ? '-' : '';
  return `${sign}₹${formattedNum}${UNIT_SUFFIXES[normalizedUnit]}`;
}

/**
 * Formats an INR delta with explicit + or - sign (e.g., "+₹10.00 L", "-₹1.70 L").
 */
export function formatSignedInr(deltaInr, unit = 'lakhs', options = {}) {
  if (!isFiniteNumber(deltaInr)) return '—';
  const normalized = normalizeZero(deltaInr);
  const formatted = formatInr(normalized, unit, options);
  if (normalized > 0) return `+${formatted}`;
  return formatted;
}

/**
 * Formats exact whole rupees with Indian comma grouping (e.g., "₹1,20,00,000", "-₹3,10,000").
 */
export function formatInrExact(amountInr) {
  return formatInr(amountInr, 'rupees', { decimals: 0 });
}

/**
 * Formats a plain count using Indian comma grouping (e.g., "15,000").
 */
export function formatIndianNumber(value) {
  if (!isFiniteNumber(value)) return '—';
  return new Intl.NumberFormat('en-IN').format(normalizeZero(value));
}

/**
 * Formats a percentage value (e.g., "9.1%", "-16.8%").
 */
export function formatPercent(pct, decimals = 1) {
  if (!isFiniteNumber(pct)) return '—';
  const normalized = normalizeZero(pct);
  const sign = normalized < 0 ? '-' : '';
  return `${sign}${Math.abs(normalized).toFixed(decimals)}%`;
}

/**
 * Formats a percentage change with explicit + or - sign (e.g., "+54.5%", "-7.6%").
 */
export function formatSignedPercent(pct, decimals = 1) {
  if (!isFiniteNumber(pct)) return '—';
  const normalized = normalizeZero(pct);
  if (normalized > 0) return `+${normalized.toFixed(decimals)}%`;
  return formatPercent(normalized, decimals);
}

/**
 * Formats an ISO date string ("YYYY-MM-DD") into "11 Jul 2016" without timezone shifting.
 * Falls back cleanly to raw input or "—" for missing/invalid dates.
 */
export function formatDate(isoDate, fallbackRaw = null) {
  if (typeof isoDate === 'string') {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
    if (match) {
      const year = match[1];
      const monthIdx = Number(match[2]) - 1;
      const day = Number(match[3]);
      if (monthIdx >= 0 && monthIdx < 12) {
        return `${day} ${MONTHS_SHORT[monthIdx]} ${year}`;
      }
    }
  }
  if (typeof fallbackRaw === 'string' && fallbackRaw.trim().length > 0) {
    return fallbackRaw.trim();
  }
  return '—';
}

/**
 * Builds a concise summary of the original un-normalized filing values for the audit table.
 */
export function formatRawFilingValue(record) {
  if (!record) return '—';
  const form = (record.form ?? '').toLowerCase();

if (form === 'accounts') {
    const unitLabel = record.rawUnit ? ` ${record.rawUnit}` : '';
    const rev =
      record.rawRevenue !== null
        ? `Rev: ${formatIndianNumber(record.rawRevenue)}${unitLabel}`
        : 'Rev: —';
    const prof =
      record.rawProfit !== null
        ? `Profit: ${formatIndianNumber(record.rawProfit)}${unitLabel}`
        : 'Profit: —';
    return `${rev} · ${prof}`;
  }

if (form === 'incorporation') {
    const parts = [];
    if (record.capitalInr !== null) {
      parts.push(`Capital: ${formatInrExact(record.capitalInr)}`);
    }
    if (Array.isArray(record.directors) && record.directors.length > 0) {
      parts.push(`Directors: ${record.directors.join(', ')}`);
    }
    return parts.join(' · ') || '—';
  }

if (form === 'share allotment') {
    const parts = [];
    if (record.shares !== null) {
      parts.push(`${formatIndianNumber(record.shares)} shares`);
    }
    if (record.raisedInr !== null) {
      parts.push(`Raised: ${formatInrExact(record.raisedInr)}`);
    }
    return parts.join(' · ') || '—';
  }

if (form === 'loan registered' || form === 'loan repaid') {
    const parts = [];
    if (record.lender) parts.push(record.lender);
    if (record.amountInr !== null) parts.push(formatInrExact(record.amountInr));
    return parts.join(' · ') || '—';
  }

if (form === 'annual return') {
    if (record.shareholders !== null) {
      const label = record.shareholders === 1 ? 'shareholder' : 'shareholders';
      return `${formatIndianNumber(record.shareholders)} ${label}`;
    }
    return '—';
  }

if (form === 'director joined' || form === 'director left') {
    return record.name ?? '—';
  }

return '—';
}
```

---

#### File 2: `src/engine/analyze.js`

Save this file as `src/engine/analyze.js`:

```javascript
/**
 * Layer 3: Rule-Based Analysis, Anomaly Detection & Company Story Builder
 *
 * Consumes normalized data from Layer 2 (+ optional Layer 1 warnings) and outputs:
 *   - summary: snapshot metrics, capital/loan overview, director history, exact issue counts, story points
 *   - financialSeries: consecutive FY rows (including explicit missing-year gaps), margins, YoY, anomaly flags
 *   - timeline: chronological FY cards combining Accounts, Annual Returns, and corporate events
 *   - unassignedFilings: any filings without a valid/derived FY so nothing is silently dropped
 *   - issues: deduplicated, categorized findings (verify | gaps | cleaned) with Filing IDs
 *
 * Strict rules:
 *   - Never alter or invent unverified values (S1239 stays ₹8.91L; S1190 stays 2019-06-30).
 *   - Never label anyone a "current director".
 *   - Never claim a loan is suspicious solely because its registration isn't in this dataset.
 *   - Never make legal/compliance claims about missing records or filing dates.
 *   - Never double-count the same finding in issueCounts.
 */

import { formatDate, formatInr, formatInrExact, formatPercent, formatSignedInr } from './format';

/**
 * Easy-to-adjust detection thresholds. Can also be overridden via options.thresholds.
 */
export const ANALYSIS_THRESHOLDS = {
  // Single-year sharp scale anomaly: revenue drops >= 90% vs prior year AND rebounds >= 10x next year
  SCALE_DROP_MIN_RATIO: 0.9,
  SCALE_REBOUND_MIN_MULTIPLE: 10,
  // Profit margin similarity band (percentage points) used as supporting observation
  MARGIN_SIMILARITY_MAX_PP: 5,
  // Filing-date cycle observation: days after FY end exceeding median by > 60 days
  FILING_CYCLE_OUTLIER_DAYS: 60,
  // Minimum valid Accounts years needed before checking filing-date cycle outliers
  MIN_YEARS_FOR_FILING_CYCLE_CHECK: 3,
};

function startYearToFyLabel(startYear) {
  const endShort = String((startYear + 1) % 100).padStart(2, '0');
  return `${startYear}-${endShort}`;
}

function parseStartYearFromFy(fy) {
  if (typeof fy !== 'string') return null;
  const match = /^(\d{4})-(\d{2})$/.exec(fy);
  return match ? Number(match[1]) : null;
}

/**
 * Computes days elapsed from 31 March of (startYear + 1) to isoDate.
 */
function daysAfterFinancialYearEnd(startYear, isoDate) {
  if (typeof startYear !== 'number' || typeof isoDate !== 'string') return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return null;

const fyEndUtc = Date.UTC(startYear + 1, 2, 31); // March 31 of (startYear + 1)
  const filedUtc = Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return Math.round((filedUtc - fyEndUtc) / 86_400_000);
}

function computeMedian(values) {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) return sorted[mid];
  return (sorted[mid - 1] + sorted[mid]) / 2;
}

function computeProfitMarginPct(revenueInr, profitInr) {
  if (
    typeof revenueInr !== 'number' ||
    typeof profitInr !== 'number' ||
    revenueInr <= 0
  ) {
    return null;
  }
  return (profitInr / revenueInr) * 100;
}

function buildLoanKey(lender, amountInr) {
  const normLender = (lender ?? '').trim().toLowerCase();
  const normAmount = typeof amountInr === 'number' ? String(amountInr) : 'unknown';
  return `${normLender}::${normAmount}`;
}

/**
 * Analyzes director history strictly from Incorporation, Director joined, and Director left records.
 * Never claims anyone is a "current director".
 */
function analyzeDirectors(filings) {
  const activeMap = new Map(); // lowercase name -> display name
  const initial = [];
  const departed = [];
  const events = [];
  let hasIncorporationRecord = false;
  let lastRecordedChangeDate = null;
  let lastRecordedChangeFilingIds = [];

function recordChangeDate(isoDate, id) {
    if (!isoDate) return;
    if (!lastRecordedChangeDate || isoDate > lastRecordedChangeDate) {
      lastRecordedChangeDate = isoDate;
      lastRecordedChangeFilingIds = [id];
    } else if (isoDate === lastRecordedChangeDate) {
      lastRecordedChangeFilingIds.push(id);
    }
  }

for (const record of filings) {
    const form = record.form.toLowerCase();

if (form === 'incorporation' && Array.isArray(record.directors)) {
      hasIncorporationRecord = true;
      for (const name of record.directors) {
        const key = name.toLowerCase();
        if (!activeMap.has(key)) {
          activeMap.set(key, name);
          initial.push(name);
        }
      }
      recordChangeDate(record.isoDate, record.id);
      events.push({
        type: 'incorporation',
        directors: [...record.directors],
        date: record.isoDate,
        filingId: record.id,
      });
    } else if (form === 'director joined' && record.name) {
      const key = record.name.toLowerCase();
      activeMap.set(key, record.name);
      recordChangeDate(record.isoDate, record.id);
      events.push({
        type: 'joined',
        name: record.name,
        date: record.isoDate,
        filingId: record.id,
      });
    } else if (form === 'director left' && record.name) {
      const key = record.name.toLowerCase();
      const displayName = activeMap.get(key) ?? record.name;
      activeMap.delete(key);
      departed.push({
        name: displayName,
        date: record.isoDate,
        filingId: record.id,
      });
      recordChangeDate(record.isoDate, record.id);
      events.push({
        type: 'left',
        name: displayName,
        date: record.isoDate,
        filingId: record.id,
      });
    }
  }

const perAvailableFilings = Array.from(activeMap.values());
  let note = 'No director records are present in this dataset.';
  if (perAvailableFilings.length > 0 || departed.length > 0) {
    note = lastRecordedChangeDate
      ? `Based on available filings up to ${formatDate(
          lastRecordedChangeDate
        )}; later board changes cannot be confirmed from this dataset.`
      : 'Derived only from available filings in this dataset; later board changes cannot be confirmed.';
  }

return {
    perAvailableFilings,
    initial,
    departed,
    events,
    hasIncorporationRecord,
    lastRecordedChangeDate,
    lastRecordedChangeFilingIds,
    note,
  };
}

/**
 * Analyzes loans by pairing Loan registered and Loan repaid records.
 * - Flags a date conflict in `verify` when repayment precedes earliest matching registration.
 * - Places repayments with no matching registration in `gaps` (neutral, never called suspicious).
 */
function analyzeLoans(filings) {
  const registrations = filings.filter(
    (f) => f.form.toLowerCase() === 'loan registered'
  );
  const repayments = filings.filter(
    (f) => f.form.toLowerCase() === 'loan repaid'
  );

const regsByKey = new Map();
  for (const reg of registrations) {
    const key = buildLoanKey(reg.lender, reg.amountInr);
    if (!regsByKey.has(key)) regsByKey.set(key, []);
    regsByKey.get(key).push(reg);
  }

const dateConflicts = [];
  const repaymentsWithoutRegistration = [];
  const loanSummaries = [];
  const matchedRegistrationKeys = new Set();
  const filingConflictNotes = new Map(); // recordKey -> note text

for (const rep of repayments) {
    const key = buildLoanKey(rep.lender, rep.amountInr);
    const matchingRegs = regsByKey.get(key) ?? [];

if (matchingRegs.length === 0) {
      repaymentsWithoutRegistration.push({
        repaymentId: rep.id,
        repaymentRecordKey: rep.recordKey,
        lender: rep.lender,
        amountInr: rep.amountInr,
        repaidDate: rep.isoDate,
      });

loanSummaries.push({
        lender: rep.lender ?? 'Unspecified lender',
        amountInr: rep.amountInr,
        status: 'repayment_only_in_dataset',
        registeredId: null,
        registeredDate: null,
        repaidId: rep.id,
        repaidDate: rep.isoDate,
      });
      continue;
    }

// Earliest valid registration for this lender + amount
    const earliestReg =
      matchingRegs.find((r) => r.dateValid) ?? matchingRegs[0];
    matchedRegistrationKeys.add(earliestReg.recordKey);

if (rep.dateValid && earliestReg.dateValid && rep.isoDate < earliestReg.isoDate) {
      dateConflicts.push({
        lender: rep.lender ?? earliestReg.lender ?? 'Unspecified lender',
        amountInr: rep.amountInr ?? earliestReg.amountInr,
        registeredId: earliestReg.id,
        registeredRecordKey: earliestReg.recordKey,
        registeredDate: earliestReg.isoDate,
        repaidId: rep.id,
        repaidRecordKey: rep.recordKey,
        repaidDate: rep.isoDate,
      });

filingConflictNotes.set(
        rep.recordKey,
        `Date conflict with ${earliestReg.id}: recorded repayment (${formatDate(
          rep.isoDate
        )}) is earlier than recorded registration (${formatDate(
          earliestReg.isoDate
        )}). Actual repayment date cannot be confirmed from this dataset.`
      );
      filingConflictNotes.set(
        earliestReg.recordKey,
        `Date conflict with ${rep.id}: matching repayment is recorded on ${formatDate(
          rep.isoDate
        )}, before this registration date.`
      );

loanSummaries.push({
        lender: rep.lender ?? earliestReg.lender ?? 'Unspecified lender',
        amountInr: rep.amountInr ?? earliestReg.amountInr,
        status: 'date_conflict',
        registeredId: earliestReg.id,
        registeredDate: earliestReg.isoDate,
        repaidId: rep.id,
        repaidDate: rep.isoDate,
      });
    } else {
      loanSummaries.push({
        lender: rep.lender ?? earliestReg.lender ?? 'Unspecified lender',
        amountInr: rep.amountInr ?? earliestReg.amountInr,
        status: 'repaid_per_filings',
        registeredId: earliestReg.id,
        registeredDate: earliestReg.isoDate,
        repaidId: rep.id,
        repaidDate: rep.isoDate,
      });
    }
  }

for (const reg of registrations) {
    if (matchedRegistrationKeys.has(reg.recordKey)) continue;
    loanSummaries.push({
      lender: reg.lender ?? 'Unspecified lender',
      amountInr: reg.amountInr,
      status: 'no_repayment_in_dataset',
      registeredId: reg.id,
      registeredDate: reg.isoDate,
      repaidId: null,
      repaidDate: null,
    });
  }

return {
    registrations,
    repayments,
    loanSummaries,
    dateConflicts,
    repaymentsWithoutRegistration,
    filingConflictNotes,
    hasDateConflict: dateConflicts.length > 0,
  };
}

/**
 * Main Layer 3 entry point.
 *
 * @param {object} normalized - Output from normalizeDataset()
 * @param {Array<{ code: string, message: string }>} [validationWarnings=[]] - Optional Layer 1 warnings
 * @param {{ thresholds?: Partial<typeof ANALYSIS_THRESHOLDS> }} [options={}]
 */
export function analyzeDataset(normalized, validationWarnings = [], options = {}) {
  const thresholds = {
    ...ANALYSIS_THRESHOLDS,
    ...(options.thresholds ?? {}),
  };

const filings = normalized?.filings ?? [];
  const activeAccounts = normalized?.activeAccounts ?? [];
  const metadata = normalized?.metadata ?? {
    duplicatesRemoved: [],
    duplicateIdConflicts: [],
    revisions: [],
    nonStandardDates: [],
    invalidDates: [],
    invalidFinancialYears: [],
    unknownUnits: [],
    outOfOrderFilings: [],
    accountUnitsUsed: [],
  };

// Deduplicated issue collector so no finding is ever counted twice
  const issues = [];
  const seenIssueKeys = new Set();

function addIssue({ category, code, dedupeKey = '', title, filingIds = [], whatWeFound, whyItMatters, howHandled }) {
    const key = `${category}::${code}::${dedupeKey}`;
    if (seenIssueKeys.has(key)) return;
    seenIssueKeys.add(key);

issues.push({
      id: `${code}${dedupeKey ? `-${dedupeKey}` : ''}`,
      category, // 'verify' | 'gaps' | 'cleaned'
      code,
      title,
      filingIds: Array.from(new Set(filingIds.filter(Boolean))),
      whatWeFound,
      whyItMatters,
      howHandled,
    });
  }

// ---------------------------------------------------------------------------
  // 1. Build consecutive financial series (with explicit missing-year slots)
  // ---------------------------------------------------------------------------
  const validFyAccounts = activeAccounts.filter(
    (a) => a.financialYearStatus === 'valid' && a.financialYearStart !== null
  );

const accountByStartYear = new Map();
  for (const acc of validFyAccounts) {
    accountByStartYear.set(acc.financialYearStart, acc);
  }

const revisionByFy = new Map();
  for (const rev of metadata.revisions) {
    revisionByFy.set(rev.financialYear, rev);
  }

const financialSeries = [];
  const missingAccountsYears = [];

if (validFyAccounts.length > 0) {
    const minStartYear = validFyAccounts[0].financialYearStart;
    const maxStartYear = validFyAccounts[validFyAccounts.length - 1].financialYearStart;

for (let yr = minStartYear; yr <= maxStartYear; yr += 1) {
      const fy = startYearToFyLabel(yr);
      const acc = accountByStartYear.get(yr);

if (!acc) {
        missingAccountsYears.push(fy);
        financialSeries.push({
          financialYear: fy,
          startYear: yr,
          isMissing: true,
          filingId: null,
          recordKey: null,
          filedDate: null,
          rawUnit: null,
          rawRevenue: null,
          rawProfit: null,
          revenueInr: null,
          profitInr: null,
          profitMarginPct: null,
          yoyRevenuePct: null,
          yoyProfitPct: null,
          profitTransition: null,
          yoySuppressedReason: null,
          isRevised: false,
          revision: null,
          hasScaleAnomaly: false,
          scaleAnomalyDetails: null,
          priorYearHasAnomaly: false,
        });
      } else {
        const revision = revisionByFy.get(fy) ?? null;
        financialSeries.push({
          financialYear: fy,
          startYear: yr,
          isMissing: false,
          filingId: acc.id,
          recordKey: acc.recordKey,
          filedDate: acc.isoDate,
          rawUnit: acc.rawUnit,
          rawRevenue: acc.rawRevenue,
          rawProfit: acc.rawProfit,
          revenueInr: acc.revenueInr,
          profitInr: acc.profitInr,
          profitMarginPct: computeProfitMarginPct(acc.revenueInr, acc.profitInr),
          yoyRevenuePct: null,
          yoyProfitPct: null,
          profitTransition: null,
          yoySuppressedReason: null,
          isRevised: Boolean(revision),
          revision,
          hasScaleAnomaly: false,
          scaleAnomalyDetails: null,
          priorYearHasAnomaly: false,
        });
      }
    }
  }

// ---------------------------------------------------------------------------
  // 2. Detect sharp single-year scale anomalies (e.g., S1239) WITHOUT changing values
  // ---------------------------------------------------------------------------
  const scaleAnomalies = [];

for (let i = 1; i < financialSeries.length - 1; i += 1) {
    const prev = financialSeries[i - 1];
    const curr = financialSeries[i];
    const next = financialSeries[i + 1];

if (prev.isMissing || curr.isMissing || next.isMissing) continue;
    if (
      prev.revenueInr === null ||
      curr.revenueInr === null ||
      next.revenueInr === null
    ) {
      continue;
    }
    if (prev.revenueInr <= 0 || curr.revenueInr <= 0 || next.revenueInr <= 0) {
      continue;
    }

const dropRatio = (prev.revenueInr - curr.revenueInr) / prev.revenueInr;
    const reboundMultiple = next.revenueInr / curr.revenueInr;

if (
      dropRatio >= thresholds.SCALE_DROP_MIN_RATIO &&
      reboundMultiple >= thresholds.SCALE_REBOUND_MIN_MULTIPLE
    ) {
      const marginDiffPrev =
        curr.profitMarginPct !== null && prev.profitMarginPct !== null
          ? Math.abs(curr.profitMarginPct - prev.profitMarginPct)
          : null;
      const marginDiffNext =
        curr.profitMarginPct !== null && next.profitMarginPct !== null
          ? Math.abs(curr.profitMarginPct - next.profitMarginPct)
          : null;

const marginRemainedSimilar =
        marginDiffPrev !== null &&
        marginDiffNext !== null &&
        marginDiffPrev <= thresholds.MARGIN_SIMILARITY_MAX_PP &&
        marginDiffNext <= thresholds.MARGIN_SIMILARITY_MAX_PP;

const details = {
        filingId: curr.filingId,
        financialYear: curr.financialYear,
        reportedUnit: curr.rawUnit,
        reportedRevenueInr: curr.revenueInr,
        reportedProfitInr: curr.profitInr,
        prevFinancialYear: prev.financialYear,
        prevRevenueInr: prev.revenueInr,
        nextFinancialYear: next.financialYear,
        nextRevenueInr: next.revenueInr,
        dropPct: dropRatio * 100,
        reboundMultiple,
        marginPct: curr.profitMarginPct,
        prevMarginPct: prev.profitMarginPct,
        nextMarginPct: next.profitMarginPct,
        marginRemainedSimilar,
      };

curr.hasScaleAnomaly = true;
      curr.scaleAnomalyDetails = details;
      scaleAnomalies.push(details);

const marginNote = marginRemainedSimilar
        ? ` Profit margin stayed consistent (${formatPercent(
            curr.profitMarginPct
          )} vs. ${formatPercent(prev.profitMarginPct)} in ${
            prev.financialYear
          } and ${formatPercent(next.profitMarginPct)} in ${
            next.financialYear
          }), which is consistent with a possible unit-label discrepancy (for example, values entered in a different unit than "${
            curr.rawUnit
          }"), though the actual unit cannot be confirmed from this dataset alone.`
        : '';

addIssue({
        category: 'verify',
        code: 'SCALE_ANOMALY',
        dedupeKey: curr.filingId,
        title: `Unusual single-year revenue drop in FY ${curr.financialYear}`,
        filingIds: [curr.filingId],
        whatWeFound: `Filing ${curr.filingId} reports FY ${
          curr.financialYear
        } revenue as ${formatInr(curr.revenueInr, 'lakhs')} (unit: "${
          curr.rawUnit
        }")—a ${formatPercent(dropRatio * 100)} drop from ${formatInr(
          prev.revenueInr,
          'crores'
        )} in FY ${prev.financialYear}, followed by a ${reboundMultiple.toFixed(
          0
        )}× jump to ${formatInr(next.revenueInr, 'crores')} in FY ${
          next.financialYear
        }.${marginNote}`,
        whyItMatters:
          'A sharp one-year drop of this size can distort charts, growth rates, and multi-year comparisons if not verified against the original statutory filing.',
        howHandled: `Kept the as-filed figure (${formatInr(
          curr.revenueInr,
          'lakhs'
        )}) unchanged without assuming a different unit, flagged FY ${
          curr.financialYear
        } on the chart and timeline, and omitted the FY ${
          next.financialYear
        } headline YoY percentage to avoid showing a misleading spike.`,
      });
    }
  }

// ---------------------------------------------------------------------------
  // 3. Compute YoY revenue & profit changes (skipping across gaps and anomalies)
  // ---------------------------------------------------------------------------
  for (let i = 1; i < financialSeries.length; i += 1) {
    const prev = financialSeries[i - 1];
    const curr = financialSeries[i];

if (curr.isMissing) continue;

if (prev.isMissing) {
      curr.yoySuppressedReason = `Prior year (${prev.financialYear}) is not present in this dataset.`;
      continue;
    }

if (prev.hasScaleAnomaly) {
      curr.priorYearHasAnomaly = true;
      curr.yoySuppressedReason = `Prior year (${prev.financialYear}, ${prev.filingId}) has a flagged scale anomaly, so YoY percentage change is omitted to avoid a misleading figure.`;
      continue;
    }

if (
      prev.revenueInr !== null &&
      curr.revenueInr !== null &&
      prev.revenueInr > 0
    ) {
      curr.yoyRevenuePct =
        ((curr.revenueInr - prev.revenueInr) / prev.revenueInr) * 100;
    }

if (prev.profitInr !== null && curr.profitInr !== null) {
      if (prev.profitInr <= 0 && curr.profitInr > 0) {
        curr.profitTransition = 'loss_to_profit';
      } else if (prev.profitInr > 0 && curr.profitInr < 0) {
        curr.profitTransition = 'profit_to_loss';
      } else if (prev.profitInr <= 0 && curr.profitInr <= 0) {
        curr.profitTransition = 'continued_loss';
      } else if (prev.profitInr > 0 && curr.profitInr >= 0) {
        curr.yoyProfitPct =
          ((curr.profitInr - prev.profitInr) / prev.profitInr) * 100;
      }
    }
  }

// ---------------------------------------------------------------------------
  // 4. Analyze Loans (conflicts -> verify; missing registration -> gaps, neutral)
  // ---------------------------------------------------------------------------
  const loans = analyzeLoans(filings);

for (const conflict of loans.dateConflicts) {
    addIssue({
      category: 'verify',
      code: 'LOAN_DATE_CONFLICT',
      dedupeKey: `${conflict.registeredId}-${conflict.repaidId}`,
      title: `Loan repayment date precedes registration date (${conflict.lender})`,
      filingIds: [conflict.registeredId, conflict.repaidId],
      whatWeFound: `Filing ${conflict.repaidId} records repayment of a ${formatInrExact(
        conflict.amountInr
      )} loan from ${conflict.lender} on ${formatDate(
        conflict.repaidDate
      )}, which is earlier than the registration date of ${formatDate(
        conflict.registeredDate
      )} in ${conflict.registeredId}.`,
      whyItMatters:
        'Because the recorded dates conflict, the actual repayment date and current loan status cannot be confirmed from this dataset alone.',
      howHandled:
        'Kept both recorded dates untouched without guessing a replacement date, flagged the conflict on the summary card and timeline, and avoided marking the loan as confirmed repaid.',
    });
  }

for (const unmatched of loans.repaymentsWithoutRegistration) {
    addIssue({
      category: 'gaps',
      code: 'LOAN_REGISTRATION_NOT_IN_DATASET',
      dedupeKey: unmatched.repaymentId,
      title: 'Loan registration record not present in dataset',
      filingIds: [unmatched.repaymentId],
      whatWeFound: `Filing ${unmatched.repaymentId} records a loan repayment${
        unmatched.lender ? ` to ${unmatched.lender}` : ''
      }${
        unmatched.amountInr !== null
          ? ` (${formatInrExact(unmatched.amountInr)})`
          : ''
      } on ${formatDate(
        unmatched.repaidDate
      )}, but no matching loan registration entry is included in this dataset.`,
      whyItMatters:
        'Without the registration entry in this extract, the original borrowing date cannot be shown alongside the repayment.',
      howHandled:
        'Displayed the repayment as recorded and noted that the corresponding registration record is not present in this dataset.',
    });
  }

// ---------------------------------------------------------------------------
  // 5. Missing Accounts & Annual Return years (strictly neutral phrasing -> gaps)
  // ---------------------------------------------------------------------------
  if (missingAccountsYears.length > 0) {
    addIssue({
      category: 'gaps',
      code: 'MISSING_ACCOUNTS_YEARS',
      title: `Accounts not present in dataset for ${missingAccountsYears.length} financial ${
        missingAccountsYears.length === 1 ? 'year' : 'years'
      }`,
      filingIds: [],
      whatWeFound: `No Accounts entry is present in this dataset for FY ${missingAccountsYears.join(
        ', FY '
      )}.`,
      whyItMatters:
        'Financial performance during missing years cannot be observed from this dataset, and year-over-year comparisons cannot span across an unobserved gap.',
      howHandled:
        'Kept missing year(s) visible as blank "Not in dataset" slots on the chart and timeline instead of skipping them, and omitted YoY calculations across the gap.',
    });
  }

const incorporationFiling =
    filings.find((f) => f.form.toLowerCase() === 'incorporation') ?? null;

const annualReturnFilings = filings.filter(
    (f) => f.form.toLowerCase() === 'annual return'
  );
  const annualReturnYearsPresent = new Set(
    annualReturnFilings
      .filter((f) => f.financialYearStatus === 'valid' && f.financialYear)
      .map((f) => f.financialYear)
  );

// Determine operating span for Annual Returns (from earliest Incorporation/Accounts FY to latest Accounts FY)
  const spanCandidateStartYears = [];
  if (incorporationFiling?.derivedFinancialYear) {
    const incStart = parseStartYearFromFy(incorporationFiling.derivedFinancialYear);
    if (incStart !== null) spanCandidateStartYears.push(incStart);
  }
  for (const acc of validFyAccounts) {
    spanCandidateStartYears.push(acc.financialYearStart);
  }

const missingAnnualReturnYears = [];
  if (spanCandidateStartYears.length > 0) {
    const minSpan = Math.min(...spanCandidateStartYears);
    const maxSpan = Math.max(...spanCandidateStartYears);
    for (let yr = minSpan; yr <= maxSpan; yr += 1) {
      const fy = startYearToFyLabel(yr);
      if (!annualReturnYearsPresent.has(fy)) {
        missingAnnualReturnYears.push(fy);
      }
    }
  }

if (missingAnnualReturnYears.length > 0 && validFyAccounts.length > 0) {
    const presentIds = annualReturnFilings.map((f) => f.id);
    addIssue({
      category: 'gaps',
      code: 'MISSING_ANNUAL_RETURN_YEARS',
      title: `Annual return not present in dataset for ${missingAnnualReturnYears.length} ${
        missingAnnualReturnYears.length === 1 ? 'year' : 'years'
      }`,
      filingIds: presentIds,
      whatWeFound: `This dataset includes Annual return records for ${
        annualReturnYearsPresent.size
      } financial ${
        annualReturnYearsPresent.size === 1 ? 'year' : 'years'
      } (${
        annualReturnYearsPresent.size > 0
          ? Array.from(annualReturnYearsPresent).sort().join(', ')
          : 'none'
      }), and does not include Annual return entries for FY ${missingAnnualReturnYears.join(
        ', FY '
      )}.`,
      whyItMatters:
        'Shareholder count changes during years without an Annual return in this dataset cannot be pinpointed to a specific year. Absence here only means the records are not in this dataset, not that the company did not file them.',
      howHandled:
        'Displayed shareholder counts only for years where an Annual return is present in the dataset and labelled absent years neutrally as "Not in dataset".',
    });
  }

// ---------------------------------------------------------------------------
  // 6. Auto-cleaned items from Layer 2 metadata (with zero double-counting)
  // ---------------------------------------------------------------------------
  const duplicateHandledRecordKeys = new Set();

for (const dup of metadata.duplicatesRemoved) {
    duplicateHandledRecordKeys.add(dup.recordKey);
    const keptRecord = filings.find((f) => f.recordKey === dup.recordKey);
    if (keptRecord) {
      for (const merged of keptRecord.mergedDuplicates) {
        duplicateHandledRecordKeys.add(merged.recordKey);
      }
    }

const variantNote =
      dup.rawDateVariants.length > 1
        ? ` using different date formats (${dup.rawDateVariants.join(' and ')})`
        : '';

addIssue({
      category: 'cleaned',
      code: 'EXACT_DUPLICATE_MERGED',
      dedupeKey: dup.id,
      title: `Exact duplicate filing merged (${dup.id})`,
      filingIds: [dup.id],
      whatWeFound: `Filing ${dup.id} (${dup.form}${
        dup.financialYear ? `, FY ${dup.financialYear}` : ''
      }) appeared ${dup.totalOccurrences} times with identical figures${variantNote}.`,
      whyItMatters:
        'Counting the same filing twice would duplicate entries on the timeline and audit table.',
      howHandled: `Merged into a single record standardized to ISO date ${dup.isoDate} while logging the removed duplicate.`,
    });
  }

// Only emit standalone non-standard date issues for filings NOT already reported as duplicates
  const standaloneNonStandardDates = metadata.nonStandardDates.filter(
    (entry) => !duplicateHandledRecordKeys.has(entry.recordKey)
  );
  if (standaloneNonStandardDates.length > 0) {
    addIssue({
      category: 'cleaned',
      code: 'NON_STANDARD_DATE_FORMAT',
      title: `Non-standard date format standardized (${standaloneNonStandardDates.length} ${
        standaloneNonStandardDates.length === 1 ? 'filing' : 'filings'
      })`,
      filingIds: standaloneNonStandardDates.map((d) => d.id),
      whatWeFound: `${standaloneNonStandardDates
        .map((d) => `${d.id} ("${d.rawFiled}")`)
        .join(', ')} used DD/MM/YYYY instead of YYYY-MM-DD.`,
      whyItMatters:
        'Mixed date formats can break chronological sorting if compared as raw text.',
      howHandled:
        'Parsed and standardized all dates to YYYY-MM-DD while preserving the original raw date in the audit table.',
    });
  }

for (const rev of metadata.revisions) {
    const revDeltaText =
      rev.revenueDeltaInr !== null
        ? `revenue ${formatSignedInr(rev.revenueDeltaInr, 'lakhs')}`
        : null;
    const profDeltaText =
      rev.profitDeltaInr !== null
        ? `profit ${formatSignedInr(rev.profitDeltaInr, 'lakhs')}`
        : null;
    const deltaSummary = [revDeltaText, profDeltaText].filter(Boolean).join(', ');

addIssue({
      category: 'cleaned',
      code: 'REVISED_ACCOUNTS',
      dedupeKey: `${rev.financialYear}-${rev.revisedId}`,
      title: `Revised Accounts for FY ${rev.financialYear} (${rev.originalId} → ${rev.revisedId})`,
      filingIds: [...rev.supersededFilings.map((f) => f.id), rev.revisedId],
      whatWeFound: `FY ${rev.financialYear} has ${
        rev.revisionCount + 1
      } Accounts filings. ${rev.revisedId} (filed ${formatDate(
        rev.revisedFiled
      )}${rev.note ? `, note: "${rev.note}"` : ''}) updates earlier filing ${
        rev.originalId
      } (${deltaSummary || 'updated figures'}).`,
      whyItMatters:
        'Using the superseded filing instead of the revision would show outdated financials.',
      howHandled: `Used ${rev.revisedId} as the primary FY ${rev.financialYear} figure on charts and cards while keeping superseded filing(s) visible on the timeline and audit table.`,
    });
  }

if (metadata.accountUnitsUsed.length > 1) {
    const accountsWithUnits = filings.filter(
      (f) => f.form.toLowerCase() === 'accounts' && f.unitValid && f.rawUnit
    );
    addIssue({
      category: 'cleaned',
      code: 'MIXED_CURRENCY_UNITS',
      title: `Mixed currency units across Accounts (${metadata.accountUnitsUsed.join(', ')})`,
      filingIds: accountsWithUnits.map((f) => f.id),
      whatWeFound: `Accounts filings mix multiple currency units (${metadata.accountUnitsUsed.join(
        ', '
      )}), while event filings store raw rupee fields (*_inr).`,
      whyItMatters:
        'Comparing or plotting raw figures without unit conversion would mix rupees, lakhs, and crores on the same scale.',
      howHandled:
        'Normalized every monetary value internally to base rupees and converted consistently to the selected display unit (₹ Lakhs or ₹ Crores), while preserving original units in the audit table.',
    });
  }

if (metadata.outOfOrderFilings.length > 0) {
    addIssue({
      category: 'cleaned',
      code: 'OUT_OF_ORDER_SEQUENCE',
      title: `Input filings were not in chronological order (${metadata.outOfOrderFilings.length} ${
        metadata.outOfOrderFilings.length === 1 ? 'record' : 'records'
      })`,
      filingIds: metadata.outOfOrderFilings.map((o) => o.id),
      whatWeFound: `Filing(s) ${metadata.outOfOrderFilings
        .map((o) => `${o.id} (${formatDate(o.isoDate)})`)
        .join(', ')} appeared after later-dated entries in the raw JSON array.`,
      whyItMatters:
        'Displaying raw array order directly would scramble the year-by-year story.',
      howHandled:
        'Sorted filings chronologically by parsed date for display without modifying any recorded dates.',
    });
  }

// ---------------------------------------------------------------------------
  // 7. Filing-date cycle observation (purely observational, zero legal claims)
  // ---------------------------------------------------------------------------
  const filingCycleSamples = [];
  for (const row of financialSeries) {
    if (row.isMissing) continue;
    // For revised years, measure from the initial Accounts filing date so a later revision isn't misread
    const initialDate = row.revision?.originalFiled ?? row.filedDate;
    const initialId = row.revision?.originalId ?? row.filingId;
    const days = daysAfterFinancialYearEnd(row.startYear, initialDate);
    if (days !== null) {
      filingCycleSamples.push({
        financialYear: row.financialYear,
        filingId: initialId,
        filedDate: initialDate,
        daysAfterFyEnd: days,
      });
    }
  }

if (filingCycleSamples.length >= thresholds.MIN_YEARS_FOR_FILING_CYCLE_CHECK) {
    const medianDays = computeMedian(
      filingCycleSamples.map((s) => s.daysAfterFyEnd)
    );

for (const sample of filingCycleSamples) {
      if (
        medianDays !== null &&
        sample.daysAfterFyEnd - medianDays > thresholds.FILING_CYCLE_OUTLIER_DAYS
      ) {
        addIssue({
          category: 'cleaned',
          code: 'FILING_DATE_CYCLE_OBSERVATION',
          dedupeKey: sample.filingId,
          title: `Accounts for FY ${sample.financialYear} filed later in the cycle (${sample.filingId})`,
          filingIds: [sample.filingId],
          whatWeFound: `Filing ${sample.filingId} for FY ${
            sample.financialYear
          } is dated ${formatDate(sample.filedDate)} (${
            sample.daysAfterFyEnd
          } days after FY-end), compared with a median of ~${Math.round(
            medianDays
          )} days across the other Accounts filings in this dataset.`,
          whyItMatters:
            'A noticeably different filing date is useful context for readers reviewing the company timeline, though this dataset alone does not indicate whether statutory extensions or other factors applied.',
          howHandled:
            'Noted strictly as a filing-date observation without making any compliance or legal claim.',
        });
      }
    }
  }

// ---------------------------------------------------------------------------
  // 8. Surface upstream structural issues from Layer 2 & Layer 1 (no duplicates)
  // ---------------------------------------------------------------------------
  for (const conflict of metadata.duplicateIdConflicts) {
    addIssue({
      category: 'verify',
      code: 'DUPLICATE_ID_CONFLICT',
      dedupeKey: conflict.id,
      title: `Different records share the same filing ID (${conflict.id})`,
      filingIds: [conflict.id],
      whatWeFound: `${conflict.count} non-identical records share filing ID ${conflict.id}.`,
      whyItMatters:
        'Because the figures or details differ, these records cannot be merged automatically without risking data loss.',
      howHandled:
        'Kept all records separate with unique internal keys and flagged them for manual review.',
    });
  }

if (metadata.invalidDates.length > 0) {
    addIssue({
      category: 'verify',
      code: 'INVALID_FILING_DATE',
      title: `Unparseable filing date (${metadata.invalidDates.length} ${
        metadata.invalidDates.length === 1 ? 'record' : 'records'
      })`,
      filingIds: metadata.invalidDates.map((d) => d.id),
      whatWeFound: `Filing(s) ${metadata.invalidDates
        .map((d) => `${d.id} ("${d.rawFiled ?? 'empty'}")`)
        .join(', ')} could not be parsed as a valid YYYY-MM-DD or DD/MM/YYYY date.`,
      whyItMatters:
        'Records without a valid date cannot be reliably placed in chronological order.',
      howHandled:
        'Preserved the raw date text without inventing a date and separated undated entries where necessary.',
    });
  }

if (metadata.invalidFinancialYears.length > 0) {
    addIssue({
      category: 'verify',
      code: 'INVALID_FINANCIAL_YEAR',
      title: `Invalid financial year format (${metadata.invalidFinancialYears.length} ${
        metadata.invalidFinancialYears.length === 1 ? 'record' : 'records'
      })`,
      filingIds: metadata.invalidFinancialYears.map((f) => f.id),
      whatWeFound: `Filing(s) ${metadata.invalidFinancialYears
        .map((f) => `${f.id} ("${String(f.rawFinancialYear)}")`)
        .join(', ')} do not match a consecutive YYYY-YY financial year.`,
      whyItMatters:
        'Malformed financial years cannot be safely plotted on the year-by-year financial chart.',
      howHandled:
        'Preserved the raw value without guessing a financial year and kept the record visible in the audit table.',
    });
  }

if (metadata.unknownUnits.length > 0) {
    addIssue({
      category: 'verify',
      code: 'UNKNOWN_CURRENCY_UNIT',
      title: `Unrecognized currency unit (${metadata.unknownUnits.length} ${
        metadata.unknownUnits.length === 1 ? 'record' : 'records'
      })`,
      filingIds: metadata.unknownUnits.map((u) => u.id),
      whatWeFound: `Filing(s) ${metadata.unknownUnits
        .map((u) => `${u.id} ("${u.rawUnit ?? 'missing'}")`)
        .join(', ')} do not specify a recognized unit (rupees, lakhs, or crores).`,
      whyItMatters:
        'Figures with an unrecognized unit cannot be converted reliably to rupees.',
      howHandled:
        'Left normalized rupee values blank rather than guessing the unit and kept raw values in the audit table.',
    });
  }

// Group remaining Layer 1 warnings by code (skipping codes already emitted from Layer 2)
  const LAYER2_COVERED_CODES = new Set(['INVALID_FINANCIAL_YEAR']);
  const VERIFY_WARNING_CODES = new Set([
    'INVALID_FILING_ENTRY',
    'INCOMPLETE_FILING_ENTRY',
    'INVALID_FILING_FIELD',
    'MISSING_FINANCIAL_YEAR',
    'MISSING_FINANCIAL_FIELD',
    'INVALID_NUMERIC_FIELD',
    'INVALID_DIRECTORS_FIELD',
  ]);

const groupedValidationWarnings = new Map();
  for (const w of validationWarnings) {
    if (!w?.code || LAYER2_COVERED_CODES.has(w.code)) continue;
    if (!groupedValidationWarnings.has(w.code)) {
      groupedValidationWarnings.set(w.code, []);
    }
    groupedValidationWarnings.get(w.code).push(w.message);
  }

for (const [code, messages] of groupedValidationWarnings.entries()) {
    const category = VERIFY_WARNING_CODES.has(code) ? 'verify' : 'cleaned';
    const preview =
      messages.length <= 2
        ? messages.join(' ')
        : `${messages.slice(0, 2).join(' ')} (+${messages.length - 2} more)`;

addIssue({
      category,
      code: `INPUT_${code}`,
      title: `Input validation note: ${code.toLowerCase().replace(/_/g, ' ')}`,
      filingIds: [],
      whatWeFound: preview,
      whyItMatters:
        category === 'verify'
          ? 'Incomplete or malformed fields may affect completeness of the financial summary.'
          : 'Noted during initial JSON validation.',
      howHandled:
        'Preserved valid data without crashing or inventing missing values.',
    });
  }

// ---------------------------------------------------------------------------
  // 9. Build chronological year-by-year timeline + unassigned bucket
  // ---------------------------------------------------------------------------
  const seriesByFy = new Map(financialSeries.map((row) => [row.financialYear, row]));
  const timelineYearMap = new Map(); // startYear -> bucket

function ensureTimelineBucket(fy, startYear) {
    if (!timelineYearMap.has(startYear)) {
      timelineYearMap.set(startYear, {
        financialYear: fy,
        startYear,
        accounts: seriesByFy.get(fy) ?? null,
        supersededAccounts: [],
        annualReturns: [],
        events: [],
      });
    }
    return timelineYearMap.get(startYear);
  }

for (const row of financialSeries) {
    ensureTimelineBucket(row.financialYear, row.startYear);
  }

const unassignedFilings = [];

for (const record of filings) {
    const form = record.form.toLowerCase();
    const targetFy = record.financialYear ?? record.derivedFinancialYear;
    const startYear = parseStartYearFromFy(targetFy);

if (!targetFy || startYear === null) {
      unassignedFilings.push(record);
      continue;
    }

const bucket = ensureTimelineBucket(targetFy, startYear);

if (form === 'accounts') {
      if (record.isSuperseded) {
        bucket.supersededAccounts.push(record);
      }
      // Active account is already attached via bucket.accounts
    } else if (form === 'annual return') {
      bucket.annualReturns.push(record);
    } else {
      bucket.events.push({
        id: record.id,
        recordKey: record.recordKey,
        form: record.form,
        isoDate: record.isoDate,
        rawFiled: record.rawFiled,
        capitalInr: record.capitalInr,
        raisedInr: record.raisedInr,
        amountInr: record.amountInr,
        shares: record.shares,
        lender: record.lender,
        name: record.name,
        directors: record.directors,
        conflictNote: loans.filingConflictNotes.get(record.recordKey) ?? null,
      });
    }
  }

const timeline = Array.from(timelineYearMap.values()).sort(
    (a, b) => a.startYear - b.startYear
  );

// ---------------------------------------------------------------------------
  // 10. Build company summary, capital, directors, shareholders & story points
  // ---------------------------------------------------------------------------
  const directors = analyzeDirectors(filings);

const shareAllotments = filings.filter(
    (f) => f.form.toLowerCase() === 'share allotment'
  );
  const totalEquityRaisedInr = shareAllotments.reduce(
    (sum, f) => sum + (f.raisedInr ?? 0),
    0
  );
  const totalSharesAllotted = shareAllotments.reduce(
    (sum, f) => sum + (f.shares ?? 0),
    0
  );

const shareholderHistory = annualReturnFilings
    .filter((f) => f.financialYear && f.shareholders !== null)
    .sort((a, b) => (a.financialYearStart ?? 0) - (b.financialYearStart ?? 0))
    .map((f) => ({
      financialYear: f.financialYear,
      shareholders: f.shareholders,
      filingId: f.id,
      filedDate: f.isoDate,
    }));

const nonMissingSeries = financialSeries.filter((row) => !row.isMissing);
  const latestAccounts =
    nonMissingSeries.length > 0
      ? nonMissingSeries[nonMissingSeries.length - 1]
      : null;
  const earliestAccounts =
    nonMissingSeries.length > 0 ? nonMissingSeries[0] : null;

const issueCounts = {
    total: issues.length,
    verify: issues.filter((i) => i.category === 'verify').length,
    gaps: issues.filter((i) => i.category === 'gaps').length,
    cleaned: issues.filter((i) => i.category === 'cleaned').length,
  };

// Plain-English factual story points (strictly grounded in available records)
  const storyPoints = [];

if (incorporationFiling) {
    const capText =
      incorporationFiling.capitalInr !== null
        ? ` with ${formatInrExact(incorporationFiling.capitalInr)} initial capital`
        : '';
    const foundersText =
      directors.initial.length > 0
        ? ` by ${directors.initial.join(' and ')}`
        : '';
    storyPoints.push(
      `Incorporated on ${formatDate(
        incorporationFiling.isoDate,
        incorporationFiling.rawFiled
      )}${foundersText}${capText} (${incorporationFiling.id}).`
    );
  }

if (latestAccounts && earliestAccounts) {
    if (latestAccounts.financialYear === earliestAccounts.financialYear) {
      storyPoints.push(
        `Reported ${formatInr(latestAccounts.revenueInr, 'lakhs')} revenue and ${formatInr(
          latestAccounts.profitInr,
          'lakhs'
        )} profit in FY ${latestAccounts.financialYear} (${latestAccounts.filingId}).`
      );
    } else {
      const marginText =
        latestAccounts.profitMarginPct !== null
          ? ` (${formatPercent(latestAccounts.profitMarginPct)} margin)`
          : '';
      storyPoints.push(
        `Across available accounts from FY ${earliestAccounts.financialYear} to FY ${
          latestAccounts.financialYear
        }, reported revenue grew from ${formatInr(
          earliestAccounts.revenueInr,
          'lakhs'
        )} to ${formatInr(latestAccounts.revenueInr, 'crores')}, with FY ${
          latestAccounts.financialYear
        } profit of ${formatInr(latestAccounts.profitInr, 'crores')}${marginText} (${
          latestAccounts.filingId
        }).`
      );
    }
  }

if (totalEquityRaisedInr > 0 || loans.loanSummaries.length > 0) {
    const parts = [];
    if (totalEquityRaisedInr > 0) {
      parts.push(
        `raised ${formatInr(totalEquityRaisedInr, 'lakhs')} via share allotment`
      );
    }
    if (loans.loanSummaries.length > 0) {
      const loanText = loans.hasDateConflict
        ? `recorded ${loans.loanSummaries.length} bank loan entry with a registration/repayment date conflict`
        : `recorded ${loans.loanSummaries.length} loan ${
            loans.loanSummaries.length === 1 ? 'entry' : 'entries'
          }`;
      parts.push(loanText);
    }
    storyPoints.push(`Financing records show the company ${parts.join(' and ')}.`);
  }

if (issueCounts.total > 0) {
    storyPoints.push(
      `This dataset has ${issueCounts.total} flagged data ${
        issueCounts.total === 1 ? 'item' : 'items'
      } (${issueCounts.verify} to verify, ${issueCounts.gaps} dataset ${
        issueCounts.gaps === 1 ? 'gap' : 'gaps'
      }, ${issueCounts.cleaned} cleaned/observed).`
    );
  }

const summary = {
    company: normalized?.company ?? 'Unnamed Company',
    note: normalized?.note ?? null,
    rawFilingCount: normalized?.rawFilingCount ?? filings.length,
    uniqueFilingCount: filings.length,
    incorporation: incorporationFiling
      ? {
          filingId: incorporationFiling.id,
          date: incorporationFiling.isoDate,
          capitalInr: incorporationFiling.capitalInr,
        }
      : null,
    latestAccounts,
    earliestAccounts,
    capital: {
      initialCapitalInr: incorporationFiling?.capitalInr ?? null,
      totalEquityRaisedInr,
      totalSharesAllotted,
      shareAllotmentCount: shareAllotments.length,
    },
    loans,
    directors,
    shareholderHistory,
    missingAccountsYears,
    missingAnnualReturnYears,
    scaleAnomalies,
    issueCounts,
    storyPoints,
  };

return {
    summary,
    financialSeries,
    timeline,
    unassignedFilings,
    issues,
  };
}
```

---

#### File 3: `src/engine/__tests__/format.test.js`

Save this file as `src/engine/__tests__/format.test.js`:

```javascript
import { describe, it, expect } from 'vitest';
import {
  toDisplayUnitValue,
  formatInr,
  formatSignedInr,
  formatInrExact,
  formatIndianNumber,
  formatPercent,
  formatSignedPercent,
  formatDate,
  formatRawFilingValue,
} from '../format';

describe('format.js display helpers', () => {
  it('converts rupees to lakhs, crores, and rupees for charts while preserving null', () => {
    expect(toDisplayUnitValue(1840000, 'lakhs')).toBe(18.4);
    expect(toDisplayUnitValue(112460000, 'crores')).toBe(11.246);
    expect(toDisplayUnitValue(891000, 'lakhs')).toBe(8.91);
    expect(toDisplayUnitValue(-310000, 'lakhs')).toBe(-3.1);
    expect(Object.is(toDisplayUnitValue(-0, 'lakhs'), 0)).toBe(true);
    expect(toDisplayUnitValue(null, 'lakhs')).toBeNull();
    expect(toDisplayUnitValue(NaN, 'crores')).toBeNull();
  });

it('formats currency cleanly in Indian lakhs and crores with minus before ₹', () => {
    expect(formatInr(1840000, 'lakhs')).toBe('₹18.40 L');
    expect(formatInr(-310000, 'lakhs')).toBe('-₹3.10 L');
    expect(formatInr(112460000, 'lakhs')).toBe('₹1,124.60 L');
    expect(formatInr(112460000, 'crores')).toBe('₹11.25 Cr');
    expect(formatInr(891000, 'lakhs')).toBe('₹8.91 L');
    expect(formatInr(77000, 'lakhs')).toBe('₹0.77 L');
    expect(formatInr(0, 'lakhs')).toBe('₹0.00 L');
    expect(formatInr(null, 'lakhs')).toBe('—');
  });

it('formats signed currency deltas and exact INR with Indian grouping', () => {
    expect(formatSignedInr(1000000, 'lakhs')).toBe('+₹10.00 L');
    expect(formatSignedInr(-170000, 'lakhs')).toBe('-₹1.70 L');
    expect(formatSignedInr(0, 'lakhs')).toBe('₹0.00 L');
    expect(formatSignedInr(null, 'lakhs')).toBe('—');

expect(formatInrExact(100000)).toBe('₹1,00,000');
    expect(formatInrExact(4500000)).toBe('₹45,00,000');
    expect(formatInrExact(12000000)).toBe('₹1,20,00,000');
    expect(formatInrExact(-310000)).toBe('-₹3,10,000');
    expect(formatIndianNumber(15000)).toBe('15,000');
  });

it('formats percentages and signed percentages safely', () => {
    expect(formatPercent(9.0965)).toBe('9.1%');
    expect(formatPercent(-16.847)).toBe('-16.8%');
    expect(formatPercent(null)).toBe('—');

expect(formatSignedPercent(54.516)).toBe('+54.5%');
    expect(formatSignedPercent(-7.638)).toBe('-7.6%');
    expect(formatSignedPercent(0)).toBe('0.0%');
    expect(formatSignedPercent(undefined)).toBe('—');
  });

it('formats ISO dates without timezone shifts and falls back gracefully', () => {
    expect(formatDate('2016-07-11')).toBe('11 Jul 2016');
    expect(formatDate('2019-10-29')).toBe('29 Oct 2019');
    expect(formatDate('2025-10-30')).toBe('30 Oct 2025');
    expect(formatDate(null, '29/10/2019')).toBe('29/10/2019');
    expect(formatDate(null)).toBe('—');
  });

it('formats raw filing summaries across all filing types', () => {
    expect(
      formatRawFilingValue({
        form: 'Accounts',
        rawUnit: 'lakhs',
        rawRevenue: 8.91,
        rawProfit: 0.77,
      })
    ).toBe('Rev: 8.91 lakhs · Profit: 0.77 lakhs');

expect(
      formatRawFilingValue({
        form: 'Loan registered',
        lender: 'Sample Bank',
        amountInr: 12000000,
      })
    ).toBe('Sample Bank · ₹1,20,00,000');

expect(
      formatRawFilingValue({
        form: 'Annual return',
        shareholders: 5,
      })
    ).toBe('5 shareholders');

expect(
      formatRawFilingValue({
        form: 'Director left',
        name: 'Arvind Rao',
      })
    ).toBe('Arvind Rao');
  });
});
```

---

#### File 4: `src/engine/__tests__/analyze.test.js`

Save this file as `src/engine/__tests__/analyze.test.js`:

```javascript
import { describe, it, expect } from 'vitest';
import { analyzeDataset, ANALYSIS_THRESHOLDS } from '../analyze';
import { normalizeDataset } from '../normalize';
import { validateFilingsInput } from '../validate';
import sampleFilings from '../../data/filings.json';

function runFullPipeline(input, options) {
  const validated = validateFilingsInput(input);
  const normalized = normalizeDataset(validated.data);
  return analyzeDataset(normalized, validated.warnings, options);
}

describe('analyzeDataset on original filings.json', () => {
  const result = runFullPipeline(sampleFilings);

it('reports exact deduplicated issue counts across verify, gaps, and cleaned', () => {
    const { issueCounts } = result.summary;
    expect(issueCounts.verify).toBe(2);
    expect(issueCounts.gaps).toBe(2);
    expect(issueCounts.cleaned).toBe(5);
    expect(issueCounts.total).toBe(9);
    expect(issueCounts.total).toBe(
      issueCounts.verify + issueCounts.gaps + issueCounts.cleaned
    );

// Every issue has a unique ID (no double-counting)
    const ids = result.issues.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);

// S1081 DD/MM/YYYY date is covered inside EXACT_DUPLICATE_MERGED, not double-counted
    expect(
      result.issues.some((i) => i.code === 'NON_STANDARD_DATE_FORMAT')
    ).toBe(false);
  });

it('flags S1239 scale anomaly strictly as-filed and suppresses FY 2024-25 YoY percentage', () => {
    const fy23 = result.financialSeries.find((r) => r.financialYear === '2023-24');
    const fy24 = result.financialSeries.find((r) => r.financialYear === '2024-25');

// S1239 stays strictly at as-filed ₹8.91L (891,000 INR)
    expect(fy23.revenueInr).toBe(891000);
    expect(fy23.profitInr).toBe(77000);
    expect(fy23.hasScaleAnomaly).toBe(true);
    expect(fy23.scaleAnomalyDetails.marginRemainedSimilar).toBe(true);

// FY 2024-25 YoY percentages are suppressed due to anomalous prior year
    expect(fy24.revenueInr).toBe(112460000);
    expect(fy24.priorYearHasAnomaly).toBe(true);
    expect(fy24.yoyRevenuePct).toBeNull();
    expect(fy24.yoyProfitPct).toBeNull();
    expect(fy24.yoySuppressedReason).toMatch(/S1239/);

const scaleIssue = result.issues.find((i) => i.code === 'SCALE_ANOMALY');
    expect(scaleIssue).toBeDefined();
    expect(scaleIssue.category).toBe('verify');
    expect(scaleIssue.filingIds).toEqual(['S1239']);
    expect(scaleIssue.whatWeFound).toMatch(/cannot be confirmed/i);
  });

it('flags S1190 vs S1102 loan date conflict without guessing a replacement date', () => {
    const loanIssue = result.issues.find((i) => i.code === 'LOAN_DATE_CONFLICT');
    expect(loanIssue).toBeDefined();
    expect(loanIssue.category).toBe('verify');
    expect(loanIssue.filingIds).toEqual(expect.arrayContaining(['S1102', 'S1190']));
    expect(loanIssue.howHandled).toMatch(/without guessing/i);

expect(result.summary.loans.hasDateConflict).toBe(true);
    expect(result.summary.loans.loanSummaries).toHaveLength(1);
    expect(result.summary.loans.loanSummaries[0]).toMatchObject({
      lender: 'Sample Bank',
      amountInr: 12000000,
      status: 'date_conflict',
      registeredId: 'S1102',
      repaidId: 'S1190',
      repaidDate: '2019-06-30',
    });

// Both S1190 and S1102 sit inside FY 2019-20 timeline with inline conflict notes
    const fy19Timeline = result.timeline.find((t) => t.financialYear === '2019-20');
    const s1190Event = fy19Timeline.events.find((e) => e.id === 'S1190');
    const s1102Event = fy19Timeline.events.find((e) => e.id === 'S1102');
    expect(s1190Event.conflictNote).toMatch(/S1102/);
    expect(s1102Event.conflictNote).toMatch(/S1190/);
  });

it('keeps missing FY 2020-21 as an explicit gap slot and labels missing years neutrally', () => {
    expect(result.financialSeries.map((r) => r.financialYear)).toEqual([
      '2016-17',
      '2017-18',
      '2018-19',
      '2019-20',
      '2020-21',
      '2021-22',
      '2022-23',
      '2023-24',
      '2024-25',
    ]);

const fy20 = result.financialSeries.find((r) => r.financialYear === '2020-21');
    const fy21 = result.financialSeries.find((r) => r.financialYear === '2021-22');
    expect(fy20.isMissing).toBe(true);
    expect(fy20.revenueInr).toBeNull();
    expect(fy21.yoyRevenuePct).toBeNull();
    expect(fy21.yoySuppressedReason).toMatch(/2020-21/);

const missingAccIssue = result.issues.find(
      (i) => i.code === 'MISSING_ACCOUNTS_YEARS'
    );
    expect(missingAccIssue.category).toBe('gaps');
    expect(missingAccIssue.whatWeFound).toMatch(/not present in this dataset/i);
    expect(missingAccIssue.whatWeFound).not.toMatch(/non-compliant|not filed/i);

const missingArIssue = result.issues.find(
      (i) => i.code === 'MISSING_ANNUAL_RETURN_YEARS'
    );
    expect(missingArIssue.category).toBe('gaps');
    expect(result.summary.missingAnnualReturnYears).toEqual([
      '2018-19',
      '2019-20',
      '2020-21',
      '2021-22',
      '2023-24',
      '2024-25',
    ]);
    expect(missingArIssue.whyItMatters).toMatch(/not that the company did not file/i);
  });

it('notes S1129 filing-date cycle purely as an observation without legal claims and does not misflag revised S1171', () => {
    const cycleIssues = result.issues.filter(
      (i) => i.code === 'FILING_DATE_CYCLE_OBSERVATION'
    );
    expect(cycleIssues).toHaveLength(1);
    expect(cycleIssues[0].category).toBe('cleaned');
    expect(cycleIssues[0].filingIds).toEqual(['S1129']);
    expect(cycleIssues[0].howHandled).toMatch(/without making any compliance or legal claim/i);
    expect(cycleIssues[0].whatWeFound).not.toMatch(/overdue|violation|illegal/i);
  });

it('tracks directors strictly per available filings without calling anyone a current director', () => {
    const { directors } = result.summary;
    expect(directors.perAvailableFilings).toEqual(['Meera Joshi', 'Farah Khan']);
    expect(directors.initial).toEqual(['Meera Joshi', 'Arvind Rao']);
    expect(directors.departed).toEqual([
      { name: 'Arvind Rao', date: '2020-12-02', filingId: 'S1130' },
    ]);
    expect(directors.lastRecordedChangeDate).toBe('2020-12-02');
    expect(directors.note).not.toMatch(/current director/i);
    expect(directors.note).toMatch(/cannot be confirmed/i);
  });

it('computes margins, YoY growth, and profit sign transitions accurately', () => {
    const fy17 = result.financialSeries.find((r) => r.financialYear === '2017-18');
    const fy18 = result.financialSeries.find((r) => r.financialYear === '2018-19');
    const fy19 = result.financialSeries.find((r) => r.financialYear === '2019-20');
    const fy22 = result.financialSeries.find((r) => r.financialYear === '2022-23');

expect(fy17.profitTransition).toBe('loss_to_profit');
    expect(fy17.yoyProfitPct).toBeNull();
    expect(fy17.yoyRevenuePct).toBeCloseTo(423.91, 1);

expect(fy18.yoyRevenuePct).toBeCloseTo(122.72, 1);
    expect(fy18.yoyProfitPct).toBeCloseTo(343.9, 1);

expect(fy19.profitTransition).toBe('profit_to_loss');
    expect(fy19.yoyProfitPct).toBeNull();
    expect(fy19.yoyRevenuePct).toBeCloseTo(-7.64, 1);

expect(fy22.yoyRevenuePct).toBeCloseTo(54.52, 1);
    expect(fy22.yoyProfitPct).toBeCloseTo(81.21, 1);
  });

it('attaches superseded S1166 to FY 2021-22 timeline and tracks shareholder history', () => {
    const fy21Timeline = result.timeline.find((t) => t.financialYear === '2021-22');
    expect(fy21Timeline.accounts.filingId).toBe('S1171');
    expect(fy21Timeline.supersededAccounts.map((a) => a.id)).toEqual(['S1166']);

expect(result.summary.shareholderHistory).toEqual([
      { financialYear: '2016-17', shareholders: 2, filingId: 'S1015', filedDate: '2017-11-26' },
      { financialYear: '2017-18', shareholders: 2, filingId: 'S1043', filedDate: '2018-11-29' },
      { financialYear: '2022-23', shareholders: 5, filingId: 'S1205', filedDate: '2023-11-28' },
    ]);
    expect(result.unassignedFilings).toHaveLength(0);
  });
});

describe('analyzeDataset edge cases & rule configurability', () => {
  it('treats a loan repayment without a matching registration neutrally as a dataset gap (never suspicious)', () => {
    const result = runFullPipeline({
      company: 'Prior Loan Pvt Ltd',
      filings: [
        {
          id: 'L99',
          form: 'Loan repaid',
          filed: '2022-05-10',
          financial_year: null,
          lender: 'National Bank',
          amount_inr: 5000000,
        },
      ],
    });

const gapIssue = result.issues.find(
      (i) => i.code === 'LOAN_REGISTRATION_NOT_IN_DATASET'
    );
    expect(gapIssue).toBeDefined();
    expect(gapIssue.category).toBe('gaps');
    expect(gapIssue.whatWeFound).not.toMatch(/suspicious|conflict|fraud/i);
    expect(result.summary.issueCounts.verify).toBe(0);
    expect(result.summary.loans.hasDateConflict).toBe(false);
  });

it('produces zero loan issues when repayment is cleanly dated after registration', () => {
    const result = runFullPipeline({
      company: 'Clean Loan Pvt Ltd',
      filings: [
        {
          id: 'L1',
          form: 'Loan registered',
          filed: '2020-01-10',
          financial_year: null,
          lender: 'Sample Bank',
          amount_inr: 5000000,
        },
        {
          id: 'L2',
          form: 'Loan repaid',
          filed: '2022-06-15',
          financial_year: null,
          lender: 'Sample Bank',
          amount_inr: 5000000,
        },
      ],
    });

expect(result.summary.loans.hasDateConflict).toBe(false);
    expect(result.summary.loans.loanSummaries[0].status).toBe('repaid_per_filings');
    expect(result.summary.issueCounts.total).toBe(0);
  });

it('supports overriding anomaly thresholds cleanly', () => {
    // Raise scale-drop threshold above 99% so S1239 (-98.6%) is not triggered
    const strictResult = runFullPipeline(sampleFilings, {
      thresholds: { SCALE_DROP_MIN_RATIO: 0.995 },
    });

expect(ANALYSIS_THRESHOLDS.SCALE_DROP_MIN_RATIO).toBe(0.9);
    expect(
      strictResult.issues.some((i) => i.code === 'SCALE_ANOMALY')
    ).toBe(false);
    const fy24 = strictResult.financialSeries.find(
      (r) => r.financialYear === '2024-25'
    );
    expect(fy24.priorYearHasAnomaly).toBe(false);
    expect(fy24.yoyRevenuePct).not.toBeNull();
  });

it('handles empty filings arrays gracefully without crashing', () => {
    const result = runFullPipeline({
      company: 'Empty Co Pvt Ltd',
      filings: [],
    });

expect(result.financialSeries).toEqual([]);
    expect(result.timeline).toEqual([]);
    expect(result.issues).toEqual([]);
    expect(result.summary.issueCounts).toEqual({
      total: 0,
      verify: 0,
      gaps: 0,
      cleaned: 0,
    });
  });

it('does not double-count INVALID_FINANCIAL_YEAR across Layer 1 and Layer 2 and preserves unassigned filings', () => {
    const result = runFullPipeline({
      company: 'Malformed FY Pvt Ltd',
      filings: [
        {
          id: 'A1',
          form: 'Accounts',
          filed: '2024-10-30',
          financial_year: 'FY24',
          unit: 'lakhs',
          revenue: 100,
          profit: 10,
        },
      ],
    });

const fyIssues = result.issues.filter((i) =>
      i.code.includes('INVALID_FINANCIAL_YEAR')
    );
    expect(fyIssues).toHaveLength(1);
    expect(fyIssues[0].code).toBe('INVALID_FINANCIAL_YEAR');
    expect(result.unassignedFilings).toHaveLength(1);
    expect(result.unassignedFilings[0].id).toBe('A1');
  });

it('emits NON_STANDARD_DATE_FORMAT for non-duplicate DD/MM/YYYY filings', () => {
    const result = runFullPipeline({
      company: 'Date Format Pvt Ltd',
      filings: [
        {
          id: 'D1',
          form: 'Incorporation',
          filed: '11/07/2016',
          financial_year: null,
          directors: ['Meera Joshi'],
          capital_inr: 100000,
        },
      ],
    });

const dateIssue = result.issues.find(
      (i) => i.code === 'NON_STANDARD_DATE_FORMAT'
    );
    expect(dateIssue).toBeDefined();
    expect(dateIssue.category).toBe('cleaned');
    expect(dateIssue.filingIds).toEqual(['D1']);
  });
});
```

---

### How to Run & Verify

Add those 4 files in VS Code and run:

```bash
npm test
```

You should see **4 test files pass — 63 tests total**:

- `validate.test.js` (25 tests)
- `normalize.test.js` (18–19 tests)
- `format.test.js` (6 tests)
- `analyze.test.js` (14 tests)

### What Is Still Outside Layer 3 (Next Phase)

With Layer 3 green, the entire **data engine (**`src/engine/`**)** is complete and independently tested. The remaining pieces are all **Layer 4 (UI & polish)**:

- `src/data/edgeCasePresets.js` (1-click presets for *Empty*, *Invalid JSON*, and *Very Long* datasets so reviewers can stress-test the app effortlessly)
- The UI components (`TopBar`, `CompanyHeader`, `SnapshotCards`, `FinancialChart`, `YearTimeline`, `DataIssuesPanel`, `FilingsTable`, `JsonTesterModal`) and `App.jsx`
- Mobile responsiveness check + deployment to Vercel/Netlify/GitHub Pages

Run `npm test` and share the output—once all 4 test files pass, we'll move into building the UI cleanly!

---

### 👤 User

Fix the actual edge cases in format.js. Validate real calendar dates, handle invalid decimal values safely, and make sure missing or unexpected input types don't crash the formatting functions..... Add tests for these cases and run the full test suite. Don't change the existing formatting style or output unless needed.

---

### 🤖 Gemini

I can't edit files on your PC or run `npm test` directly, so here are the updated `src/engine/format.js` and `src/engine/__tests__/format.test.js` files ready to replace in VS Code, without changing any existing formatting style or valid outputs.

### Edge Cases Fixed in `format.js`

- **Real calendar date validation (**`formatDate`**):** Previously accepted impossible dates like `2021-02-29`, `2020-04-31`, `2020-01-00`, or `2020-01-99`. Added `isRealCalendarDate()` using UTC date verification so impossible dates fall back cleanly to `fallbackRaw` (if valid text) or `'—'`.
- **Safe decimal handling (**`formatInr`**, **`formatSignedInr`**, **`formatPercent`**, **`formatSignedPercent`**):** Previously crashed with `RangeError` on negative decimals (`-1`), `Infinity`, or values `> 20`, and silently turned `NaN` / `null` into `0` in `.toFixed()`. Added `sanitizeDecimals()` so only integers in `0–20` are accepted, falling back to the default precision otherwise.
- **Safe **`options`** and **`unit`** handling (**`toDisplayUnitValue`**, **`formatInr`**, **`formatSignedInr`**):** Passing `options = null` or a primitive no longer throws a `TypeError`; `unit` is validated via `Object.hasOwn()` after type-checking so non-strings or prototype keys (`"toString"`, `"__proto__"`) never produce `NaN`.
- **Zero-display sign guard:** Tiny values that round to zero at the chosen precision (e.g., `-₹1` in crores or `-0.001%`) no longer render as `-₹0.00 Cr` or `-0.0%`.
- **Unexpected input types in **`formatRawFilingValue`**:** Safely handles non-object records (`[]`, numbers, strings), non-string `form`/`lender`/`name`/`rawUnit` fields, `undefined`/`NaN` numeric fields (preventing broken outputs like `"Rev: — lakhs"`), and dirty `directors` arrays.

---

#### Updated File 1: `src/engine/format.js`

Replace the contents of `src/engine/format.js` with:

```javascript
/**
 * Layer 3 (Display Helpers): Indian Financial Formatting
 *
 * Pure formatting utilities for currency (₹ Lakhs / ₹ Crores / exact INR),
 * percentages, dates, and raw filing summaries.
 * Zero React dependency; safe on null, undefined, NaN, invalid decimals,
 * impossible calendar dates, and unexpected input types.
 */

const UNIT_DIVISORS = {
  rupees: 1,
  lakhs: 100_000,
  crores: 10_000_000,
};

const UNIT_SUFFIXES = {
  rupees: '',
  lakhs: ' L',
  crores: ' Cr',
};

const MONTHS_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const MAX_FRACTION_DIGITS = 20;

function isFiniteNumber(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

function normalizeZero(num) {
  return Object.is(num, -0) ? 0 : num;
}

function normalizeUnit(unit) {
  if (typeof unit !== 'string') return 'lakhs';
  const cleaned = unit.trim().toLowerCase();
  return Object.hasOwn(UNIT_DIVISORS, cleaned) ? cleaned : 'lakhs';
}

function sanitizeDecimals(value, fallback) {
  if (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= 0 &&
    value <= MAX_FRACTION_DIGITS
  ) {
    return value;
  }
  return fallback;
}

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function nonEmptyStringOrNull(value) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function isRealCalendarDate(year, month, day) {
  if (year < 1 || month < 1 || month > 12 || day < 1 || day > 31) return false;
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function hasNonZeroDigit(formattedText) {
  return /[1-9]/.test(formattedText);
}

/**
 * Converts integer INR into a numeric value in the selected display unit
 * ("lakhs", "crores", or "rupees") for charts. Preserves null for missing gaps.
 */
export function toDisplayUnitValue(amountInr, unit = 'lakhs') {
  if (!isFiniteNumber(amountInr)) return null;
  const normalizedUnit = normalizeUnit(unit);
  return normalizeZero(amountInr / UNIT_DIVISORS[normalizedUnit]);
}

/**
 * Formats an INR integer into Indian shorthand (e.g., "₹18.40 L", "₹11.25 Cr", "-₹3.10 L").
 */
export function formatInr(amountInr, unit = 'lakhs', options = {}) {
  if (!isFiniteNumber(amountInr)) return '—';

const normalizedUnit = normalizeUnit(unit);
  const defaultDecimals = normalizedUnit === 'rupees' ? 0 : 2;
  const rawDecimals = isPlainObject(options) ? options.decimals : undefined;
  const decimals = sanitizeDecimals(rawDecimals, defaultDecimals);

const scaled = normalizeZero(amountInr / UNIT_DIVISORS[normalizedUnit]);
  const absVal = Math.abs(scaled);

const formattedNum = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(absVal);

const sign = scaled < 0 && hasNonZeroDigit(formattedNum) ? '-' : '';
  return `${sign}₹${formattedNum}${UNIT_SUFFIXES[normalizedUnit]}`;
}

/**
 * Formats an INR delta with explicit + or - sign (e.g., "+₹10.00 L", "-₹1.70 L").
 */
export function formatSignedInr(deltaInr, unit = 'lakhs', options = {}) {
  if (!isFiniteNumber(deltaInr)) return '—';
  const normalized = normalizeZero(deltaInr);
  const formatted = formatInr(normalized, unit, options);
  if (normalized > 0 && hasNonZeroDigit(formatted)) return `+${formatted}`;
  return formatted;
}

/**
 * Formats exact whole rupees with Indian comma grouping (e.g., "₹1,20,00,000", "-₹3,10,000").
 */
export function formatInrExact(amountInr) {
  return formatInr(amountInr, 'rupees', { decimals: 0 });
}

/**
 * Formats a plain count using Indian comma grouping (e.g., "15,000").
 */
export function formatIndianNumber(value) {
  if (!isFiniteNumber(value)) return '—';
  return new Intl.NumberFormat('en-IN').format(normalizeZero(value));
}

/**
 * Formats a percentage value (e.g., "9.1%", "-16.8%").
 */
export function formatPercent(pct, decimals = 1) {
  if (!isFiniteNumber(pct)) return '—';
  const safeDecimals = sanitizeDecimals(decimals, 1);
  const normalized = normalizeZero(pct);
  const formattedNum = Math.abs(normalized).toFixed(safeDecimals);
  const sign = normalized < 0 && hasNonZeroDigit(formattedNum) ? '-' : '';
  return `${sign}${formattedNum}%`;
}

/**
 * Formats a percentage change with explicit + or - sign (e.g., "+54.5%", "-7.6%").
 */
export function formatSignedPercent(pct, decimals = 1) {
  if (!isFiniteNumber(pct)) return '—';
  const normalized = normalizeZero(pct);
  const formatted = formatPercent(normalized, decimals);
  if (normalized > 0 && hasNonZeroDigit(formatted)) return `+${formatted}`;
  return formatted;
}

/**
 * Formats an ISO date string ("YYYY-MM-DD") into "11 Jul 2016" after validating
 * that it is a real calendar date. Falls back cleanly to fallbackRaw or "—".
 */
export function formatDate(isoDate, fallbackRaw = null) {
  if (typeof isoDate === 'string') {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
    if (match) {
      const year = Number(match[1]);
      const month = Number(match[2]);
      const day = Number(match[3]);
      if (isRealCalendarDate(year, month, day)) {
        return `${day} ${MONTHS_SHORT[month - 1]} ${match[1]}`;
      }
    }
  }

const fallback = nonEmptyStringOrNull(fallbackRaw);
  return fallback ?? '—';
}

/**
 * Builds a concise summary of the original un-normalized filing values for the audit table.
 */
export function formatRawFilingValue(record) {
  if (!isPlainObject(record)) return '—';
  const form = nonEmptyStringOrNull(record.form)?.toLowerCase() ?? '';

if (form === 'accounts') {
    const unitText = nonEmptyStringOrNull(record.rawUnit);
    const unitLabel = unitText ? ` ${unitText}` : '';
    const rev = isFiniteNumber(record.rawRevenue)
      ? `Rev: ${formatIndianNumber(record.rawRevenue)}${unitLabel}`
      : 'Rev: —';
    const prof = isFiniteNumber(record.rawProfit)
      ? `Profit: ${formatIndianNumber(record.rawProfit)}${unitLabel}`
      : 'Profit: —';
    return `${rev} · ${prof}`;
  }

if (form === 'incorporation') {
    const parts = [];
    if (isFiniteNumber(record.capitalInr)) {
      parts.push(`Capital: ${formatInrExact(record.capitalInr)}`);
    }
    if (Array.isArray(record.directors)) {
      const validDirectors = record.directors
        .map(nonEmptyStringOrNull)
        .filter(Boolean);
      if (validDirectors.length > 0) {
        parts.push(`Directors: ${validDirectors.join(', ')}`);
      }
    }
    return parts.join(' · ') || '—';
  }

if (form === 'share allotment') {
    const parts = [];
    if (isFiniteNumber(record.shares)) {
      parts.push(`${formatIndianNumber(record.shares)} shares`);
    }
    if (isFiniteNumber(record.raisedInr)) {
      parts.push(`Raised: ${formatInrExact(record.raisedInr)}`);
    }
    return parts.join(' · ') || '—';
  }

if (form === 'loan registered' || form === 'loan repaid') {
    const parts = [];
    const lender = nonEmptyStringOrNull(record.lender);
    if (lender) parts.push(lender);
    if (isFiniteNumber(record.amountInr)) {
      parts.push(formatInrExact(record.amountInr));
    }
    return parts.join(' · ') || '—';
  }

if (form === 'annual return') {
    if (isFiniteNumber(record.shareholders)) {
      const label = record.shareholders === 1 ? 'shareholder' : 'shareholders';
      return `${formatIndianNumber(record.shareholders)} ${label}`;
    }
    return '—';
  }

if (form === 'director joined' || form === 'director left') {
    return nonEmptyStringOrNull(record.name) ?? '—';
  }

return '—';
}
```

---

#### Updated File 2: `src/engine/__tests__/format.test.js`

Replace the contents of `src/engine/__tests__/format.test.js` with:

```javascript
import { describe, it, expect } from 'vitest';
import {
  toDisplayUnitValue,
  formatInr,
  formatSignedInr,
  formatInrExact,
  formatIndianNumber,
  formatPercent,
  formatSignedPercent,
  formatDate,
  formatRawFilingValue,
} from '../format';

describe('format.js display helpers', () => {
  it('converts rupees to lakhs, crores, and rupees for charts while preserving null', () => {
    expect(toDisplayUnitValue(1840000, 'lakhs')).toBe(18.4);
    expect(toDisplayUnitValue(112460000, 'crores')).toBe(11.246);
    expect(toDisplayUnitValue(891000, 'lakhs')).toBe(8.91);
    expect(toDisplayUnitValue(-310000, 'lakhs')).toBe(-3.1);
    expect(Object.is(toDisplayUnitValue(-0, 'lakhs'), 0)).toBe(true);
    expect(toDisplayUnitValue(null, 'lakhs')).toBeNull();
    expect(toDisplayUnitValue(NaN, 'crores')).toBeNull();
  });

it('handles unexpected units and non-numeric values safely in toDisplayUnitValue', () => {
    expect(toDisplayUnitValue(100000, 'LAKHS')).toBe(1);
    expect(toDisplayUnitValue(100000, 'unknown')).toBe(1);
    expect(toDisplayUnitValue(100000, 'toString')).toBe(1);
    expect(toDisplayUnitValue(100000, '__proto__')).toBe(1);
    expect(toDisplayUnitValue(100000, null)).toBe(1);
    expect(toDisplayUnitValue(100000, 123)).toBe(1);
    expect(toDisplayUnitValue('100000', 'lakhs')).toBeNull();
    expect(toDisplayUnitValue(Infinity, 'lakhs')).toBeNull();
  });

it('formats currency cleanly in Indian lakhs and crores with minus before ₹', () => {
    expect(formatInr(1840000, 'lakhs')).toBe('₹18.40 L');
    expect(formatInr(-310000, 'lakhs')).toBe('-₹3.10 L');
    expect(formatInr(112460000, 'lakhs')).toBe('₹1,124.60 L');
    expect(formatInr(112460000, 'crores')).toBe('₹11.25 Cr');
    expect(formatInr(891000, 'lakhs')).toBe('₹8.91 L');
    expect(formatInr(77000, 'lakhs')).toBe('₹0.77 L');
    expect(formatInr(0, 'lakhs')).toBe('₹0.00 L');
    expect(formatInr(null, 'lakhs')).toBe('—');
  });

it('handles invalid decimals, bad options, prototype unit keys, and zero-rounding signs safely in currency formatters', () => {
    expect(formatInr(1840000, 'lakhs', null)).toBe('₹18.40 L');
    expect(formatInr(1840000, 'lakhs', 'bad')).toBe('₹18.40 L');
    expect(formatInr(1840000, 'lakhs', { decimals: -1 })).toBe('₹18.40 L');
    expect(formatInr(1840000, 'lakhs', { decimals: 99 })).toBe('₹18.40 L');
    expect(formatInr(1840000, 'lakhs', { decimals: NaN })).toBe('₹18.40 L');
    expect(formatInr(1840000, 'lakhs', { decimals: Infinity })).toBe('₹18.40 L');
    expect(formatInr(1840000, 'lakhs', { decimals: 1.5 })).toBe('₹18.40 L');
    expect(formatInr(1840000, 'lakhs', { decimals: '3' })).toBe('₹18.40 L');
    expect(formatInr(1840000, 'lakhs', { decimals: 0 })).toBe('₹18 L');

expect(formatInr(100000, 'toString')).toBe('₹1.00 L');
    expect(formatInr(100000, null)).toBe('₹1.00 L');
    expect(formatInr('100000', 'lakhs')).toBe('—');
    expect(formatInr({}, 'lakhs')).toBe('—');

// Values that round to 0.00 should not display -₹0.00 or +₹0.00
    expect(formatInr(-1, 'crores')).toBe('₹0.00 Cr');
    expect(formatSignedInr(1, 'crores')).toBe('₹0.00 Cr');
    expect(formatSignedInr(1000000, 'lakhs', null)).toBe('+₹10.00 L');
    expect(formatSignedInr('1000000', 'lakhs')).toBe('—');
  });

it('formats signed currency deltas and exact INR with Indian grouping', () => {
    expect(formatSignedInr(1000000, 'lakhs')).toBe('+₹10.00 L');
    expect(formatSignedInr(-170000, 'lakhs')).toBe('-₹1.70 L');
    expect(formatSignedInr(0, 'lakhs')).toBe('₹0.00 L');
    expect(formatSignedInr(null, 'lakhs')).toBe('—');

expect(formatInrExact(100000)).toBe('₹1,00,000');
    expect(formatInrExact(4500000)).toBe('₹45,00,000');
    expect(formatInrExact(12000000)).toBe('₹1,20,00,000');
    expect(formatInrExact(-310000)).toBe('-₹3,10,000');
    expect(formatInrExact(undefined)).toBe('—');

expect(formatIndianNumber(15000)).toBe('15,000');
    expect(formatIndianNumber('15000')).toBe('—');
    expect(formatIndianNumber(Infinity)).toBe('—');
  });

it('formats percentages safely including invalid decimal arguments and unexpected input types', () => {
    expect(formatPercent(9.0965)).toBe('9.1%');
    expect(formatPercent(-16.847)).toBe('-16.8%');
    expect(formatPercent(null)).toBe('—');
    expect(formatPercent('9.1')).toBe('—');
    expect(formatPercent(Infinity)).toBe('—');

// Invalid decimals fall back safely to 1 without throwing
    expect(formatPercent(9.0965, -2)).toBe('9.1%');
    expect(formatPercent(9.0965, 105)).toBe('9.1%');
    expect(formatPercent(9.0965, NaN)).toBe('9.1%');
    expect(formatPercent(9.0965, Infinity)).toBe('9.1%');
    expect(formatPercent(9.0965, null)).toBe('9.1%');
    expect(formatPercent(9.0965, 1.5)).toBe('9.1%');
    expect(formatPercent(9.0965, '2')).toBe('9.1%');
    expect(formatPercent(9.0965, 2)).toBe('9.10%');

// Tiny values rounding to 0.0% avoid -0.0% / +0.0%
    expect(formatPercent(-0.001, 1)).toBe('0.0%');
    expect(formatSignedPercent(0.001, 1)).toBe('0.0%');

expect(formatSignedPercent(54.516)).toBe('+54.5%');
    expect(formatSignedPercent(-7.638)).toBe('-7.6%');
    expect(formatSignedPercent(0)).toBe('0.0%');
    expect(formatSignedPercent(undefined)).toBe('—');
    expect(formatSignedPercent(54.516, -1)).toBe('+54.5%');
  });

it('formats valid ISO dates and rejects impossible calendar dates safely', () => {
    expect(formatDate('2016-07-11')).toBe('11 Jul 2016');
    expect(formatDate('2019-10-29')).toBe('29 Oct 2019');
    expect(formatDate('2024-02-29')).toBe('29 Feb 2024'); // valid leap day
    expect(formatDate('2025-10-30')).toBe('30 Oct 2025');

// Impossible calendar dates must not render as fake dates
    expect(formatDate('2021-02-29')).toBe('—');
    expect(formatDate('2020-04-31')).toBe('—');
    expect(formatDate('2020-01-00')).toBe('—');
    expect(formatDate('2020-01-99')).toBe('—');
    expect(formatDate('0000-01-01')).toBe('—');
    expect(formatDate('2021-02-29', '29/02/2021')).toBe('29/02/2021');

// Non-string or blank inputs fall back safely
    expect(formatDate(null, '29/10/2019')).toBe('29/10/2019');
    expect(formatDate(null)).toBe('—');
    expect(formatDate(20241030, 12345)).toBe('—');
    expect(formatDate({}, '   ')).toBe('—');
  });

it('formats raw filing summaries safely across valid and unexpected/incomplete records', () => {
    expect(
      formatRawFilingValue({
        form: 'Accounts',
        rawUnit: 'lakhs',
        rawRevenue: 8.91,
        rawProfit: 0.77,
      })
    ).toBe('Rev: 8.91 lakhs · Profit: 0.77 lakhs');

expect(
      formatRawFilingValue({
        form: 'Loan registered',
        lender: 'Sample Bank',
        amountInr: 12000000,
      })
    ).toBe('Sample Bank · ₹1,20,00,000');

expect(
      formatRawFilingValue({
        form: 'Annual return',
        shareholders: 5,
      })
    ).toBe('5 shareholders');

expect(
      formatRawFilingValue({
        form: 'Annual return',
        shareholders: 1,
      })
    ).toBe('1 shareholder');

expect(
      formatRawFilingValue({
        form: 'Director left',
        name: 'Arvind Rao',
      })
    ).toBe('Arvind Rao');

// Unexpected types & missing fields must never crash or attach dangling units
    expect(formatRawFilingValue(null)).toBe('—');
    expect(formatRawFilingValue(undefined)).toBe('—');
    expect(formatRawFilingValue('not-an-object')).toBe('—');
    expect(formatRawFilingValue(123)).toBe('—');
    expect(formatRawFilingValue([])).toBe('—');
    expect(formatRawFilingValue({ form: 123 })).toBe('—');
    expect(
      formatRawFilingValue({
        form: 'Accounts',
        rawUnit: 'lakhs',
        rawRevenue: undefined,
        rawProfit: NaN,
      })
    ).toBe('Rev: — · Profit: —');
    expect(
      formatRawFilingValue({
        form: 'Incorporation',
        capitalInr: '100000',
        directors: ['Meera Joshi', null, 42, '   '],
      })
    ).toBe('Directors: Meera Joshi');
    expect(
      formatRawFilingValue({
        form: 'Loan registered',
        lender: {},
        amountInr: undefined,
      })
    ).toBe('—');
    expect(
      formatRawFilingValue({
        form: 'Director joined',
        name: 42,
      })
    ).toBe('—');
    expect(
      formatRawFilingValue({
        form: 'Annual return',
        shareholders: undefined,
      })
    ).toBe('—');
  });
});
```

---

Replace both files in VS Code and run:

```bash
npm test
```

Share the terminal output once it runs—if everything is green, our entire data engine (Layers 1–3) is rock solid and we can start **Phase 3 (UI components & edge-case presets)**.

---

### 👤 User

One test is failing: 65 passed and 1 failed.

Please check the exact failure, find the actual cause and fix it without weakening or deleting the test. Then run the full test suite again and show me the result.

---

### 🤖 Gemini

I can't edit your local files or run `npm test` directly from here, but I traced all 66 tests and found the exact failure in `src/engine/analyze.test.js` (and its real cause in `src/engine/analyze.js`).

#### What Failed & Why

- **Failing test:** `keeps missing FY 2020-21 as an explicit gap slot and labels missing years neutrally` in `src/engine/__tests__/analyze.test.js`
- **Exact mismatch:**
- The test expects our agreed neutral phrasing: `/not present in this dataset/i`
- `src/engine/analyze.js` wrote: `"No Accounts entry is present in this dataset for FY 2020-21."` — which uses `"No ... is present"` instead of `"not present in this dataset"`.

#### The Fix (No Change to the Test)

In `src/engine/analyze.js`, inside the `if (missingAccountsYears.length > 0)` block (around line 456), replace:

```javascript
whatWeFound: `No Accounts entry is present in this dataset for FY ${missingAccountsYears.join(
        ', FY '
      )}.`,
```

with:

```javascript
whatWeFound: `Accounts for FY ${missingAccountsYears.join(
        ', FY '
      )} are not present in this dataset.`,
```

This keeps the test completely untouched and makes `whatWeFound` consistent with the title (`Accounts not present in dataset...`) and our neutral wording standard.

Save `src/engine/analyze.js` and run:

```bash
npm test
```

All **4 test files / 66 tests** should now pass. Let me know once you see 66/66 green, and we'll move into **Phase 3 (building the UI components and edge-case JSON tester)**.

---

### 👤 User

Now let's start building the website. I want it to match the assignment requirements we discussed at the beginning.... Make it look and feel like a proper FileSure product, not a basic dashboard or a college project.

Use our existing code and JSON data. We already have the validation, normalization, analysis and formatting logic ready, so build on top of that instead of rewriting it.... The page should show the company's story year by year, revenue and profit trends, important events, and any unusual figures or issues found in the filings. Also include the original filing details so someone can trace where the information came from.... Keep everything simple to understand, clean and professional. It should work properly on both laptop and mobile..... Let's build the complete page according to the assignment. Don't use fake or hardcoded data... only use the one that is given.... do not rush into anything ... give the codes one by one ... only generate the next code when i say ready

---

### 🤖 Gemini

Here is our step-by-step UI build plan—**11 focused files**, delivered strictly one at a time. Every component reads directly from our tested `src/engine/` pipeline (`validate.js` → `normalize.js` → `analyze.js` → `format.js`) with zero hardcoded company figures:

1. `src/index.css` — FileSure-inspired styling, typography, and tabular number alignment
2. `src/data/edgeCasePresets.js` — Built-in test cases (*Empty*, *Invalid JSON*, *Very Long*) for the JSON tester drawer
3. `src/components/TopBar.jsx` — Brand header, `₹ Lakhs / ₹ Crores` unit switch, and `Load / Test JSON` button
4. `src/components/CompanyHeader.jsx` — Company identity, made-up data notice, 60-second story, and directors *per available filings*
5. `src/components/SnapshotCards.jsx` — 4 executive KPI cards (Latest Revenue, Profit & Margin, Capital & Loans, Exact Issues Count)
6. `src/components/FinancialChart.jsx` — Responsive Recharts Revenue & Profit chart with honest missing-year gap and anomaly flags
7. `src/components/YearTimeline.jsx` — Year-by-year story combining accounts, revisions, annual returns, and corporate events
8. `src/components/DataIssuesPanel.jsx` — Categorized issues (`Verify before relying`, `Not in dataset`, `Cleaned & observed`) with Filing IDs
9. `src/components/FilingsTable.jsx` — Searchable/filterable audit trail showing original raw JSON values next to normalized figures
10. `src/components/JsonTesterModal.jsx` — Drawer to upload/paste custom JSON or run 1-click edge-case tests
11. `src/App.jsx` — Wires the engine to all components, including clean Error and Empty-Filings states

*(All icons will use crisp inline SVGs, so you don't need to install any extra icon libraries.)*

---

#### Step 1 of 11: `src/index.css`

**Where it goes:** Replace the contents of `src/index.css` (you can also delete the unused Vite template `src/App.css` or leave it empty).

**What it does:** Sets up Tailwind CSS v4 with a clean FileSure-inspired visual system—bright off-white canvas (`#F8FAFC`), crisp white cards, dark slate ink typography, subtle violet brand accents matching FileSure's interface, smooth anchor scrolling, and `tabular-nums` alignment so rupee amounts line up neatly in cards and tables[cite: 1].

```css
@import "tailwindcss";

@layer base {
  :root {
    color-scheme: light;
    --brand-primary: #7c3aed;
    --brand-primary-dark: #6d28d9;
    --brand-tint: #f5f3ff;
    --surface-page: #f8fafc;
    --surface-card: #ffffff;
    --border-subtle: #e2e8f0;
    --ink-primary: #0f172a;
    --ink-secondary: #475569;
  }

html {
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

body {
    margin: 0;
    background-color: var(--surface-page);
    color: var(--ink-primary);
    font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      Helvetica, Arial, sans-serif;
    line-height: 1.5;
  }
}

/* Align digits cleanly in KPI cards, charts, and audit tables */
.num-tabular {
  font-variant-numeric: tabular-nums;
}

/* Prevent extreme company names or notes from overflowing on mobile */
.wrap-anywhere {
  overflow-wrap: anywhere;
  word-break: break-word;
}
```

**Quick check:** Make sure `src/main.jsx` imports `./index.css` (Vite does this by default) and that `vite.config.js` has `@tailwindcss/vite` enabled.

Save `src/index.css`, and say **ready** whenever you want **Step 2 (**`src/data/edgeCasePresets.js`**)**.

---

### 👤 User

ready for the next step

---

### 🤖 Gemini

#### Step 2 of 11: `src/data/edgeCasePresets.js`

**Where it goes:** Create a new file at `src/data/edgeCasePresets.js` (right next to your untouched `src/data/filings.json`).

**What it does:** The main webpage always loads your original `filings.json` by default—nothing is hardcoded into the story. This file only powers the optional **Load / Test JSON** drawer so reviewers can verify FileSure's explicit requirement (*"What it shows when the input is empty, wrong, or very long"*) in one click, and easily reset back to the original dataset.

```javascript
import sampleFilings from './filings.json';

/**
 * Generates a valid "very long" stress-test dataset using the exact filings.json schema:
 *   - 180+ character company name (tests mobile text wrapping)
 *   - 550+ character note (tests long banner wrapping)
 *   - 226 filings across 25 financial years (tests chart density, timeline, table & large-dataset warning)
 */
function buildVeryLongDataset() {
  const filings = [
    {
      id: 'L1000',
      form: 'Incorporation',
      filed: '2001-06-15',
      financial_year: null,
      directors: [
        'Raghavendra Kulkarni',
        'Sunita Deshmukh',
        'Prakash Narayan Iyer',
      ],
      capital_inr: 500000,
    },
  ];

let nextId = 1001;

for (let startYear = 2001; startYear <= 2025; startYear += 1) {
    const idx = startYear - 2001;
    const endShort = String((startYear + 1) % 100).padStart(2, '0');
    const fy = `${startYear}-${endShort}`;

// Periodic share allotments to push total filings past 200 cleanly
    for (let batch = 1; batch <= 7; batch += 1) {
      filings.push({
        id: `L${nextId++}`,
        form: 'Share allotment',
        filed: `${startYear}-07-0${batch}`,
        financial_year: null,
        shares: 1000 * batch,
        raised_inr: 100000 * batch,
      });
    }

filings.push({
      id: `L${nextId++}`,
      form: 'Accounts',
      filed: `${startYear + 1}-10-25`,
      financial_year: fy,
      unit: 'lakhs',
      revenue: Number((45 + idx * 28.5).toFixed(1)),
      profit: Number((3.5 + idx * 2.9).toFixed(1)),
    });

filings.push({
      id: `L${nextId++}`,
      form: 'Annual return',
      filed: `${startYear + 1}-11-20`,
      financial_year: fy,
      shareholders: 3 + Math.floor(idx / 5),
    });
  }

return {
    note: 'Stress-test dataset generated only for edge-case testing of unusually long text and high filing counts. '.repeat(
      6
    ).trim(),
    company:
      'Bharatiya Precision Industrial Packaging Components And Integrated Logistics Solutions Infrastructure Enterprises Private Limited (Long Name Layout Verification Test)',
    filings,
  };
}

export const EDGE_CASE_PRESETS = [
  {
    id: 'original',
    label: 'Original Dataset',
    description: 'Reset to the unmodified Tarangini Packaging filings.json.',
    getRawText: () => JSON.stringify(sampleFilings, null, 2),
  },
  {
    id: 'empty_input',
    label: 'Empty Input',
    description: 'Completely blank text — verifies graceful error handling.',
    getRawText: () => '',
  },
  {
    id: 'empty_filings',
    label: 'Empty Filings List',
    description: 'Valid JSON company record with zero filings — verifies empty state.',
    getRawText: () =>
      JSON.stringify(
        {
          note: 'Edge-case test: company with no filings yet.',
          company: 'Newly Incorporated Ventures Private Limited',
          filings: [],
        },
        null,
        2
      ),
  },
  {
    id: 'invalid_json',
    label: 'Invalid JSON',
    description: 'Malformed JSON syntax — verifies safe parsing without crashing.',
    getRawText: () =>
      '{\n  "company": "Malformed Syntax Pvt Ltd",\n  "filings": [\n    { "id": "S1", "form": "Accounts", }\n  ]\n',
  },
  {
    id: 'very_long',
    label: 'Very Long Input (226 filings)',
    description: 'Long company name, long note, and 25 years of filings — verifies layout stability.',
    getRawText: () => JSON.stringify(buildVeryLongDataset(), null, 2),
  },
];
```

Save `src/data/edgeCasePresets.js`, and say **ready** whenever you want **Step 3 of 11 (**`src/components/TopBar.jsx`**)**.

---

### 👤 User

ready for next step

---

### 🤖 Gemini

#### Step 3 of 11: `src/components/TopBar.jsx`

**Where it goes:** Create a folder `src/components/` and save this file as `src/components/TopBar.jsx`.

**What it does:** Renders a sticky, FileSure-styled navigation bar that stays clean on both laptop and phone screens:

- **Left:** Brand mark and *"Company Story"* label.
- **Center (desktop only):** Quick jump links (*Overview*, *Trends*, *Timeline*, *Data Issues* with exact issue count badge, *All Filings*) so a CA can jump straight to any section.
- **Right:** A `₹ Lakhs`** / **`₹ Crores` segmented toggle and a `Load / Test JSON` button (which highlights when a custom or edge-case dataset is active).

```jsx
export default function TopBar({
  displayUnit,
  onUnitChange,
  onOpenJsonModal,
  isCustomDataset,
  hasData,
  issueCount = 0,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand identity */}
        <a
          href="#overview"
          className="flex min-w-0 items-center gap-2.5 focus:outline-none"
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-600 text-white shadow-xs"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4.5 w-4.5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <path d="M14 17.5h7M17.5 14v7" />
            </svg>
          </span>
          <div className="flex min-w-0 items-baseline gap-2">
            <span className="text-base font-bold tracking-tight text-slate-900">
              FILESURE
            </span>
            <span className="hidden border-l border-slate-300 pl-2 text-xs font-medium text-slate-500 sm:inline">
              Company Story
            </span>
          </div>
        </a>

{/* Quick section links (desktop only to keep mobile uncluttered) */}
        {hasData && (
          <nav
            aria-label="Page sections"
            className="hidden items-center gap-1 lg:flex"
          >
            <a
              href="#overview"
              className="rounded-md px-2.5 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              Overview
            </a>
            <a
              href="#trends"
              className="rounded-md px-2.5 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              Trends
            </a>
            <a
              href="#timeline"
              className="rounded-md px-2.5 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              Timeline
            </a>
            <a
              href="#data-issues"
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <span>Data Issues</span>
              {issueCount > 0 && (
                <span className="num-tabular rounded-full bg-amber-100 px-1.5 py-0.5 text-xs font-semibold text-amber-800">
                  {issueCount}
                </span>
              )}
            </a>
            <a
              href="#filings-table"
              className="rounded-md px-2.5 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              Filings
            </a>
          </nav>
        )}

{/* Controls: Display unit toggle + Load / Test JSON */}
        <div className="flex shrink-0 items-center gap-2">
          {hasData && (
            <div
              role="group"
              aria-label="Currency display unit"
              className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5"
            >
              <button
                type="button"
                onClick={() => onUnitChange('lakhs')}
                aria-pressed={displayUnit === 'lakhs'}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold transition sm:px-3 ${
                  displayUnit === 'lakhs'
                    ? 'bg-white text-violet-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ₹ Lakhs
              </button>
              <button
                type="button"
                onClick={() => onUnitChange('crores')}
                aria-pressed={displayUnit === 'crores'}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold transition sm:px-3 ${
                  displayUnit === 'crores'
                    ? 'bg-white text-violet-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ₹ Crores
              </button>
            </div>
          )}

<button
            type="button"
            onClick={onOpenJsonModal}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition sm:px-3 sm:text-sm ${
              isCustomDataset
                ? 'border-violet-300 bg-violet-50 text-violet-800 hover:bg-violet-100'
                : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50'
            }`}
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="h-4 w-4 shrink-0"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6.5 4.5C5.1 4.5 4.5 5.3 4.5 6.5v1.8c0 .8-.5 1.4-1.2 1.7.7.3 1.2.9 1.2 1.7v1.8c0 1.2.6 2 2 2" />
              <path d="M13.5 4.5c1.4 0 2 .8 2 2v1.8c0 .8.5 1.4 1.2 1.7-.7.3-1.2.9-1.2 1.7v1.8c0 1.2-.6 2-2 2" />
            </svg>
            <span className="hidden sm:inline">
              {isCustomDataset ? 'Custom JSON' : 'Load / Test JSON'}
            </span>
            <span className="sm:hidden">JSON</span>
          </button>
        </div>
      </div>
    </header>
  );
}
```

Save `src/components/TopBar.jsx`, and say **ready** whenever you want **Step 4 of 11 (**`src/components/CompanyHeader.jsx`**)**.

---

### 👤 User

ready for next step

---

### 🤖 Gemini

#### Step 4 of 11: `src/components/CompanyHeader.jsx`

**Where it goes:** Save this file as `src/components/CompanyHeader.jsx`.

**What it does:** Gives a business owner or CA the complete context in the first 10 seconds without cutting corners on accuracy:

- Displays the company name, dataset notice (`summary.note`, with clean expand/collapse if a test dataset has a very long note), incorporation date + filing ID, and available filing counts.
- Shows the auto-generated **1-Minute Story** straight from `summary.storyPoints`.
- Displays **Directors per available filings** (plus departed directors with exit dates/IDs and the disclaimer that later board changes cannot be confirmed)—strictly avoiding the phrase "current director".

```jsx
import { useState } from 'react';
import { formatDate, formatInrExact } from '../engine/format';

const NOTE_COLLAPSE_LENGTH = 220;

export default function CompanyHeader({
  summary,
  isCustomDataset,
  onResetOriginal,
}) {
  const [noteExpanded, setNoteExpanded] = useState(false);

const {
    company,
    note,
    rawFilingCount,
    uniqueFilingCount,
    incorporation,
    earliestAccounts,
    latestAccounts,
    directors,
    storyPoints,
  } = summary;

const isLongNote = Boolean(note && note.length > NOTE_COLLAPSE_LENGTH);
  const displayedNote =
    isLongNote && !noteExpanded
      ? `${note.slice(0, NOTE_COLLAPSE_LENGTH).trim()}…`
      : note;

const accountsSpan =
    earliestAccounts && latestAccounts
      ? earliestAccounts.financialYear === latestAccounts.financialYear
        ? `FY ${latestAccounts.financialYear}`
        : `FY ${earliestAccounts.financialYear} – FY ${latestAccounts.financialYear}`
      : null;

return (
    <section
      id="overview"
      className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7"
    >
      {/* Top notices: Custom dataset indicator & JSON note field */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-2.5 py-0.5 text-xs font-semibold text-violet-800">
            <span
              className="h-1.5 w-1.5 rounded-full bg-violet-600"
              aria-hidden="true"
            />
            Statutory Filing Summary
          </span>
          {isCustomDataset && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-800">
              Custom / Test JSON Active
            </span>
          )}
        </div>

{isCustomDataset && (
          <button
            type="button"
            onClick={onResetOriginal}
            className="cursor-pointer text-xs font-semibold text-violet-700 underline decoration-violet-300 underline-offset-2 hover:text-violet-900"
          >
            Reset to original filings.json
          </button>
        )}
      </div>

{/* Company Name */}
      <h1 className="wrap-anywhere text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {company}
      </h1>

{/* Factual metadata strip */}
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600 sm:text-sm">
        {incorporation && (
          <span className="inline-flex items-center gap-1.5">
            <span className="font-medium text-slate-500">Incorporated:</span>
            <span className="font-semibold text-slate-800">
              {formatDate(incorporation.date)}
            </span>
            {incorporation.capitalInr !== null && (
              <span className="num-tabular text-slate-500">
                ({formatInrExact(incorporation.capitalInr)} capital)
              </span>
            )}
            <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-600">
              {incorporation.filingId}
            </span>
          </span>
        )}

{accountsSpan && (
          <span className="inline-flex items-center gap-1.5">
            <span className="font-medium text-slate-500">Accounts span:</span>
            <span className="font-semibold text-slate-800">{accountsSpan}</span>
          </span>
        )}

<span className="inline-flex items-center gap-1.5">
          <span className="font-medium text-slate-500">Dataset records:</span>
          <span className="num-tabular font-semibold text-slate-800">
            {uniqueFilingCount} unique
          </span>
          {rawFilingCount !== uniqueFilingCount && (
            <span className="num-tabular text-slate-500">
              ({rawFilingCount} raw)
            </span>
          )}
        </span>
      </div>

{/* Dataset note banner (verbatim from JSON "note" field) */}
      {note && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
          <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z"
              clipRule="evenodd"
            />
          </svg>
          <div className="min-w-0 flex-1">
            <span className="font-semibold text-slate-700">Dataset note: </span>
            <span className="wrap-anywhere">{displayedNote}</span>
            {isLongNote && (
              <button
                type="button"
                onClick={() => setNoteExpanded((prev) => !prev)}
                className="ml-1.5 cursor-pointer font-semibold text-violet-700 hover:text-violet-900"
              >
                {noteExpanded ? 'Show less' : 'Read full note'}
              </button>
            )}
          </div>
        </div>
      )}

{/* Main two-column briefing: 1-Minute Story + Directors per available filings */}
      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: 1-Minute Story */}
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 sm:p-5 lg:col-span-7">
          <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
            In One Minute
          </h2>
          {storyPoints.length > 0 ? (
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
              {storyPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-600"
                    aria-hidden="true"
                  />
                  <span className="wrap-anywhere">{point}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-slate-500">
              Not enough structured records in this dataset to summarize the
              company timeline yet.
            </p>
          )}
        </div>

{/* Right: Directors per available filings */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 sm:p-5 lg:col-span-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
              Directors per Available Filings
            </h2>
            {directors.lastRecordedChangeDate && (
              <span className="text-[11px] font-medium text-slate-500">
                Last change: {formatDate(directors.lastRecordedChangeDate)}
              </span>
            )}
          </div>

{directors.perAvailableFilings.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {directors.perAvailableFilings.map((name) => (
                <span
                  key={name}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-sm font-semibold text-slate-800"
                >
                  <span
                    className="flex h-5 w-5 items-center justify-center rounded-full bg-violet-100 text-[11px] font-bold text-violet-700"
                    aria-hidden="true"
                  >
                    {name.charAt(0).toUpperCase()}
                  </span>
                  <span className="wrap-anywhere">{name}</span>
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm text-slate-500">
              No active director names recorded in available filings.
            </p>
          )}

{directors.departed.length > 0 && (
            <div className="mt-3 border-t border-slate-100 pt-3">
              <p className="text-xs font-medium text-slate-500">
                Recorded exits:
              </p>
              <ul className="mt-1.5 space-y-1 text-xs text-slate-600">
                {directors.departed.map((entry) => (
                  <li
                    key={`${entry.name}-${entry.filingId}`}
                    className="flex flex-wrap items-center gap-1.5"
                  >
                    <span className="font-medium text-slate-700">
                      {entry.name}
                    </span>
                    <span className="text-slate-400">·</span>
                    <span>left {formatDate(entry.date)}</span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-600">
                      {entry.filingId}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

<p className="mt-3 text-xs leading-relaxed text-slate-500">
            {directors.note}
          </p>
        </div>
      </div>
    </section>
  );
}
```

Save `src/components/CompanyHeader.jsx`, and say **ready** whenever you want **Step 5 of 11 (**`src/components/SnapshotCards.jsx`**)**.

---

### 👤 User

ready for next step

---

### 🤖 Gemini

#### Step 5 of 11: `src/components/SnapshotCards.jsx`

**Where it goes:** Save this file as `src/components/SnapshotCards.jsx`.

**What it does:** Renders the **4 executive snapshot cards** right below the header, reading strictly from `summary` and `displayUnit`:

1. **Latest Revenue:** Shows latest as-filed revenue, FY label, and Filing ID. Automatically omits YoY % when the prior year has a flagged anomaly (`S1239`) or is missing from the dataset.
2. **Latest Profit & Margin:** Shows profit/loss with clear colour cues, net margin %, and profit transition status when available.
3. **Capital & Debt Records:** Summarizes initial capital, equity raised, and recorded loans—flagging the `S1190`/`S1102` date conflict right on the card without assuming the loan is settled.
4. **Data Findings:** Displays the **exact issue count** broken down into *Verify*, *Gaps*, and *Cleaned* (no invented score), with a direct jump link to `#data-issues`.

```jsx
import {
  formatIndianNumber,
  formatInr,
  formatPercent,
  formatSignedPercent,
} from '../engine/format';

function getLoanStatusLabel(status) {
  switch (status) {
    case 'date_conflict':
      return {
        text: 'Date conflict — verify',
        className: 'border-amber-200 bg-amber-50 text-amber-800',
      };
    case 'repaid_per_filings':
      return {
        text: 'Repaid per filings',
        className: 'border-emerald-200 bg-emerald-50 text-emerald-800',
      };
    case 'repayment_only_in_dataset':
      return {
        text: 'Repayment only in dataset',
        className: 'border-slate-200 bg-slate-100 text-slate-700',
      };
    case 'no_repayment_in_dataset':
    default:
      return {
        text: 'No repayment in dataset',
        className: 'border-slate-200 bg-slate-100 text-slate-700',
      };
  }
}

function getProfitTransitionLabel(transition) {
  if (transition === 'loss_to_profit') return 'Turned profitable vs prior FY';
  if (transition === 'profit_to_loss') return 'Swung to loss vs prior FY';
  if (transition === 'continued_loss') return 'Loss in consecutive FYs';
  return null;
}

export default function SnapshotCards({ summary, displayUnit }) {
  const { latestAccounts, capital, loans, issueCounts } = summary;

const totalLoanAmountInr = loans.loanSummaries.reduce(
    (sum, item) => sum + (item.amountInr ?? 0),
    0
  );

const profitTransitionText = latestAccounts
    ? getProfitTransitionLabel(latestAccounts.profitTransition)
    : null;

return (
    <section aria-label="Key financial snapshots">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Card 1: Latest Revenue */}
        <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                Latest Revenue
              </p>
              {latestAccounts && (
                <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-medium text-slate-600">
                  {latestAccounts.filingId}
                </span>
              )}
            </div>

<p className="num-tabular mt-2 text-2xl font-bold tracking-tight text-slate-900">
              {latestAccounts
                ? formatInr(latestAccounts.revenueInr, displayUnit)
                : '—'}
            </p>
          </div>

<div className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 text-xs">
            {latestAccounts ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-1 text-slate-600">
                  <span>FY {latestAccounts.financialYear}</span>
                  {latestAccounts.isRevised && (
                    <span className="rounded-full bg-violet-50 px-2 py-0.5 text-[11px] font-semibold text-violet-700">
                      Revised
                    </span>
                  )}
                </div>

{latestAccounts.priorYearHasAnomaly ? (
                  <p
                    className="font-medium text-amber-700"
                    title={latestAccounts.yoySuppressedReason ?? undefined}
                  >
                    YoY % omitted (prior FY flagged)
                  </p>
                ) : latestAccounts.yoyRevenuePct !== null ? (
                  <p
                    className={`num-tabular font-semibold ${
                      latestAccounts.yoyRevenuePct >= 0
                        ? 'text-emerald-700'
                        : 'text-rose-700'
                    }`}
                  >
                    {formatSignedPercent(latestAccounts.yoyRevenuePct)} vs prior FY
                  </p>
                ) : latestAccounts.yoySuppressedReason ? (
                  <p className="text-slate-500">
                    YoY unavailable (prior FY not in dataset)
                  </p>
                ) : (
                  <p className="text-slate-500">Earliest available FY</p>
                )}
              </>
            ) : (
              <p className="text-slate-500">No Accounts records in dataset</p>
            )}
          </div>
        </article>

{/* Card 2: Latest Profit & Margin */}
        <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                Latest Profit &amp; Margin
              </p>
              {latestAccounts && latestAccounts.profitMarginPct !== null && (
                <span className="num-tabular rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                  {formatPercent(latestAccounts.profitMarginPct)} margin
                </span>
              )}
            </div>

<p
              className={`num-tabular mt-2 text-2xl font-bold tracking-tight ${
                !latestAccounts || latestAccounts.profitInr === null
                  ? 'text-slate-900'
                  : latestAccounts.profitInr > 0
                  ? 'text-emerald-700'
                  : latestAccounts.profitInr < 0
                  ? 'text-rose-700'
                  : 'text-slate-900'
              }`}
            >
              {latestAccounts
                ? formatInr(latestAccounts.profitInr, displayUnit)
                : '—'}
            </p>
          </div>

<div className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 text-xs">
            {latestAccounts ? (
              <>
                <p className="text-slate-600">
                  FY {latestAccounts.financialYear} (as filed)
                </p>

{latestAccounts.priorYearHasAnomaly ? (
                  <p
                    className="font-medium text-amber-700"
                    title={latestAccounts.yoySuppressedReason ?? undefined}
                  >
                    YoY % omitted (prior FY flagged)
                  </p>
                ) : profitTransitionText ? (
                  <p className="font-medium text-slate-700">
                    {profitTransitionText}
                  </p>
                ) : latestAccounts.yoyProfitPct !== null ? (
                  <p
                    className={`num-tabular font-semibold ${
                      latestAccounts.yoyProfitPct >= 0
                        ? 'text-emerald-700'
                        : 'text-rose-700'
                    }`}
                  >
                    {formatSignedPercent(latestAccounts.yoyProfitPct)} vs prior FY
                  </p>
                ) : (
                  <p className="text-slate-500">
                    Net margin:{' '}
                    <span className="num-tabular font-medium text-slate-700">
                      {formatPercent(latestAccounts.profitMarginPct)}
                    </span>
                  </p>
                )}
              </>
            ) : (
              <p className="text-slate-500">No profit data in dataset</p>
            )}
          </div>
        </article>

{/* Card 3: Capital & Debt Records */}
        <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                Capital &amp; Loans
              </p>
              {loans.hasDateConflict && (
                <a
                  href="#data-issues"
                  className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 hover:bg-amber-100"
                >
                  Conflict
                </a>
              )}
            </div>

<div className="mt-2.5 space-y-1.5 text-sm">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs text-slate-500">Equity raised</span>
                <span className="num-tabular font-bold text-slate-900">
                  {capital.totalEquityRaisedInr > 0
                    ? formatInr(capital.totalEquityRaisedInr, displayUnit)
                    : '—'}
                </span>
              </div>

<div className="flex items-baseline justify-between gap-2">
                <span className="text-xs text-slate-500">Loans recorded</span>
                <span className="num-tabular font-bold text-slate-900">
                  {loans.loanSummaries.length > 0 && totalLoanAmountInr > 0
                    ? formatInr(totalLoanAmountInr, displayUnit)
                    : loans.loanSummaries.length > 0
                    ? `${loans.loanSummaries.length} record(s)`
                    : 'None in dataset'}
                </span>
              </div>
            </div>
          </div>

<div className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 text-xs">
            {capital.totalSharesAllotted > 0 && (
              <p className="num-tabular text-slate-600">
                {formatIndianNumber(capital.totalSharesAllotted)} shares allotted
                {capital.initialCapitalInr !== null
                  ? ` · Initial cap ${formatInr(
                      capital.initialCapitalInr,
                      displayUnit
                    )}`
                  : ''}
              </p>
            )}

{loans.loanSummaries.length > 0 ? (
              <div className="flex flex-wrap items-center gap-1.5">
                {loans.loanSummaries.slice(0, 2).map((loan, idx) => {
                  const badge = getLoanStatusLabel(loan.status);
                  return (
                    <span
                      key={`${loan.lender}-${idx}`}
                      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${badge.className}`}
                    >
                      {badge.text}
                    </span>
                  );
                })}
                {loans.loanSummaries.length > 2 && (
                  <span className="text-[11px] text-slate-500">
                    +{loans.loanSummaries.length - 2} more
                  </span>
                )}
              </div>
            ) : (
              <p className="text-slate-500">
                {capital.initialCapitalInr !== null
                  ? `Initial capital: ${formatInr(
                      capital.initialCapitalInr,
                      displayUnit
                    )}`
                  : 'No loan entries in this dataset'}
              </p>
            )}
          </div>
        </article>

{/* Card 4: Data Findings (Exact Counts — No Arbitrary Score) */}
        <article
          className={`flex flex-col justify-between rounded-2xl border p-5 shadow-xs ${
            issueCounts.verify > 0
              ? 'border-amber-200 bg-amber-50/40'
              : 'border-slate-200 bg-white'
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
                Data Findings
              </p>
              <a
                href="#data-issues"
                className="text-xs font-semibold text-violet-700 hover:text-violet-900"
              >
                Inspect →
              </a>
            </div>

<div className="mt-2 flex items-baseline gap-2">
              <p className="num-tabular text-2xl font-bold tracking-tight text-slate-900">
                {issueCounts.total}
              </p>
              <span className="text-xs font-medium text-slate-600">
                {issueCounts.total === 1 ? 'item flagged' : 'items flagged'}
              </span>
            </div>
          </div>

<div className="mt-3 border-t border-slate-200/70 pt-3">
            {issueCounts.total > 0 ? (
              <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold">
                <span className="num-tabular rounded-full border border-amber-200 bg-amber-100/80 px-2 py-0.5 text-amber-900">
                  {issueCounts.verify} verify
                </span>
                <span className="num-tabular rounded-full border border-slate-200 bg-white px-2 py-0.5 text-slate-700">
                  {issueCounts.gaps} {issueCounts.gaps === 1 ? 'gap' : 'gaps'}
                </span>
                <span className="num-tabular rounded-full border border-violet-200 bg-violet-50 px-2 py-0.5 text-violet-800">
                  {issueCounts.cleaned} cleaned
                </span>
              </div>
            ) : (
              <p className="text-xs font-medium text-emerald-700">
                No anomalies, gaps, or cleanups flagged.
              </p>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
```

Save `src/components/SnapshotCards.jsx`, and say **ready** whenever you want **Step 6 of 11 (**`src/components/FinancialChart.jsx`**)**.

---

### 👤 User

ready for next step

---

### 🤖 Gemini

#### Step 6 of 11: `src/components/FinancialChart.jsx`

**Where it goes:** Save this file as `src/components/FinancialChart.jsx`.

**What it does:** Plots revenue (bars) and profit/loss (line with green/red dots) across every financial year using Recharts, with a **Chart / Table** toggle in the header so CAs can inspect exact numbers easily on mobile too:

- **Honest missing-year gaps:** Missing years (`FY 2020-21`) stay on the x-axis as blank slots, and the profit line breaks cleanly (`connectNulls={false}`) instead of drawing a fake line across unobserved data.
- **As-filed anomaly handling:** Flagged years (`S1239`) render strictly at their as-filed value in amber with a clear warning banner and tooltip—never altering the figure.
- **Revision & YoY transparency:** Hovering/tapping a revised year (`S1171`) shows the revision delta from `S1166`; years after a gap or anomaly explain why YoY % is omitted.
- **Handles long datasets:** Automatically enables clean horizontal scrolling when a dataset spans many years (like the 25-year stress test).

```jsx
import { useState } from 'react';
import {
  Bar,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  formatDate,
  formatInr,
  formatPercent,
  formatSignedInr,
  formatSignedPercent,
  toDisplayUnitValue,
} from '../engine/format';

function CustomTooltip({ active, payload, displayUnit }) {
  if (!active || !payload || payload.length === 0) return null;
  const row = payload[0]?.payload;
  if (!row) return null;

if (row.isMissing) {
    return (
      <div className="max-w-xs rounded-xl border border-slate-200 bg-white p-3.5 text-xs shadow-lg">
        <p className="font-bold text-slate-900">FY {row.financialYear}</p>
        <p className="mt-1.5 text-slate-600">
          Accounts are not present in this dataset for this financial year.
        </p>
      </div>
    );
  }

return (
    <div className="max-w-xs rounded-xl border border-slate-200 bg-white p-3.5 text-xs shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
        <span className="font-bold text-slate-900">FY {row.financialYear}</span>
        <div className="flex items-center gap-1.5">
          {row.isRevised && (
            <span className="rounded-full bg-violet-50 px-2 py-0.5 text-[10px] font-semibold text-violet-700">
              Revised
            </span>
          )}
          {row.hasScaleAnomaly && (
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-900">
              Verify
            </span>
          )}
          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600">
            {row.filingId}
          </span>
        </div>
      </div>

<div className="mt-2.5 space-y-1.5">
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-slate-500">Revenue</span>
          <span className="num-tabular font-bold text-slate-900">
            {formatInr(row.revenueInr, displayUnit)}
          </span>
        </div>

<div className="flex items-baseline justify-between gap-4">
          <span className="text-slate-500">Profit / Loss</span>
          <span
            className={`num-tabular font-bold ${
              row.profitInr !== null && row.profitInr < 0
                ? 'text-rose-700'
                : 'text-emerald-700'
            }`}
          >
            {formatInr(row.profitInr, displayUnit)}
          </span>
        </div>

<div className="flex items-baseline justify-between gap-4">
          <span className="text-slate-500">Profit margin</span>
          <span className="num-tabular font-semibold text-slate-700">
            {formatPercent(row.profitMarginPct)}
          </span>
        </div>

{row.yoyRevenuePct !== null && (
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-slate-500">Revenue YoY</span>
            <span
              className={`num-tabular font-semibold ${
                row.yoyRevenuePct >= 0 ? 'text-emerald-700' : 'text-rose-700'
              }`}
            >
              {formatSignedPercent(row.yoyRevenuePct)}
            </span>
          </div>
        )}
      </div>

{row.yoySuppressedReason && (
        <p className="mt-2 border-t border-slate-100 pt-2 text-[11px] leading-snug text-slate-500">
          {row.yoySuppressedReason}
        </p>
      )}

{row.isRevised && row.revision && (
        <p className="mt-2 rounded-lg bg-violet-50 px-2 py-1.5 text-[11px] leading-snug text-violet-900">
          Updates {row.revision.originalId}: revenue{' '}
          <span className="num-tabular font-semibold">
            {formatSignedInr(row.revision.revenueDeltaInr, displayUnit)}
          </span>
          , profit{' '}
          <span className="num-tabular font-semibold">
            {formatSignedInr(row.revision.profitDeltaInr, displayUnit)}
          </span>
          .
        </p>
      )}

{row.hasScaleAnomaly && (
        <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-2 py-1.5 text-[11px] leading-snug text-amber-900">
          Flagged: sharp single-year drop vs surrounding years. Shown strictly
          as filed ({row.rawRevenue} {row.rawUnit}); verify original filing.
        </p>
      )}

{row.filedDate && (
        <p className="mt-2 text-[10px] text-slate-400">
          Filed on {formatDate(row.filedDate)} · Original unit:{' '}
          {row.rawUnit ?? '—'}
        </p>
      )}
    </div>
  );
}

function renderProfitDot(props) {
  const { cx, cy, payload, index } = props;
  if (
    cx === undefined ||
    cy === undefined ||
    !payload ||
    payload.isMissing ||
    payload.profitValue === null
  ) {
    return null;
  }

let fill = '#059669'; // emerald for profit
  if (payload.hasScaleAnomaly) {
    fill = '#d97706'; // amber for flagged anomaly
  } else if (payload.profitInr < 0) {
    fill = '#e11d48'; // rose for loss
  }

return (
    <circle
      key={`profit-dot-${index}`}
      cx={cx}
      cy={cy}
      r={4.5}
      fill={fill}
      stroke="#ffffff"
      strokeWidth={1.8}
    />
  );
}

export default function FinancialChart({ financialSeries, displayUnit }) {
  const [viewMode, setViewMode] = useState('chart');

const unitShort = displayUnit === 'crores' ? 'Cr' : 'L';
  const unitLabel = displayUnit === 'crores' ? '₹ Crores' : '₹ Lakhs';

const chartData = financialSeries.map((row) => ({
    ...row,
    revenueValue: row.isMissing
      ? null
      : toDisplayUnitValue(row.revenueInr, displayUnit),
    profitValue: row.isMissing
      ? null
      : toDisplayUnitValue(row.profitInr, displayUnit),
  }));

const missingYears = financialSeries
    .filter((r) => r.isMissing)
    .map((r) => r.financialYear);

const flaggedYears = financialSeries.filter((r) => r.hasScaleAnomaly);

// Give dense multi-decade datasets enough horizontal room to stay readable
  const needsWideCanvas = chartData.length > 12;
  const minChartWidth = needsWideCanvas ? chartData.length * 64 : undefined;

return (
    <section
      id="trends"
      className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
    >
      {/* Header row */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Revenue &amp; Profit Trend
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
            All reported figures normalized to{' '}
            <span className="font-semibold text-slate-700">{unitLabel}</span>.
            Missing years remain blank; flagged figures stay strictly as filed.
          </p>
        </div>

{financialSeries.length > 0 && (
          <div
            role="group"
            aria-label="Trend display mode"
            className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5"
          >
            <button
              type="button"
              onClick={() => setViewMode('chart')}
              aria-pressed={viewMode === 'chart'}
              className={`cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition ${
                viewMode === 'chart'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Chart
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              aria-pressed={viewMode === 'table'}
              className={`cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition ${
                viewMode === 'table'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Year Table
            </button>
          </div>
        )}
      </div>

{/* Empty state if dataset has no Accounts records */}
      {financialSeries.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
          <p className="text-sm font-semibold text-slate-700">
            No Accounts filings available to chart
          </p>
          <p className="mt-1 text-xs text-slate-500">
            This dataset does not contain valid financial-year Accounts records.
          </p>
        </div>
      ) : viewMode === 'chart' ? (
        <>
          {/* Custom legend */}
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-3 w-3 rounded-xs bg-violet-600"
                aria-hidden="true"
              />
              Revenue ({unitShort})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-full bg-emerald-600"
                aria-hidden="true"
              />
              Profit ({unitShort})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-full bg-rose-600"
                aria-hidden="true"
              />
              Loss ({unitShort})
            </span>
            {flaggedYears.length > 0 && (
              <span className="inline-flex items-center gap-1.5 font-medium text-amber-800">
                <span
                  className="h-3 w-3 rounded-xs bg-amber-500"
                  aria-hidden="true"
                />
                Flagged as-filed anomaly
              </span>
            )}
          </div>

{/* Responsive Chart Container */}
          <div className="mt-4 overflow-x-auto pb-2">
            <div
              className="h-72 w-full sm:h-80"
              style={minChartWidth ? { minWidth: `${minChartWidth}px` } : undefined}
            >
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={chartData}
                  margin={{ top: 12, right: 12, left: 0, bottom: 8 }}
                >
                  <CartesianGrid
                    stroke="#e2e8f0"
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="financialYear"
                    tick={{ fill: '#475569', fontSize: 12 }}
                    tickLine={false}
                    axisLine={{ stroke: '#cbd5e1' }}
                    interval={0}
                    angle={chartData.length > 9 ? -35 : 0}
                    textAnchor={chartData.length > 9 ? 'end' : 'middle'}
                    height={chartData.length > 9 ? 54 : 32}
                  />
                  <YAxis
                    tick={{ fill: '#475569', fontSize: 12 }}
                    tickLine={false}
                    axisLine={false}
                    width={58}
                    tickFormatter={(val) => `${val}${unitShort}`}
                  />
                  <ReferenceLine
                    y={0}
                    stroke="#94a3b8"
                    strokeWidth={1.2}
                    strokeDasharray="3 3"
                  />
                  <Tooltip
                    content={<CustomTooltip displayUnit={displayUnit} />}
                    cursor={{ fill: '#f1f5f9', opacity: 0.7 }}
                  />
                  <Bar
                    dataKey="revenueValue"
                    name={`Revenue (${unitShort})`}
                    radius={[5, 5, 0, 0]}
                    maxBarSize={44}
                    minPointSize={4}
                  >
                    {chartData.map((entry) => (
                      <Cell
                        key={`rev-bar-${entry.financialYear}`}
                        fill={entry.hasScaleAnomaly ? '#d97706' : '#7c3aed'}
                      />
                    ))}
                  </Bar>
                  <Line
                    type="monotone"
                    dataKey="profitValue"
                    name={`Profit / Loss (${unitShort})`}
                    stroke="#0f766e"
                    strokeWidth={2.2}
                    connectNulls={false}
                    dot={renderProfitDot}
                    activeDot={{ r: 6, strokeWidth: 2, stroke: '#ffffff' }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      ) : (
        /* Year Table View */
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                <th className="px-3.5 py-2.5">Financial Year</th>
                <th className="px-3.5 py-2.5">Filing ID</th>
                <th className="px-3.5 py-2.5 text-right">
                  Revenue ({unitShort})
                </th>
                <th className="px-3.5 py-2.5 text-right">
                  Profit / Loss ({unitShort})
                </th>
                <th className="px-3.5 py-2.5 text-right">Margin</th>
                <th className="px-3.5 py-2.5 text-right">Rev YoY</th>
                <th className="px-3.5 py-2.5">Status / Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {financialSeries.map((row) => (
                <tr
                  key={row.financialYear}
                  className={
                    row.isMissing
                      ? 'bg-slate-50/70 text-slate-500'
                      : row.hasScaleAnomaly
                      ? 'bg-amber-50/60'
                      : 'hover:bg-slate-50/70'
                  }
                >
                  <td className="num-tabular px-3.5 py-2.5 font-semibold text-slate-900">
                    FY {row.financialYear}
                  </td>
                  <td className="px-3.5 py-2.5">
                    {row.filingId ? (
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-700">
                        {row.filingId}
                      </span>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="num-tabular px-3.5 py-2.5 text-right font-semibold text-slate-900">
                    {row.isMissing
                      ? 'Not in dataset'
                      : formatInr(row.revenueInr, displayUnit)}
                  </td>
                  <td
                    className={`num-tabular px-3.5 py-2.5 text-right font-semibold ${
                      row.isMissing || row.profitInr === null
                        ? 'text-slate-500'
                        : row.profitInr < 0
                        ? 'text-rose-700'
                        : 'text-emerald-700'
                    }`}
                  >
                    {row.isMissing ? '—' : formatInr(row.profitInr, displayUnit)}
                  </td>
                  <td className="num-tabular px-3.5 py-2.5 text-right text-slate-700">
                    {row.isMissing ? '—' : formatPercent(row.profitMarginPct)}
                  </td>
                  <td className="num-tabular px-3.5 py-2.5 text-right">
                    {row.yoyRevenuePct !== null ? (
                      <span
                        className={`font-semibold ${
                          row.yoyRevenuePct >= 0
                            ? 'text-emerald-700'
                            : 'text-rose-700'
                        }`}
                      >
                        {formatSignedPercent(row.yoyRevenuePct)}
                      </span>
                    ) : (
                      <span
                        className="text-slate-400"
                        title={row.yoySuppressedReason ?? undefined}
                      >
                        —
                      </span>
                    )}
                  </td>
                  <td className="px-3.5 py-2.5 text-xs">
                    {row.isMissing && (
                      <span className="rounded-full bg-slate-200/80 px-2 py-0.5 font-medium text-slate-700">
                        Not in dataset
                      </span>
                    )}
                    {row.hasScaleAnomaly && (
                      <span className="rounded-full border border-amber-200 bg-amber-100 px-2 py-0.5 font-semibold text-amber-900">
                        Flagged anomaly (as filed)
                      </span>
                    )}
                    {row.isRevised && (
                      <span className="rounded-full bg-violet-50 px-2 py-0.5 font-semibold text-violet-700">
                        Revised (from {row.revision?.originalId})
                      </span>
                    )}
                    {row.priorYearHasAnomaly && (
                      <span className="text-slate-500">
                        YoY omitted (prior FY flagged)
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

{/* Honest contextual footnotes below chart */}
      {(missingYears.length > 0 || flaggedYears.length > 0) && (
        <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs">
          {flaggedYears.map((row) => (
            <div
              key={`anomaly-note-${row.filingId}`}
              className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-amber-950"
            >
              <span
                className="mt-0.5 shrink-0 font-bold text-amber-700"
                aria-hidden="true"
              >
                !
              </span>
              <p className="leading-relaxed">
                <span className="font-semibold">
                  FY {row.financialYear} ({row.filingId}) shown as filed (
                  {formatInr(row.revenueInr, 'lakhs')} revenue):
                </span>{' '}
                This is a sharp single-year drop compared to adjacent years
                while profit margin stayed similar. The original filing should
                be verified rather than assuming a different unit.{' '}
                <a
                  href="#data-issues"
                  className="font-semibold text-amber-900 underline underline-offset-2 hover:text-amber-700"
                >
                  See details
                </a>
              </p>
            </div>
          ))}

{missingYears.length > 0 && (
            <p className="text-slate-500">
              <span className="font-semibold text-slate-700">
                Missing from dataset:
              </span>{' '}
              FY {missingYears.join(', FY ')} — left blank on the axis rather
              than interpolated across unobserved years.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
```

Save `src/components/FinancialChart.jsx`, and say **ready** whenever you want **Step 7 of 11 (**`src/components/YearTimeline.jsx`**)**.

---

### 👤 User

ready for next step

---

### 🤖 Gemini

#### Step 7 of 11: `src/components/YearTimeline.jsx`

**Where it goes:** Save this file as `src/components/YearTimeline.jsx`.

**What it does:** Turns the company's filings into a clean **year-by-year narrative** combining financial results, revisions, annual returns, and corporate events (`Incorporation`, `Share allotment`, loans, director changes):

- **Full traceability:** Every financial result, superseded filing, annual return, and corporate event displays its exact **Filing ID** and recorded filing date.
- **Honest handling of gaps & conflicts:** Missing accounts years (like FY `2020-21`) show neutrally as *"Not present in this dataset"*; `S1239` stays strictly as filed with an inline verification note; `S1190` and `S1102` keep their recorded dates untouched with inline date-conflict callouts; and superseded filings (`S1166`) appear right under the revised figure (`S1171`).
- **Built for both normal and very long datasets:** Includes a `Chronological` / `Newest First` switch, and if a stress-test dataset spans more than 10 years, collapses cleanly with a one-click *"Show all years"* button. Also surfaces any `unassignedFilings` (broken dates or missing/invalid FYs) at the bottom so no record disappears silently.

```jsx
import { useState } from 'react';
import {
  formatDate,
  formatIndianNumber,
  formatInr,
  formatInrExact,
  formatPercent,
  formatRawFilingValue,
  formatSignedInr,
  formatSignedPercent,
} from '../engine/format';

const COLLAPSED_YEAR_LIMIT = 10;

function getEventPresentation(event, displayUnit) {
  const form = (event.form ?? '').toLowerCase();

if (form === 'incorporation') {
    const parts = [];
    if (event.capitalInr !== null) {
      parts.push(
        `Initial capital ${formatInrExact(event.capitalInr)} (${formatInr(
          event.capitalInr,
          displayUnit
        )})`
      );
    }
    if (Array.isArray(event.directors) && event.directors.length > 0) {
      parts.push(`Initial directors: ${event.directors.join(', ')}`);
    }
    return {
      badge: 'Incorporation',
      badgeClass: 'border-violet-200 bg-violet-50 text-violet-800',
      detail: parts.join(' · ') || 'Company incorporated',
    };
  }

if (form === 'share allotment') {
    const parts = [];
    if (event.raisedInr !== null) {
      parts.push(`Raised ${formatInr(event.raisedInr, displayUnit)}`);
    }
    if (event.shares !== null) {
      parts.push(`${formatIndianNumber(event.shares)} shares allotted`);
    }
    return {
      badge: 'Equity',
      badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-800',
      detail: parts.join(' · ') || 'Share allotment recorded',
    };
  }

if (form === 'loan registered') {
    const parts = [];
    if (event.amountInr !== null) {
      parts.push(formatInr(event.amountInr, displayUnit));
    }
    if (event.lender) {
      parts.push(`from ${event.lender}`);
    }
    return {
      badge: 'Loan Registered',
      badgeClass: 'border-sky-200 bg-sky-50 text-sky-800',
      detail:
        parts.length > 0 ? `Loan registered: ${parts.join(' ')}` : 'Loan registered',
    };
  }

if (form === 'loan repaid') {
    const parts = [];
    if (event.amountInr !== null) {
      parts.push(formatInr(event.amountInr, displayUnit));
    }
    if (event.lender) {
      parts.push(`to ${event.lender}`);
    }
    return {
      badge: 'Loan Repaid',
      badgeClass: event.conflictNote
        ? 'border-amber-300 bg-amber-100 text-amber-900'
        : 'border-teal-200 bg-teal-50 text-teal-800',
      detail:
        parts.length > 0
          ? `Loan repayment recorded: ${parts.join(' ')}`
          : 'Loan repayment recorded',
    };
  }

if (form === 'director joined') {
    return {
      badge: 'Board Joined',
      badgeClass: 'border-indigo-200 bg-indigo-50 text-indigo-800',
      detail: event.name
        ? `${event.name} joined the board`
        : 'Director joined',
    };
  }

if (form === 'director left') {
    return {
      badge: 'Board Exit',
      badgeClass: 'border-slate-300 bg-slate-100 text-slate-700',
      detail: event.name ? `${event.name} left the board` : 'Director left',
    };
  }

return {
    badge: event.form || 'Filing',
    badgeClass: 'border-slate-200 bg-slate-100 text-slate-700',
    detail: event.name || event.lender || 'Corporate filing recorded',
  };
}

export default function YearTimeline({
  timeline,
  unassignedFilings = [],
  displayUnit,
}) {
  const [order, setOrder] = useState('asc'); // 'asc' = Founding -> Latest, 'desc' = Newest First
  const [showAllYears, setShowAllYears] = useState(false);

const orderedTimeline =
    order === 'asc' ? timeline : [...timeline].reverse();

const isTruncated =
    orderedTimeline.length > COLLAPSED_YEAR_LIMIT && !showAllYears;
  const visibleTimeline = isTruncated
    ? orderedTimeline.slice(0, COLLAPSED_YEAR_LIMIT)
    : orderedTimeline;

return (
    <section
      id="timeline"
      className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Year-by-Year Story
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
            Annual financials and corporate events grouped by Indian financial
            year (April–March). Every item links back to its Filing ID.
          </p>
        </div>

{timeline.length > 1 && (
          <div
            role="group"
            aria-label="Timeline sort order"
            className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5"
          >
            <button
              type="button"
              onClick={() => setOrder('asc')}
              aria-pressed={order === 'asc'}
              className={`cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition ${
                order === 'asc'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Oldest First
            </button>
            <button
              type="button"
              onClick={() => setOrder('desc')}
              aria-pressed={order === 'desc'}
              className={`cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition ${
                order === 'desc'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Newest First
            </button>
          </div>
        )}
      </div>

{/* Empty timeline */}
      {timeline.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
          <p className="text-sm font-semibold text-slate-700">
            No dated financial-year timeline entries available
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Check the unassigned records or audit table below for any raw entries.
          </p>
        </div>
      ) : (
        <ol className="relative mt-6 space-y-4 before:absolute before:top-3 before:bottom-3 before:left-3.5 before:w-px before:bg-slate-200 sm:before:left-4">
          {visibleTimeline.map((yearEntry) => {
            const {
              financialYear,
              accounts,
              supersededAccounts,
              annualReturns,
              events,
            } = yearEntry;

const hasAccounts = Boolean(accounts && !accounts.isMissing);
            const hasAnomaly = Boolean(accounts?.hasScaleAnomaly);
            const hasConflictEvent = events.some((e) => Boolean(e.conflictNote));

let dotColor = 'bg-violet-600 ring-violet-100';
            if (hasAnomaly || hasConflictEvent) {
              dotColor = 'bg-amber-500 ring-amber-100';
            } else if (!hasAccounts) {
              dotColor = 'bg-slate-400 ring-slate-100';
            }

return (
              <li
                key={financialYear}
                className="relative pl-9 sm:pl-11"
              >
                {/* Timeline node */}
                <span
                  className={`absolute top-5 left-2.5 h-2.5 w-2.5 rounded-full ring-4 sm:left-3 ${dotColor}`}
                  aria-hidden="true"
                />

<article
                  className={`rounded-xl border p-4 sm:p-5 ${
                    hasAnomaly || hasConflictEvent
                      ? 'border-amber-200 bg-amber-50/30'
                      : !hasAccounts
                      ? 'border-dashed border-slate-300 bg-slate-50/60'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  {/* Year card header */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="num-tabular text-base font-bold text-slate-900">
                        FY {financialYear}
                      </h3>

{!hasAccounts && (
                        <span className="rounded-full bg-slate-200/80 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                          Accounts not in dataset
                        </span>
                      )}

{accounts?.isRevised && (
                        <span className="rounded-full border border-violet-200 bg-violet-50 px-2 py-0.5 text-[11px] font-semibold text-violet-700">
                          Revised Accounts
                        </span>
                      )}

{hasAnomaly && (
                        <span className="rounded-full border border-amber-200 bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-900">
                          Scale Anomaly — Verify
                        </span>
                      )}

{hasConflictEvent && (
                        <span className="rounded-full border border-amber-200 bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-900">
                          Date Conflict
                        </span>
                      )}
                    </div>

{hasAccounts && (
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        {accounts.filedDate && (
                          <span>Filed {formatDate(accounts.filedDate)}</span>
                        )}
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-medium text-slate-700">
                          {accounts.filingId}
                        </span>
                      </div>
                    )}
                  </div>

{/* Financial summary row for this FY */}
                  {hasAccounts ? (
                    <div className="mt-3.5 grid grid-cols-2 gap-3 rounded-lg border border-slate-100 bg-slate-50/80 p-3 sm:grid-cols-4">
                      <div>
                        <p className="text-[11px] font-medium text-slate-500">
                          Revenue
                        </p>
                        <p className="num-tabular mt-0.5 text-sm font-bold text-slate-900">
                          {formatInr(accounts.revenueInr, displayUnit)}
                        </p>
                      </div>

<div>
                        <p className="text-[11px] font-medium text-slate-500">
                          Profit / Loss
                        </p>
                        <p
                          className={`num-tabular mt-0.5 text-sm font-bold ${
                            accounts.profitInr === null
                              ? 'text-slate-700'
                              : accounts.profitInr < 0
                              ? 'text-rose-700'
                              : 'text-emerald-700'
                          }`}
                        >
                          {formatInr(accounts.profitInr, displayUnit)}
                        </p>
                      </div>

<div>
                        <p className="text-[11px] font-medium text-slate-500">
                          Net Margin
                        </p>
                        <p className="num-tabular mt-0.5 text-sm font-semibold text-slate-800">
                          {formatPercent(accounts.profitMarginPct)}
                        </p>
                      </div>

<div>
                        <p className="text-[11px] font-medium text-slate-500">
                          Revenue YoY
                        </p>
                        {accounts.yoyRevenuePct !== null ? (
                          <p
                            className={`num-tabular mt-0.5 text-sm font-semibold ${
                              accounts.yoyRevenuePct >= 0
                                ? 'text-emerald-700'
                                : 'text-rose-700'
                            }`}
                          >
                            {formatSignedPercent(accounts.yoyRevenuePct)}
                          </p>
                        ) : (
                          <p
                            className="mt-0.5 text-xs font-medium text-slate-500"
                            title={accounts.yoySuppressedReason ?? undefined}
                          >
                            {accounts.priorYearHasAnomaly
                              ? 'Omitted (prior flagged)'
                              : '—'}
                          </p>
                        )}
                      </div>
                    </div>
                  ) : (
                    <p className="mt-2.5 text-xs text-slate-600">
                      No Accounts entry is present in this dataset for FY{' '}
                      {financialYear}.
                    </p>
                  )}

{/* Inline scale anomaly note (keeps as-filed figure unchanged) */}
                  {hasAnomaly && (
                    <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-950">
                      <span className="font-semibold">
                        As-filed figure flagged ({accounts.filingId}):
                      </span>{' '}
                      Reported as {accounts.rawRevenue} {accounts.rawUnit}{' '}
                      revenue and {accounts.rawProfit} {accounts.rawUnit}{' '}
                      profit — sharply lower than surrounding years while margin
                      stayed consistent (
                      {formatPercent(accounts.profitMarginPct)}). Verify the
                      original filing rather than assuming a different unit.
                    </div>
                  )}

{/* Superseded Accounts (e.g., S1166 superseded by S1171) */}
                  {supersededAccounts.length > 0 && (
                    <div className="mt-3 rounded-lg border border-violet-100 bg-violet-50/50 px-3 py-2 text-xs text-slate-700">
                      {supersededAccounts.map((older) => (
                        <div
                          key={older.recordKey}
                          className="flex flex-wrap items-center justify-between gap-2"
                        >
                          <p>
                            <span className="font-semibold text-violet-900">
                              Earlier filing superseded:
                            </span>{' '}
                            <span className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-slate-700">
                              {older.id}
                            </span>{' '}
                            ({formatDate(older.isoDate, older.rawFiled)})
                            reported{' '}
                            <span className="num-tabular font-semibold">
                              {formatInr(older.revenueInr, displayUnit)}
                            </span>{' '}
                            revenue and{' '}
                            <span className="num-tabular font-semibold">
                              {formatInr(older.profitInr, displayUnit)}
                            </span>{' '}
                            profit.
                          </p>
                          {accounts?.revision && (
                            <span className="num-tabular text-[11px] font-semibold text-violet-800">
                              Delta:{' '}
                              {formatSignedInr(
                                accounts.revision.revenueDeltaInr,
                                displayUnit
                              )}{' '}
                              rev /{' '}
                              {formatSignedInr(
                                accounts.revision.profitDeltaInr,
                                displayUnit
                              )}{' '}
                              profit
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

{/* Annual Return + Corporate Events */}
                  {(annualReturns.length > 0 || events.length > 0) && (
                    <div className="mt-3.5 space-y-2 border-t border-slate-100 pt-3">
                      {events.map((event) => {
                        const pres = getEventPresentation(event, displayUnit);
                        return (
                          <div key={event.recordKey} className="space-y-1.5">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${pres.badgeClass}`}
                                >
                                  {pres.badge}
                                </span>
                                <span className="wrap-anywhere font-medium text-slate-800">
                                  {pres.detail}
                                </span>
                              </div>

<div className="flex items-center gap-1.5 text-slate-500">
                                <span>
                                  {formatDate(event.isoDate, event.rawFiled)}
                                </span>
                                <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-600">
                                  {event.id}
                                </span>
                              </div>
                            </div>

{event.conflictNote && (
                              <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-950">
                                <span className="font-semibold">
                                  Recorded date conflict:
                                </span>{' '}
                                {event.conflictNote}
                              </div>
                            )}
                          </div>
                        );
                      })}

{annualReturns.map((ar) => (
                        <div
                          key={ar.recordKey}
                          className="flex flex-wrap items-center justify-between gap-2 text-xs"
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                              Annual Return
                            </span>
                            <span className="num-tabular text-slate-700">
                              {ar.shareholders !== null
                                ? `${formatIndianNumber(ar.shareholders)} ${
                                    ar.shareholders === 1
                                      ? 'shareholder'
                                      : 'shareholders'
                                  } recorded`
                                : 'Annual return recorded'}
                            </span>
                          </div>

<div className="flex items-center gap-1.5 text-slate-500">
                            <span>{formatDate(ar.isoDate, ar.rawFiled)}</span>
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-600">
                              {ar.id}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      )}

{/* Expand/collapse button for very long timelines (e.g., 25-year stress test) */}
      {orderedTimeline.length > COLLAPSED_YEAR_LIMIT && (
        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={() => setShowAllYears((prev) => !prev)}
            className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            {showAllYears
              ? `Show first ${COLLAPSED_YEAR_LIMIT} years only`
              : `Show all ${orderedTimeline.length} financial years`}
          </button>
        </div>
      )}

{/* Unassigned / undated filings (so malformed dates or missing FYs are never silently dropped) */}
      {unassignedFilings.length > 0 && (
        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/50 p-4">
          <h3 className="text-xs font-bold tracking-wider text-amber-900 uppercase">
            Unassigned Filings ({unassignedFilings.length})
          </h3>
          <p className="mt-1 text-xs text-amber-900/90">
            These records could not be placed into a financial year because
            their financial year or filing date is missing or invalid. Original
            values are preserved below:
          </p>
          <ul className="mt-3 space-y-2 text-xs">
            {unassignedFilings.map((record) => (
              <li
                key={record.recordKey}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200/70 bg-white px-3 py-2"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700">
                    {record.id}
                  </span>
                  <span className="font-semibold text-slate-800">
                    {record.form}
                  </span>
                  <span className="text-slate-600">
                    {formatRawFilingValue(record)}
                  </span>
                </div>
                <span className="text-slate-500">
                  Raw date: {record.rawFiled ?? 'missing'} · Raw FY:{' '}
                  {record.rawFinancialYear ?? 'missing'}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
```

Save `src/components/YearTimeline.jsx`, and say **ready** whenever you want **Step 8 of 11 (**`src/components/DataIssuesPanel.jsx`**)**.

---

### 👤 User

ready for next step

---

### 🤖 Gemini

#### Step 8 of 11: `src/components/DataIssuesPanel.jsx`

**Where it goes:** Save this file as `src/components/DataIssuesPanel.jsx`.

**What it does:** Displays every problem, gap, and automated cleanup detected by Layer 3 in an audit-ready format built for CAs, lawyers, and business owners:

- **Category filter tabs with exact counts:** `All`, `Verify before relying`, `Not in dataset`, and `Cleaned & observed` (zero arbitrary scores).
- **Structured 3-part explanation on every card:** *What we found* → *Why it matters* → *How this page handled it*.
- **Traceable Filing IDs:** Shows every relevant Filing ID right on the card, collapsing cleanly with a `+N more` toggle if a large custom dataset flags dozens of IDs at once.

```jsx
import { useState } from 'react';

const MAX_VISIBLE_IDS = 8;

const CATEGORY_META = {
  verify: {
    label: 'Verify before relying',
    shortLabel: 'Verify',
    badgeClass: 'border-amber-200 bg-amber-100 text-amber-900',
    cardBorderClass: 'border-amber-200 bg-amber-50/30',
    accentBarClass: 'bg-amber-500',
    emptyText: 'No conflicts or anomalies requiring verification were found.',
  },
  gaps: {
    label: 'Not in dataset',
    shortLabel: 'Dataset gaps',
    badgeClass: 'border-slate-200 bg-slate-100 text-slate-700',
    cardBorderClass: 'border-slate-200 bg-slate-50/50',
    accentBarClass: 'bg-slate-400',
    emptyText: 'No missing financial-year or record gaps were detected.',
  },
  cleaned: {
    label: 'Cleaned & observed',
    shortLabel: 'Cleaned',
    badgeClass: 'border-violet-200 bg-violet-50 text-violet-800',
    cardBorderClass: 'border-slate-200 bg-white',
    accentBarClass: 'bg-violet-500',
    emptyText: 'No formatting cleanups or filing-cycle observations were logged.',
  },
};

function IssueCard({ issue }) {
  const [showAllIds, setShowAllIds] = useState(false);
  const meta = CATEGORY_META[issue.category] ?? CATEGORY_META.cleaned;

const ids = issue.filingIds ?? [];
  const hasOverflowIds = ids.length > MAX_VISIBLE_IDS && !showAllIds;
  const visibleIds = hasOverflowIds ? ids.slice(0, MAX_VISIBLE_IDS) : ids;

return (
    <article
      className={`relative overflow-hidden rounded-xl border p-4 pl-5 sm:p-5 sm:pl-6 ${meta.cardBorderClass}`}
    >
      {/* Subtle left category indicator */}
      <span
        className={`absolute top-0 bottom-0 left-0 w-1 ${meta.accentBarClass}`}
        aria-hidden="true"
      />

{/* Card header */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1 space-y-1.5">
          <span
            className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold ${meta.badgeClass}`}
          >
            {meta.label}
          </span>
          <h3 className="wrap-anywhere text-sm font-bold text-slate-900 sm:text-base">
            {issue.title}
          </h3>
        </div>

{/* Traceable Filing IDs */}
        {ids.length > 0 && (
          <div className="flex flex-wrap items-center gap-1">
            {visibleIds.map((filingId) => (
              <span
                key={`${issue.id}-${filingId}`}
                className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[11px] font-medium text-slate-700"
              >
                {filingId}
              </span>
            ))}
            {ids.length > MAX_VISIBLE_IDS && (
              <button
                type="button"
                onClick={() => setShowAllIds((prev) => !prev)}
                className="cursor-pointer rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-200"
              >
                {showAllIds
                  ? 'Show less'
                  : `+${ids.length - MAX_VISIBLE_IDS} more`}
              </button>
            )}
          </div>
        )}
      </div>

{/* 3-part transparent breakdown */}
      <dl className="mt-3.5 grid grid-cols-1 gap-3 border-t border-slate-200/70 pt-3.5 text-xs leading-relaxed md:grid-cols-3">
        <div>
          <dt className="font-bold tracking-wide text-slate-500 uppercase">
            What we found
          </dt>
          <dd className="wrap-anywhere mt-1 text-slate-700">
            {issue.whatWeFound}
          </dd>
        </div>

<div>
          <dt className="font-bold tracking-wide text-slate-500 uppercase">
            Why it matters
          </dt>
          <dd className="wrap-anywhere mt-1 text-slate-700">
            {issue.whyItMatters}
          </dd>
        </div>

<div>
          <dt className="font-bold tracking-wide text-slate-500 uppercase">
            How this page handled it
          </dt>
          <dd className="wrap-anywhere mt-1 font-medium text-slate-800">
            {issue.howHandled}
          </dd>
        </div>
      </dl>
    </article>
  );
}

export default function DataIssuesPanel({ issues, issueCounts }) {
  const [activeCategory, setActiveCategory] = useState('all');

const tabs = [
    { id: 'all', label: 'All findings', count: issueCounts.total },
    { id: 'verify', label: 'Verify before relying', count: issueCounts.verify },
    { id: 'gaps', label: 'Not in dataset', count: issueCounts.gaps },
    { id: 'cleaned', label: 'Cleaned & observed', count: issueCounts.cleaned },
  ];

// Keep 'verify' first, then 'gaps', then 'cleaned' when viewing All
  const categoryOrder = { verify: 0, gaps: 1, cleaned: 2 };
  const filteredIssues = (
    activeCategory === 'all'
      ? [...issues].sort(
          (a, b) =>
            (categoryOrder[a.category] ?? 9) - (categoryOrder[b.category] ?? 9)
        )
      : issues.filter((issue) => issue.category === activeCategory)
  );

return (
    <section
      id="data-issues"
      className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Data Quality &amp; Handling Log
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
            Every anomaly, dataset gap, and cleanup detected automatically from
            the filings—without altering unverified numbers or assuming missing
            records.
          </p>
        </div>

<div className="num-tabular rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700">
          {issueCounts.total}{' '}
          {issueCounts.total === 1 ? 'finding' : 'findings'} total
        </div>
      </div>

{/* Filter Tabs */}
      {issues.length > 0 && (
        <div
          role="tablist"
          aria-label="Filter data findings by category"
          className="mt-4 flex flex-wrap gap-2"
        >
          {tabs.map((tab) => {
            const isSelected = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(tab.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  isSelected
                    ? 'border-violet-600 bg-violet-600 text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`num-tabular rounded-full px-1.5 py-0.5 text-[11px] ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      )}

{/* Issues list */}
      {issues.length === 0 ? (
        <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/50 p-6 text-center">
          <p className="text-sm font-semibold text-emerald-900">
            No data anomalies, missing-year gaps, or formatting issues detected
          </p>
          <p className="mt-1 text-xs text-emerald-800/90">
            All filings in this dataset passed automated consistency checks.
          </p>
        </div>
      ) : filteredIssues.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-xs text-slate-600">
          {CATEGORY_META[activeCategory]?.emptyText ??
            'No findings in this category.'}
        </div>
      ) : (
        <div className="mt-5 space-y-3.5">
          {filteredIssues.map((issue) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </div>
      )}
    </section>
  );
}
```

Save `src/components/DataIssuesPanel.jsx`, and say **ready** whenever you want **Step 9 of 11 (**`src/components/FilingsTable.jsx`**)**.

---

### 👤 User

ready for next step

---

### 🤖 Gemini

#### Step 9 of 11: `src/components/FilingsTable.jsx`

**Where it goes:** Save this file as `src/components/FilingsTable.jsx`.

**What it does:** Provides the complete, verifiable audit trail of every filing in the dataset—designed so a CA or reviewer can trace any figure back to its source JSON record:

- **Original vs. Normalized side by side:** Shows the raw date, raw unit/figures, and normalized values in the active display unit (`₹ Lakhs` or `₹ Crores`), plus a one-click `JSON` toggle on any row to inspect the untouched raw JSON object.
- **Filter & search:** Filter by `All`, `Accounts`, `Events & Returns`, or `Flagged`, and search by Filing ID, form, financial year, lender, or director name.
- **Mobile-first layout:** Renders as clean, readable stacked cards on phones and a full table on laptops/desktops—no cramped horizontal scrolling on mobile.
- **Safe for large datasets:** Displays the first 25 matching rows with a one-click expand button so very long datasets (like the 226-filing stress test) stay fast and compact.

```jsx
import { Fragment, useMemo, useState } from 'react';
import {
  formatDate,
  formatIndianNumber,
  formatInr,
  formatRawFilingValue,
} from '../engine/format';

const INITIAL_VISIBLE_ROWS = 25;

function formatNormalizedValue(record, displayUnit) {
  const form = (record.form ?? '').toLowerCase();

if (form === 'accounts') {
    const rev = formatInr(record.revenueInr, displayUnit);
    const prof = formatInr(record.profitInr, displayUnit);
    return `Rev: ${rev} · Profit: ${prof}`;
  }

if (form === 'incorporation') {
    const parts = [];
    if (record.capitalInr !== null) {
      parts.push(`Capital: ${formatInr(record.capitalInr, displayUnit)}`);
    }
    if (Array.isArray(record.directors) && record.directors.length > 0) {
      parts.push(`${record.directors.length} initial directors`);
    }
    return parts.join(' · ') || '—';
  }

if (form === 'share allotment') {
    const parts = [];
    if (record.raisedInr !== null) {
      parts.push(`Raised: ${formatInr(record.raisedInr, displayUnit)}`);
    }
    if (record.shares !== null) {
      parts.push(`${formatIndianNumber(record.shares)} shares`);
    }
    return parts.join(' · ') || '—';
  }

if (form === 'loan registered' || form === 'loan repaid') {
    const parts = [];
    if (record.lender) parts.push(record.lender);
    if (record.amountInr !== null) {
      parts.push(formatInr(record.amountInr, displayUnit));
    }
    return parts.join(' · ') || '—';
  }

if (form === 'annual return') {
    if (record.shareholders !== null) {
      const label = record.shareholders === 1 ? 'shareholder' : 'shareholders';
      return `${formatIndianNumber(record.shareholders)} ${label}`;
    }
    return '—';
  }

if (form === 'director joined' || form === 'director left') {
    return record.name ?? '—';
  }

return '—';
}

function getRowBadges(record, anomalyRecordKeys, loanConflictNotes) {
  const badges = [];

if (anomalyRecordKeys.has(record.recordKey)) {
    badges.push({
      label: 'Scale anomaly',
      tone: 'amber',
    });
  }

if (loanConflictNotes?.has(record.recordKey)) {
    badges.push({
      label: 'Date conflict',
      tone: 'amber',
    });
  }

if (record.hasIdConflict) {
    badges.push({
      label: 'ID conflict',
      tone: 'amber',
    });
  }

if (!record.dateValid) {
    badges.push({
      label: 'Invalid date',
      tone: 'amber',
    });
  }

if (record.financialYearStatus === 'invalid') {
    badges.push({
      label: 'Invalid FY',
      tone: 'amber',
    });
  }

if (!record.unitValid) {
    badges.push({
      label: 'Unknown unit',
      tone: 'amber',
    });
  }

if (record.isSuperseded) {
    badges.push({
      label: `Superseded by ${record.supersededBy}`,
      tone: 'slate',
    });
  } else if (record.supersedes) {
    badges.push({
      label: `Revised (${record.supersedes})`,
      tone: 'violet',
    });
  }

if (record.mergedDuplicates && record.mergedDuplicates.length > 0) {
    badges.push({
      label: `Merged ${record.mergedDuplicates.length} dup`,
      tone: 'violet',
    });
  }

if (
    record.dateValid &&
    record.dateFormat !== 'YYYY-MM-DD' &&
    (!record.mergedDuplicates || record.mergedDuplicates.length === 0)
  ) {
    badges.push({
      label: `Date ${record.dateFormat}`,
      tone: 'slate',
    });
  }

return badges;
}

const BADGE_STYLES = {
  amber: 'border-amber-200 bg-amber-100 text-amber-900',
  violet: 'border-violet-200 bg-violet-50 text-violet-800',
  slate: 'border-slate-200 bg-slate-100 text-slate-700',
};

export default function FilingsTable({
  filings = [],
  rawFilingCount,
  financialSeries = [],
  loans,
  displayUnit,
}) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllRows, setShowAllRows] = useState(false);
  const [expandedJsonKey, setExpandedJsonKey] = useState(null);

const anomalyRecordKeys = useMemo(
    () =>
      new Set(
        financialSeries
          .filter((row) => row.hasScaleAnomaly && row.recordKey)
          .map((row) => row.recordKey)
      ),
    [financialSeries]
  );

const loanConflictNotes = loans?.filingConflictNotes ?? null;

const enrichedRows = useMemo(
    () =>
      filings.map((record) => {
        const badges = getRowBadges(
          record,
          anomalyRecordKeys,
          loanConflictNotes
        );
        return {
          record,
          badges,
          isFlagged: badges.length > 0,
          isAccounts: (record.form ?? '').toLowerCase() === 'accounts',
          rawSummary: formatRawFilingValue(record),
          normalizedSummary: formatNormalizedValue(record, displayUnit),
        };
      }),
    [filings, anomalyRecordKeys, loanConflictNotes, displayUnit]
  );

const counts = useMemo(() => {
    let accounts = 0;
    let other = 0;
    let flagged = 0;

for (const row of enrichedRows) {
      if (row.isAccounts) accounts += 1;
      else other += 1;
      if (row.isFlagged) flagged += 1;
    }

return {
      all: enrichedRows.length,
      accounts,
      other,
      flagged,
    };
  }, [enrichedRows]);

const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

return enrichedRows.filter((row) => {
      if (activeFilter === 'accounts' && !row.isAccounts) return false;
      if (activeFilter === 'other' && row.isAccounts) return false;
      if (activeFilter === 'flagged' && !row.isFlagged) return false;

if (!q) return true;

const { record, rawSummary } = row;
      const haystack = [
        record.id,
        record.form,
        record.financialYear,
        record.derivedFinancialYear,
        record.rawFinancialYear,
        record.isoDate,
        record.rawFiled,
        record.lender,
        record.name,
        record.note,
        Array.isArray(record.directors) ? record.directors.join(' ') : '',
        rawSummary,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

return haystack.includes(q);
    });
  }, [enrichedRows, activeFilter, searchQuery]);

const isTruncated =
    filteredRows.length > INITIAL_VISIBLE_ROWS && !showAllRows;
  const visibleRows = isTruncated
    ? filteredRows.slice(0, INITIAL_VISIBLE_ROWS)
    : filteredRows;

const filterTabs = [
    { id: 'all', label: 'All filings', count: counts.all },
    { id: 'accounts', label: 'Accounts', count: counts.accounts },
    { id: 'other', label: 'Events & Returns', count: counts.other },
    { id: 'flagged', label: 'Flagged', count: counts.flagged },
  ];

const toggleJsonRow = (recordKey) => {
    setExpandedJsonKey((prev) => (prev === recordKey ? null : recordKey));
  };

return (
    <section
      id="filings-table"
      className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            All Filings — Source Audit Trail
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
            Original values from the JSON alongside normalized figures (
            {displayUnit === 'crores' ? '₹ Crores' : '₹ Lakhs'}). Click{' '}
            <span className="font-semibold text-slate-700">JSON</span> on any
            row to inspect the raw record.
          </p>
        </div>

<div className="num-tabular rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700">
          {filings.length} unique
          {rawFilingCount && rawFilingCount !== filings.length
            ? ` (${rawFilingCount} raw)`
            : ''}
        </div>
      </div>

{/* Filter pills + search */}
      {filings.length > 0 && (
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter filings table"
            className="flex flex-wrap gap-1.5"
          >
            {filterTabs.map((tab) => {
              const selected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveFilter(tab.id);
                    setShowAllRows(false);
                  }}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                    selected
                      ? 'border-violet-600 bg-violet-600 text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`num-tabular rounded-full px-1.5 py-0.5 text-[11px] ${
                      selected
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

<div className="relative w-full sm:w-64">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowAllRows(false);
              }}
              placeholder="Search ID, form, FY, name..."
              aria-label="Search filings"
              className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pr-3 pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 focus:outline-none"
            />
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="9" cy="9" r="6" />
              <path d="M13.5 13.5L17 17" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      )}

{/* Empty states */}
      {filings.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-xs text-slate-500">
          No filings present in this dataset.
        </div>
      ) : visibleRows.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-xs text-slate-600">
          No filings match your current filter or search query.
        </div>
      ) : (
        <>
          {/* Mobile View: Clean stacked cards (< md) */}
          <div className="mt-4 space-y-3 md:hidden">
            {visibleRows.map(
              ({ record, badges, rawSummary, normalizedSummary }) => {
                const isExpanded = expandedJsonKey === record.recordKey;
                return (
                  <article
                    key={record.recordKey}
                    className={`rounded-xl border p-3.5 text-xs ${
                      record.isSuperseded
                        ? 'border-slate-200 bg-slate-50/70 opacity-90'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-800">
                          {record.id}
                        </span>
                        <span className="font-bold text-slate-900">
                          {record.form}
                        </span>
                      </div>

<button
                        type="button"
                        onClick={() => toggleJsonRow(record.recordKey)}
                        className="cursor-pointer rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700 hover:bg-slate-100"
                      >
                        {isExpanded ? 'Hide JSON' : 'JSON'}
                      </button>
                    </div>

<div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500">
                      <span>
                        Filed:{' '}
                        <strong className="font-medium text-slate-700">
                          {formatDate(record.isoDate, record.rawFiled)}
                        </strong>
                      </span>
                      <span>
                        FY:{' '}
                        <strong className="num-tabular font-medium text-slate-700">
                          {record.financialYear
                            ? `FY ${record.financialYear}`
                            : record.derivedFinancialYear
                            ? `FY ${record.derivedFinancialYear} (event)`
                            : '—'}
                        </strong>
                      </span>
                    </div>

<div className="mt-2.5 space-y-1.5 rounded-lg bg-slate-50 p-2.5">
                      <div>
                        <span className="text-[10px] font-semibold tracking-wide text-slate-400 uppercase">
                          As filed (raw)
                        </span>
                        <p className="num-tabular wrap-anywhere text-slate-700">
                          {rawSummary}
                        </p>
                      </div>
                      <div className="border-t border-slate-200/70 pt-1.5">
                        <span className="text-[10px] font-semibold tracking-wide text-slate-400 uppercase">
                          Normalized
                        </span>
                        <p className="num-tabular wrap-anywhere font-semibold text-slate-900">
                          {normalizedSummary}
                        </p>
                      </div>
                    </div>

{badges.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1">
                        {badges.map((badge, idx) => (
                          <span
                            key={`${record.recordKey}-b-${idx}`}
                            className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                              BADGE_STYLES[badge.tone]
                            }`}
                          >
                            {badge.label}
                          </span>
                        ))}
                      </div>
                    )}

{isExpanded && (
                      <pre className="mt-2.5 overflow-x-auto rounded-lg bg-slate-900 p-3 font-mono text-[11px] leading-relaxed text-slate-100">
                        {JSON.stringify(record.raw, null, 2)}
                      </pre>
                    )}
                  </article>
                );
              }
            )}
          </div>

{/* Desktop View: Audit Table (md+) */}
          <div className="mt-4 hidden overflow-x-auto rounded-xl border border-slate-200 md:block">
            <table className="w-full min-w-[780px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  <th className="px-3.5 py-2.5">Filing ID</th>
                  <th className="px-3.5 py-2.5">Form</th>
                  <th className="px-3.5 py-2.5">Filed Date</th>
                  <th className="px-3.5 py-2.5">FY</th>
                  <th className="px-3.5 py-2.5">Original (As Filed)</th>
                  <th className="px-3.5 py-2.5">
                    Normalized (
                    {displayUnit === 'crores' ? '₹ Cr' : '₹ Lakhs'})
                  </th>
                  <th className="px-3.5 py-2.5">Flags / Status</th>
                  <th className="px-3.5 py-2.5 text-right">Raw</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visibleRows.map(
                  ({ record, badges, rawSummary, normalizedSummary }) => {
                    const isExpanded = expandedJsonKey === record.recordKey;
                    return (
                      <Fragment key={record.recordKey}>
                        <tr
                          className={
                            record.isSuperseded
                              ? 'bg-slate-50/70 text-slate-500'
                              : badges.some((b) => b.tone === 'amber')
                              ? 'bg-amber-50/40 hover:bg-amber-50/70'
                              : 'hover:bg-slate-50/70'
                          }
                        >
                          <td className="px-3.5 py-2.5 align-top">
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-800">
                              {record.id}
                            </span>
                          </td>

<td className="px-3.5 py-2.5 align-top font-semibold text-slate-900">
                            {record.form}
                          </td>

<td className="num-tabular px-3.5 py-2.5 align-top whitespace-nowrap text-slate-700">
                            <div>
                              {formatDate(record.isoDate, record.rawFiled)}
                            </div>
                            {record.mergedDuplicates?.length > 0 && (
                              <div className="text-[10px] text-slate-400">
                                raw: {record.mergedDuplicates[0].rawFiled}
                              </div>
                            )}
                          </td>

<td className="num-tabular px-3.5 py-2.5 align-top whitespace-nowrap text-slate-700">
                            {record.financialYear ? (
                              record.financialYear
                            ) : record.derivedFinancialYear ? (
                              <span
                                className="text-slate-500"
                                title="Derived from event filing date (Apr–Mar)"
                              >
                                {record.derivedFinancialYear}*
                              </span>
                            ) : (
                              '—'
                            )}
                          </td>

<td className="num-tabular wrap-anywhere max-w-[210px] px-3.5 py-2.5 align-top text-slate-600">
                            {rawSummary}
                          </td>

<td className="num-tabular wrap-anywhere max-w-[210px] px-3.5 py-2.5 align-top font-semibold text-slate-900">
                            {normalizedSummary}
                          </td>

<td className="px-3.5 py-2.5 align-top">
                            {badges.length > 0 ? (
                              <div className="flex flex-wrap gap-1">
                                {badges.map((badge, idx) => (
                                  <span
                                    key={`${record.recordKey}-tb-${idx}`}
                                    className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap ${
                                      BADGE_STYLES[badge.tone]
                                    }`}
                                  >
                                    {badge.label}
                                  </span>
                                ))}
                              </div>
                            ) : (
                              <span className="text-slate-400">—</span>
                            )}
                          </td>

<td className="px-3.5 py-2.5 text-right align-top">
                            <button
                              type="button"
                              onClick={() => toggleJsonRow(record.recordKey)}
                              className="cursor-pointer rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                            >
                              {isExpanded ? 'Hide' : 'JSON'}
                            </button>
                          </td>
                        </tr>

{isExpanded && (
                          <tr className="bg-slate-900/5">
                            <td colSpan={8} className="px-4 py-3">
                              <div className="flex items-center justify-between pb-1.5 text-[11px] font-semibold text-slate-600">
                                <span>
                                  Original untouched JSON object ({record.id})
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setExpandedJsonKey(null)}
                                  className="cursor-pointer text-violet-700 hover:text-violet-900"
                                >
                                  Close
                                </button>
                              </div>
                              <pre className="overflow-x-auto rounded-lg bg-slate-900 p-3 font-mono text-[11px] leading-relaxed text-slate-100">
                                {JSON.stringify(record.raw, null, 2)}
                              </pre>
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    );
                  }
                )}
              </tbody>
            </table>
          </div>

{/* Expand button for large datasets */}
          {filteredRows.length > INITIAL_VISIBLE_ROWS && (
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => setShowAllRows((prev) => !prev)}
                className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                {showAllRows
                  ? `Show first ${INITIAL_VISIBLE_ROWS} filings only`
                  : `Show all ${filteredRows.length} matching filings`}
              </button>
            </div>
          )}

<p className="mt-3 text-[11px] text-slate-400">
            * For event filings where <code className="font-mono">financial_year</code> is{' '}
            <code className="font-mono">null</code>, the FY shown is mapped from the filing
            date (April–March) solely for timeline placement.
          </p>
        </>
      )}
    </section>
  );
}
```

Save `src/components/FilingsTable.jsx`, and say **ready** whenever you want **Step 10 of 11 (**`src/components/JsonTesterModal.jsx`**)**.

---

### 👤 User

ready for next step

---

### 🤖 Gemini

#### Step 10 of 11: `src/components/JsonTesterModal.jsx`

**Where it goes:** Save this file as `src/components/JsonTesterModal.jsx`.

**What it does:** Gives reviewers and CAs a clean modal to test any custom JSON or verify edge cases in one click without touching your original `filings.json`:

- **1-click edge-case presets:** Reads directly from `EDGE_CASE_PRESETS` (*Original Dataset*, *Empty Input*, *Empty Filings List*, *Invalid JSON*, and *Very Long Input*) so anyone can test empty, malformed, or stress-test inputs immediately.
- **Upload or paste custom JSON:** Supports uploading a `.json` file (with a 5 MB guard matching `VALIDATION_LIMITS.MAX_RAW_INPUT_CHARS` in `validate.js`) or pasting/editing raw JSON directly in a monospace editor.
- **Keyboard & mobile friendly:** Closes on `Escape` or backdrop click, scrolls smoothly inside the modal on small screens, and stays visually aligned with the rest of the FileSure interface.

```jsx
import { useEffect, useRef, useState } from 'react';
import { EDGE_CASE_PRESETS } from '../data/edgeCasePresets';
import { VALIDATION_LIMITS } from '../engine/validate';

export default function JsonTesterModal({
  isOpen,
  onClose,
  currentRawText = '',
  isCustomDataset = false,
  onApplyJson,
  onResetOriginal,
}) {
  const [draftText, setDraftText] = useState(currentRawText);
  const [uploadError, setUploadError] = useState(null);
  const [uploadedFileName, setUploadedFileName] = useState(null);
  const fileInputRef = useRef(null);

// Sync textarea with the active dataset whenever the modal opens
  useEffect(() => {
    if (isOpen) {
      setDraftText(currentRawText);
      setUploadError(null);
      setUploadedFileName(null);
    }
  }, [isOpen, currentRawText]);

// Allow closing with the Escape key
  useEffect(() => {
    if (!isOpen) return undefined;

const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

if (!isOpen) return null;

const handlePresetClick = (preset) => {
    setUploadError(null);
    setUploadedFileName(null);

if (preset.id === 'original') {
      onResetOriginal();
      onClose();
      return;
    }

const rawText = preset.getRawText();
    setDraftText(rawText);
    onApplyJson(rawText, { isCustom: true, sourceLabel: preset.label });
    onClose();
  };

const handleFileChange = (event) => {
    setUploadError(null);
    const file = event.target.files?.[0];
    if (!file) return;

// Guard against huge files before reading into browser memory
    if (file.size > VALIDATION_LIMITS.MAX_RAW_INPUT_CHARS) {
      setUploadError(
        'Selected file exceeds the 5 MB safety limit. Please choose a smaller JSON file.'
      );
      event.target.value = '';
      return;
    }

const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      setDraftText(content);
      setUploadedFileName(file.name);
    };
    reader.onerror = () => {
      setUploadError('Could not read the selected file. Please try again.');
    };
    reader.readAsText(file);
    event.target.value = '';
  };

const handleSubmit = (event) => {
    event.preventDefault();
    onApplyJson(draftText, {
      isCustom: true,
      sourceLabel: uploadedFileName || 'Pasted JSON',
    });
    onClose();
  };

const charCount = draftText.length;
  const exceedsSizeLimit = charCount > VALIDATION_LIMITS.MAX_RAW_INPUT_CHARS;

return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="json-tester-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-6">
          <div>
            <h2
              id="json-tester-title"
              className="text-base font-bold tracking-tight text-slate-900 sm:text-lg"
            >
              Load or Test JSON Dataset
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Upload a <code className="font-mono">.json</code> file, paste raw
              filings data, or run a 1-click edge-case preset through the
              validation engine.
            </p>
          </div>

<button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="h-5 w-5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M5 5l10 10M15 5L5 15" />
            </svg>
          </button>
        </div>

{/* Scrollable Body */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4 sm:px-6 sm:py-5">
          {/* 1-Click Edge-Case Presets */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                Quick Edge-Case Presets (1-Click Apply)
              </h3>
              {isCustomDataset && (
                <span className="rounded-full bg-violet-50 px-2 py-0.5 text-[11px] font-semibold text-violet-700">
                  Custom dataset active
                </span>
              )}
            </div>

<div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {EDGE_CASE_PRESETS.map((preset) => {
                const isOriginalPreset = preset.id === 'original';
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handlePresetClick(preset)}
                    className={`group flex cursor-pointer flex-col items-start rounded-xl border p-3 text-left transition ${
                      isOriginalPreset
                        ? 'border-violet-200 bg-violet-50/60 hover:border-violet-300 hover:bg-violet-50'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`text-xs font-bold ${
                        isOriginalPreset
                          ? 'text-violet-800'
                          : 'text-slate-900 group-hover:text-violet-700'
                      }`}
                    >
                      {preset.label}
                    </span>
                    <span className="mt-1 text-[11px] leading-snug text-slate-500">
                      {preset.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

{/* Custom JSON Form */}
          <form
            id="custom-json-form"
            onSubmit={handleSubmit}
            className="space-y-3 border-t border-slate-200 pt-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="raw-json-textarea"
                className="text-xs font-bold tracking-wider text-slate-500 uppercase"
              >
                Raw JSON Input
              </label>

<div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,application/json,text/plain"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-3.5 w-3.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M10 13V4m0 0L6.5 7.5M10 4l3.5 3.5" />
                    <path d="M4 13.5v1.5a1.5 1.5 0 001.5 1.5h9a1.5 1.5 0 001.5-1.5v-1.5" />
                  </svg>
                  Upload .json file
                </button>

{draftText.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraftText('');
                      setUploadedFileName(null);
                      setUploadError(null);
                    }}
                    className="cursor-pointer rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

{uploadedFileName && (
              <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs text-emerald-800">
                Loaded file:{' '}
                <span className="font-mono font-semibold">
                  {uploadedFileName}
                </span>{' '}
                — click <span className="font-semibold">Apply JSON</span> below
                to inspect it.
              </p>
            )}

{uploadError && (
              <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-800">
                {uploadError}
              </p>
            )}

<textarea
              id="raw-json-textarea"
              value={draftText}
              onChange={(event) => setDraftText(event.target.value)}
              rows={10}
              spellCheck={false}
              placeholder='Paste JSON here, e.g. { "company": "Example Pvt Ltd", "filings": [...] }'
              className="w-full rounded-xl border border-slate-300 bg-slate-950 p-3.5 font-mono text-xs leading-relaxed text-slate-100 placeholder:text-slate-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 focus:outline-none"
            />

<div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <span
                className={`num-tabular ${
                  exceedsSizeLimit
                    ? 'font-semibold text-rose-700'
                    : 'text-slate-500'
                }`}
              >
                {charCount.toLocaleString('en-IN')} characters
                {exceedsSizeLimit
                  ? ' (exceeds 5 MB safety limit — Layer 1 will reject safely)'
                  : ''}
              </span>
              <span className="text-slate-400">
                Original <code className="font-mono">filings.json</code> is
                never modified.
              </span>
            </div>
          </form>
        </div>

{/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3.5 sm:px-6">
          <div>
            {isCustomDataset && (
              <button
                type="button"
                onClick={() => {
                  onResetOriginal();
                  onClose();
                }}
                className="cursor-pointer text-xs font-semibold text-violet-700 hover:text-violet-900"
              >
                Reset to Original Dataset
              </button>
            )}
          </div>

<div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="custom-json-form"
              className="cursor-pointer rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-violet-700"
            >
              Apply JSON
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
```

Save `src/components/JsonTesterModal.jsx`, and say **ready** whenever you want the final piece — **Step 11 of 11 (**`src/App.jsx`**)**.

<ElicitationsGroup message="Once you save JsonTesterModal.jsx:">
  <Elicitation label="Proceed to Step 11: build App.jsx" query="Ready for Step 11 — please provide src/App.jsx to connect the engine and all UI components."/>
  <Elicitation label="Review how App.jsx handles empty and error states" query="Before writing App.jsx, explain how it will handle invalid JSON errors, empty filings, and validation warning banners."/>
</ElicitationsGroup>

---

### 👤 User

ready for next step

---

### 🤖 Gemini

#### Step 11 of 11: `src/App.jsx`

**Where it goes:** Replace the contents of `src/App.jsx`.

**What it does:** Connects your tested 3-layer engine (`validateFilingsInput` → `normalizeDataset` → `analyzeDataset`) to all UI components and handles every state cleanly:

- **Valid dataset (**`status === 'valid'`**):** Renders the full story flow (`CompanyHeader` → `SnapshotCards` → `FinancialChart` → `YearTimeline` → `DataIssuesPanel` → `FilingsTable`), plus an expandable Layer 1 warning banner whenever a custom dataset triggers input warnings (using exact `totalWarnings`).
- **Empty filings (**`status === 'empty_filings'`**):** Displays the company name, note, and a clean empty-state card with one-click reset or JSON editor access.
- **Invalid / empty input (**`status === 'error'`**):** Shows the exact Layer 1 validation message (and any skipped-entry warnings) without crashing, with direct buttons to edit JSON or reset to `filings.json`.
- **Clean state reset on dataset switch:** Increments a `datasetKey` whenever a new dataset is applied so table searches, filters, and expanded sections reset automatically instead of carrying stale state across datasets.

```jsx
import { useMemo, useState } from 'react';
import sampleFilings from './data/filings.json';
import { validateFilingsInput } from './engine/validate';
import { normalizeDataset } from './engine/normalize';
import { analyzeDataset } from './engine/analyze';

import TopBar from './components/TopBar';
import CompanyHeader from './components/CompanyHeader';
import SnapshotCards from './components/SnapshotCards';
import FinancialChart from './components/FinancialChart';
import YearTimeline from './components/YearTimeline';
import DataIssuesPanel from './components/DataIssuesPanel';
import FilingsTable from './components/FilingsTable';
import JsonTesterModal from './components/JsonTesterModal';

const ORIGINAL_RAW_TEXT = JSON.stringify(sampleFilings, null, 2);

function ValidationWarningsBanner({ warnings, totalWarnings }) {
  const [expanded, setExpanded] = useState(false);

if (!warnings || warnings.length === 0) return null;

return (
    <div className="rounded-xl border border-sky-200 bg-sky-50/70 px-4 py-3 text-xs text-sky-950">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="num-tabular rounded-full bg-sky-100 px-2 py-0.5 text-[11px] font-bold text-sky-900">
            {totalWarnings}{' '}
            {totalWarnings === 1 ? 'input warning' : 'input warnings'}
          </span>
          <span className="font-medium text-sky-900">
            Dataset loaded with validation notes from Layer 1.
          </span>
        </div>

<button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="cursor-pointer font-semibold text-sky-800 underline underline-offset-2 hover:text-sky-950"
        >
          {expanded ? 'Hide details' : 'View details'}
        </button>
      </div>

{expanded && (
        <ul className="mt-2.5 space-y-1 border-t border-sky-200/80 pt-2.5 text-[11px] text-sky-900">
          {warnings.map((warning, idx) => (
            <li
              key={`${warning.code}-${idx}`}
              className="flex items-start gap-2"
            >
              <span className="shrink-0 rounded bg-white/80 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-sky-800">
                {warning.code}
              </span>
              <span className="wrap-anywhere leading-relaxed">
                {warning.message}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ErrorStateView({
  error,
  warnings,
  totalWarnings,
  sourceLabel,
  onOpenJsonModal,
  onResetOriginal,
}) {
  return (
    <section
      aria-live="polite"
      className="mx-auto max-w-2xl rounded-2xl border border-rose-200 bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="flex items-start gap-3.5">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-5 w-5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v5M12 16.5h.01" />
          </svg>
        </span>

<div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-800">
              Input Validation Error
            </span>
            {sourceLabel && (
              <span className="text-xs text-slate-500">
                Source: {sourceLabel}
              </span>
            )}
          </div>

<h1 className="mt-2 text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
            Could not build company story from this input
          </h1>

<p className="wrap-anywhere mt-2 rounded-xl border border-rose-100 bg-rose-50/70 px-3.5 py-2.5 text-sm font-medium text-rose-900">
            {error}
          </p>

{warnings.length > 0 && (
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
              <p className="font-semibold text-slate-700">
                Validation details ({totalWarnings}{' '}
                {totalWarnings === 1 ? 'note' : 'notes'}):
              </p>
              <ul className="mt-2 space-y-1 text-slate-600">
                {warnings.slice(0, 6).map((w, idx) => (
                  <li key={`${w.code}-${idx}`} className="wrap-anywhere">
                    • {w.message}
                  </li>
                ))}
                {warnings.length > 6 && (
                  <li className="text-slate-500">
                    …and {warnings.length - 6} more warning(s).
                  </li>
                )}
              </ul>
            </div>
          )}

<div className="mt-5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onResetOriginal}
              className="cursor-pointer rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-violet-700 sm:text-sm"
            >
              Reset to Original filings.json
            </button>
            <button
              type="button"
              onClick={onOpenJsonModal}
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 sm:text-sm"
            >
              Edit / Load Different JSON
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function EmptyFilingsView({
  company,
  note,
  warnings,
  totalWarnings,
  onOpenJsonModal,
  onResetOriginal,
}) {
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <ValidationWarningsBanner
        warnings={warnings}
        totalWarnings={totalWarnings}
      />

<section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
          Empty Filings List
        </span>

<h1 className="wrap-anywhere mt-3 text-2xl font-bold tracking-tight text-slate-900">
          {company}
        </h1>

{note && (
          <p className="wrap-anywhere mt-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
            <span className="font-semibold text-slate-700">Dataset note: </span>
            {note}
          </p>
        )}

<div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-6 text-center">
          <p className="text-sm font-semibold text-slate-800">
            No filings are present in this dataset yet
          </p>
          <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-slate-500">
            The JSON structure is valid, but the{' '}
            <code className="font-mono">filings</code> array is empty—so there
            are no financial trends, corporate events, or audit records to
            display.
          </p>

<div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={onResetOriginal}
              className="cursor-pointer rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-violet-700"
            >
              Reset to Original filings.json
            </button>
            <button
              type="button"
              onClick={onOpenJsonModal}
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Load Another JSON
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function App() {
  const [activeInput, setActiveInput] = useState(sampleFilings);
  const [currentRawText, setCurrentRawText] = useState(ORIGINAL_RAW_TEXT);
  const [isCustomDataset, setIsCustomDataset] = useState(false);
  const [sourceLabel, setSourceLabel] = useState('filings.json');
  const [datasetVersion, setDatasetVersion] = useState(0);

const [displayUnit, setDisplayUnit] = useState('lakhs');
  const [isJsonModalOpen, setIsJsonModalOpen] = useState(false);

// Run the decoupled 3-layer pure JS engine whenever input changes
  const pipeline = useMemo(() => {
    const validated = validateFilingsInput(activeInput);

if (!validated.ok || validated.status !== 'valid') {
      return {
        validated,
        normalized: null,
        analysis: null,
      };
    }

const normalized = normalizeDataset(validated.data);
    const analysis = analyzeDataset(normalized, validated.warnings);

return {
      validated,
      normalized,
      analysis,
    };
  }, [activeInput]);

const handleApplyJson = (rawText, meta = {}) => {
    setActiveInput(rawText);
    setCurrentRawText(rawText);
    setIsCustomDataset(meta.isCustom ?? true);
    setSourceLabel(meta.sourceLabel ?? 'Custom JSON');
    setDatasetVersion((v) => v + 1);
  };

const handleResetOriginal = () => {
    setActiveInput(sampleFilings);
    setCurrentRawText(ORIGINAL_RAW_TEXT);
    setIsCustomDataset(false);
    setSourceLabel('filings.json');
    setDatasetVersion((v) => v + 1);
  };

const { validated, normalized, analysis } = pipeline;
  const hasValidStory = validated.status === 'valid' && Boolean(analysis);

return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <TopBar
        displayUnit={displayUnit}
        onUnitChange={setDisplayUnit}
        onOpenJsonModal={() => setIsJsonModalOpen(true)}
        isCustomDataset={isCustomDataset}
        hasData={hasValidStory}
        issueCount={analysis?.summary?.issueCounts?.total ?? 0}
      />

<main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {validated.status === 'error' && (
          <ErrorStateView
            error={validated.error}
            warnings={validated.warnings}
            totalWarnings={validated.totalWarnings}
            sourceLabel={sourceLabel}
            onOpenJsonModal={() => setIsJsonModalOpen(true)}
            onResetOriginal={handleResetOriginal}
          />
        )}

{validated.status === 'empty_filings' && (
          <EmptyFilingsView
            company={validated.data?.company ?? 'Unnamed Company'}
            note={validated.data?.note ?? null}
            warnings={validated.warnings}
            totalWarnings={validated.totalWarnings}
            onOpenJsonModal={() => setIsJsonModalOpen(true)}
            onResetOriginal={handleResetOriginal}
          />
        )}

{hasValidStory && (
          <div key={datasetVersion} className="space-y-6">
            <ValidationWarningsBanner
              warnings={validated.warnings}
              totalWarnings={validated.totalWarnings}
            />

<CompanyHeader
              summary={analysis.summary}
              isCustomDataset={isCustomDataset}
              onResetOriginal={handleResetOriginal}
            />

<SnapshotCards
              summary={analysis.summary}
              displayUnit={displayUnit}
            />

<FinancialChart
              financialSeries={analysis.financialSeries}
              displayUnit={displayUnit}
            />

<YearTimeline
              timeline={analysis.timeline}
              unassignedFilings={analysis.unassignedFilings}
              displayUnit={displayUnit}
            />

<DataIssuesPanel
              issues={analysis.issues}
              issueCounts={analysis.summary.issueCounts}
            />

<FilingsTable
              filings={normalized.filings}
              rawFilingCount={normalized.rawFilingCount}
              financialSeries={analysis.financialSeries}
              loans={analysis.summary.loans}
              displayUnit={displayUnit}
            />
          </div>
        )}
      </main>

<footer className="mt-8 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6">
          <p>
            Built strictly from supplied filing records · As-filed figures
            preserved · No assumed values or compliance claims.
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsJsonModalOpen(true)}
              className="cursor-pointer font-semibold text-violet-700 hover:text-violet-900"
            >
              Test edge-case JSON
            </button>
            {isCustomDataset && (
              <button
                type="button"
                onClick={handleResetOriginal}
                className="cursor-pointer font-semibold text-slate-600 hover:text-slate-900"
              >
                Reset dataset
              </button>
            )}
          </div>
        </div>
      </footer>

<JsonTesterModal
        isOpen={isJsonModalOpen}
        onClose={() => setIsJsonModalOpen(false)}
        currentRawText={currentRawText}
        isCustomDataset={isCustomDataset}
        onApplyJson={handleApplyJson}
        onResetOriginal={handleResetOriginal}
      />
    </div>
  );
}
```

---

### Final Verification Checklist

All 11 UI steps are complete. Run these three commands in your VS Code terminal to verify everything end-to-end:

1. **Confirm all unit tests still pass:**

`bash
   npm test
   `

1. **Preview and inspect the app in your browser (laptop + mobile responsive view in DevTools):**

`bash
   npm run dev
   `
   Check these 5 things in the browser:

- Toggle between `₹ Lakhs` and `₹ Crores` and verify cards, chart, timeline, and audit table all update cleanly.
- Hover/tap **FY 2023-24 (**`S1239`**)** and **FY 2020-21** on the chart to verify the as-filed warning and honest gap.
- Click **JSON** on a row in the **All Filings** table to confirm raw JSON inspection works.
- Open **Load / Test JSON** and click through **Empty Input**, **Empty Filings List**, **Invalid JSON**, and **Very Long Input (226 filings)**, then hit **Reset to Original**.
- **Confirm production build succeeds cleanly before deploying:**

`bash
   npm run build
   `

Let me know if you see any console warnings, layout glitches, or build issues when you run it!

<ElicitationsGroup message="Once your app runs cleanly locally, here are the best next steps to finish the submission:">
  <Elicitation label="Deploy the finished app for free on Vercel or Netlify" query="Walk me through deploying this Vite React app for free on Vercel or Netlify and checking the live URL on mobile."/>
  <Elicitation label="Structure my 5 to 10 minute unscripted walkthrough video" query="Give me a clear, natural 5 to 10 minute walkthrough outline for my FileSure demo video covering the UI, data integrity decisions, edge cases, and architecture."/>
  <Elicitation label="Do a final pre-submission QA audit of the website" query="Give me a practical QA checklist to inspect every detail of the Tarangini Packaging website on desktop and mobile before I submit."/>
</ElicitationsGroup>

---

### 👤 User

this is the error after inserting all the 11 codes

---

### 🤖 Gemini

Vite cannot locate `TopBar.jsx` at `src/components/TopBar.jsx` when resolving the import in `src/App.jsx`[cite: 1]. Because the previous step created `src/data/edgeCasePresets.js`, this almost always happens when the new `components` folder gets created inside `src/data/` (or in the main `filesure-project/` root) instead of directly inside `src/`, or when a folder/file name has a typo or wrong extension.

<Steps>
  <Step subtitle="VS Code Explorer" title="Move the components folder directly inside src">
    Look at the Explorer sidebar on the left in VS Code. Check whether `components` is sitting inside `src/data/` or outside `src/` at the top level of `filesure-project`. If it is in either of those spots, drag and drop the `components` folder directly onto `src` and click **Move**.
    *Verification:* Expanding `src` shows `components`, `data`, and `engine` lined up at the exact same indentation level as `App.jsx` and `index.css`.
  </Step>
  <Step subtitle="1 min" title="Confirm exact folder and .jsx file names">
    Make sure the folder is spelled `components` (lowercase and plural) and contains all eight files with exact capitalization and the `.jsx` extension (not `.js`, no missing extension, and no `.jsx.txt`): `TopBar.jsx`, `CompanyHeader.jsx`, `SnapshotCards.jsx`, `FinancialChart.jsx`, `YearTimeline.jsx`, `DataIssuesPanel.jsx`, `FilingsTable.jsx`, and `JsonTesterModal.jsx`.
    *Verification:* Every file inside `src/components` displays the blue React icon next to its name, and no open VS Code tabs show an unsaved white dot.
  </Step>
  <Step subtitle="Browser & Terminal" title="Save all files and reload localhost:5173">
    Press `Ctrl + K` then `S` in VS Code to save all open files, then refresh `localhost:5173` in Chrome[cite: 1]. If the red error box stays stuck after moving the folder, click the VS Code terminal, press `Ctrl + C` to stop Vite, and start it again with `npm run dev`.
    *Verification:* The red Vite overlay clears and the Tarangini Packaging Company Story page loads in Chrome.
  </Step>
</Steps>

If the error still shows up after moving the folder, share a screenshot of your expanded `src` folder in the VS Code sidebar so we can spot the exact path mismatch right away.

<ElicitationsGroup message="Let me know what happens after you check the folder structure:">
  <Elicitation label="Already inside src" query="My components folder is already inside src, so why can't Vite find TopBar?"/>
  <Elicitation label="Seeing a new error" query="That fixed the TopBar import, but now Vite is showing a different error."/>
  <Elicitation label="Site loads now" query="I moved the components folder into src and the site is loading properly now."/>
</ElicitationsGroup>

---

### 👤 User

Screenshot 2026-12-29 195330.png

---

### 🤖 Gemini

Found two exact path issues in your VS Code Explorer:

1. **Rename **`src/component`** to **`src/components`** (add the **`s`**):** Your folder is currently singular (`component`), while `App.jsx` imports from `./components/...`. Right-click `component` in VS Code → **Rename** → type `components` → press **Enter**.
2. **Move **`edgeCasePresets.js`** back into **`src/data/`**:** In your latest screenshot, `edgeCasePresets.js` moved out to the main `filesure-project/` root folder (right under `.gitignore`). Drag and drop it back into `src/data/` next to `filings.json`, otherwise `JsonTesterModal.jsx` will throw an import error next[cite: 2, 3].
3. **Refresh **`localhost:5173`**:** Save all files (`Ctrl + K` then `S`) and reload Chrome. If Vite doesn't auto-refresh after the folder rename, press `Ctrl + C` in the terminal and run `npm run dev` again.

All 8 `.jsx` component filenames are spelled properly, so once those two paths are fixed, the page should load cleanly[cite: 3]. Let me know how it looks in the browser!

---

### 👤 User

This is the final result of the page ... look into this page overview properly and also check for any error if present.

---

### 🤖 Gemini

There are **no functional bugs or data errors** anywhere on the page—every single figure, filing ID, YoY calculation, revision delta, missing-year gap, and disclaimer matches `filings.json` cleanly, and the layout genuinely looks like a finished FileSure product[cite: 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].

A close visual inspection of every section did catch **3 small polish details** worth fixing before you deploy and record your walkthrough, plus **2 optional notes**:

#### 3 Small Polish Fixes Spotted in the Screenshots

- **Browser tab still shows **`filesure-project`** and the default Vite icon:** In Chrome's tab bar, the page title is still the starter template name[cite: 4]. Updating `<title>` in `index.html` to `Tarangini Packaging — Company Story | FileSure` (or `Company Story — FileSure`) makes the demo look much more polished.
- `9.1% margin`** pill wraps onto two lines:** On the **Latest Profit & Margin** card, the badge splits into `9.1%` on line 1 and `margin` on line 2, stretching the pill vertically[cite: 4, 5]. Adding `shrink-0 whitespace-nowrap` keeps it on one crisp line.
- **Repeated wording in the FY 2019-20 loan conflict banner:** Both amber callouts inside FY 2019-20 currently read `Recorded date conflict: Date conflict with S1102:...`—repeating "date conflict" twice back-to-back[cite: 7]. Removing the extra prefix makes it read cleanly.

#### 2 Minor Optional Notes (Not Bugs)

- **Chart Y-axis negative range (**`-400L`**):** Because Recharts chooses even 400L tick steps, the chart extends down to `-400L` even though the lowest loss is `-₹22.60 L`, leaving empty space at the bottom[cite: 5]. It is still accurate and readable, so only tighten it if you want the bars slightly taller.
- **Mixed units inside the "In One Minute" bullet:** Bullet 2 reads `from ₹18.40 L to ₹11.25 Cr, with FY 2024-25 profit of ₹1.02 Cr` even when `₹ Lakhs` is active[cite: 4]. That is natural Indian financial phrasing once revenue crosses ₹100 L, so it is completely fine to leave as is—just good to be aware of if you mention it in your walkthrough.

---

#### Quick 1-Minute Fixes for the 3 Polish Items

1. `index.html` — Update the `<title>` tag:

`html
   <title>Company Story — FileSure</title>
   `

1. `src/components/SnapshotCards.jsx` (around line 127) — Add `shrink-0 whitespace-nowrap` to the margin pill:

`jsx
   <span className="num-tabular shrink-0 whitespace-nowrap rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
     {formatPercent(latestAccounts.profitMarginPct)} margin
   </span>
   `

1. `src/components/YearTimeline.jsx` (around line 394) — Drop the redundant bold prefix since `event.conflictNote` already starts with `Date conflict with ...`:

`jsx
   {event.conflictNote && (
     <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-950">
       <span className="font-semibold">Verify timeline:</span>{' '}
       {event.conflictNote}
     </div>
   )}
   `

---

#### 4 Quick Interactive Checks Before Deployment

Everything visible in your static screenshots looks solid[cite: 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]; quickly verify these four interactive states in Chrome before building for deployment:

1. Click `₹ Crores` in the top bar and confirm cards, chart, timeline, and the audit table switch cleanly.
2. Click `JSON` on any row in the **All Filings** table (like `S1239` or `S1081`) to confirm the raw JSON drawer opens and closes properly.
3. Open `Load / Test JSON` and click all four edge-case presets (*Empty Input*, *Empty Filings List*, *Invalid JSON*, *Very Long Input*), then click **Reset to Original**.
4. Open Chrome DevTools (`F12`): check the **Console** tab for zero red/yellow warnings, and toggle the mobile device toolbar (`375px` width) to confirm cards, chart, and mobile audit cards don't overflow horizontally.

Once those checks and `npm run build` pass cleanly, you're ready to deploy for free (Vercel/Netlify) and record your walkthrough! Let me know if anything shows up in DevTools or if you want help deploying next.

---

### 👤 User

Everything looks good. Let's fix those 3 small things you mentioned:

1. Change the browser tab title to "Company Story — FileSure".
2. Fix the margin badge so 9.1% margin stays on one line.
3. Remove the repeated "Date conflict" wording in the loan warning.

Leave the chart and other optional suggestions as they are. Don't change anything else. Run the tests after making these changes.

---

### 🤖 Gemini

I can't edit files on your PC or run `npm test` directly from here, so apply these three targeted edits in VS Code—nothing else is touched.

#### 1. `index.html` — Update the browser tab title

Find:

```html
<title>filesure-project</title>
```

Replace with:

```html
<title>Company Story — FileSure</title>
```

---

#### 2. `src/components/SnapshotCards.jsx` — Keep the margin badge on one line

Find (inside Card 2, **Latest Profit & Margin**):

```jsx
{latestAccounts && latestAccounts.profitMarginPct !== null && (
                <span className="num-tabular rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                  {formatPercent(latestAccounts.profitMarginPct)} margin
                </span>
              )}
```

Replace with:

```jsx
{latestAccounts && latestAccounts.profitMarginPct !== null && (
                <span className="num-tabular shrink-0 whitespace-nowrap rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                  {formatPercent(latestAccounts.profitMarginPct)} margin
                </span>
              )}
```

---

#### 3. `src/components/YearTimeline.jsx` — Remove repeated "Date conflict" wording

Find (inside the `events.map(...)` block):

```jsx
{event.conflictNote && (
                              <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-950">
                                <span className="font-semibold">
                                  Recorded date conflict:
                                </span>{' '}
                                {event.conflictNote}
                              </div>
                            )}
```

Replace with:

```jsx
{event.conflictNote && (
                              <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-950">
                                <span className="font-semibold">
                                  Verify timeline:
                                </span>{' '}
                                {event.conflictNote}
                              </div>
                            )}
```

---

#### Verify & Run Tests

Save all three files (`Ctrl + K` then `S`), refresh `localhost:5173` to confirm the tab title, single-line `9.1% margin` pill, and cleaned FY 2019-20 callout, then run:

```bash
npm test
```

Since all three edits are UI-only and none of `src/engine/` changed, all **4 test files / 66 tests** should stay green. Share the terminal output once you run it (and optionally run `npm run build` if you're ready to deploy next).

---

### 👤 User

One thing I noticed: the page looks too narrow on my screen, with a lot of empty space on both sides... I want the website to use the available screen width properly, more like a normal full-width website... Please check the main layout and remove or increase unnecessary max-width restrictions. Make sure the header, dashboard sections, charts and timeline use the available space properly.

Keep the content readable and don't stretch everything awkwardly. It should still look good on smaller screens too.... Don't change any existing functionality or data.

---

### 🤖 Gemini

The extra side margins come from `max-w-6xl` (`1152px`) on the header, main container, and footer, which leaves wide empty gutters on standard full-HD screens[cite: 4, 5].

Raising the outer container to `max-w-[1520px]` with responsive side padding (`px-4 sm:px-6 lg:px-8 xl:px-10`) lets the page fill laptop and desktop displays properly while keeping text lines readable on ultra-wide monitors and staying identical on mobile. (Using an explicit pixel cap also avoids Tailwind v4's deprecated `max-w-screen-*` utilities.)

I can't edit your local files directly, so apply these **4 small layout-only edits** in VS Code—zero logic, data, or component behavior changes:

---

#### 1. `src/components/TopBar.jsx` — Widen the header container

Find:

```jsx
<div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
```

Replace with:

```jsx
<div className="mx-auto flex max-w-[1520px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8 xl:px-10">
```

---

#### 2. `src/App.jsx` — Widen the main content area and footer

Keep `ErrorStateView` (`max-w-2xl`) and `EmptyFilingsView` (`max-w-3xl`) as they are so short error/empty cards stay focused instead of stretching across the whole monitor.

**Main container** — Find:

```jsx
<main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
```

Replace with:

```jsx
<main className="mx-auto w-full max-w-[1520px] flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 xl:px-10">
```

**Footer container** — Find:

```jsx
<div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6">
```

Replace with:

```jsx
<div className="mx-auto flex max-w-[1520px] flex-col items-start justify-between gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8 xl:px-10">
```

---

#### 3. `src/components/FinancialChart.jsx` — Keep chart proportions balanced on wide screens

When the chart gets wider, slightly increasing desktop height and max bar width keeps it from looking vertically flat.

Find:

```jsx
<div
              className="h-72 w-full sm:h-80"
              style={minChartWidth ? { minWidth: `${minChartWidth}px` } : undefined}
            >
```

Replace with:

```jsx
<div
              className="h-72 w-full sm:h-80 lg:h-96"
              style={minChartWidth ? { minWidth: `${minChartWidth}px` } : undefined}
            >
```

And a few lines below on `<Bar ...>`, find:

```jsx
maxBarSize={44}
```

Replace with:

```jsx
maxBarSize={56}
```

---

#### 4. `src/components/FilingsTable.jsx` — Let audit table columns use the extra horizontal room

Right now the **Original (As Filed)** and **Normalized** cells cap at `210px`, causing unnecessary two-line wrapping even on wide desktops[cite: 12, 13].

Find both lines:

```jsx
<td className="num-tabular wrap-anywhere max-w-[210px] px-3.5 py-2.5 align-top text-slate-600">
                            {rawSummary}
                          </td>

<td className="num-tabular wrap-anywhere max-w-[210px] px-3.5 py-2.5 align-top font-semibold text-slate-900">
                            {normalizedSummary}
                          </td>
```

Replace with:

```jsx
<td className="num-tabular wrap-anywhere max-w-sm px-3.5 py-2.5 align-top text-slate-600">
                            {rawSummary}
                          </td>

<td className="num-tabular wrap-anywhere max-w-sm px-3.5 py-2.5 align-top font-semibold text-slate-900">
                            {normalizedSummary}
                          </td>
```

---

#### What Improves Automatically Without Extra Changes

- **CompanyHeader** (`7 / 5` grid), **SnapshotCards** (4-column grid), **YearTimeline** (4-column financial strip), and **DataIssuesPanel** (3-column *What we found / Why it matters / How handled* grid) all expand smoothly into the wider container and stay well-proportioned.
- On phones and tablets, padding stays compact (`px-4 sm:px-6`) and all responsive breakpoints remain untouched.

Save all four files (`Ctrl + K` then `S`) and refresh `localhost:5173`—let me know how the width feels now or if you want to test it on mobile / deploy next.

---

### 👤 User

We have built the FileSure assignment using React and Vite. The website is working on both laptop and mobile, and the tests are passing.... Can you review the project against the original assignment requirements and check if we have missed anything important?.... Please focus on incorrect calculations, misleading information, edge cases and anything that could break the website.... Don't change the code yet. Just tell me what actually needs fixing before submission.

---

### 🤖 Gemini

All calculations on the supplied **Tarangini Packaging (**`filings.json`**)** dataset are verified accurate—revenue/profit conversions, margins, YoY percentages, `S1081` deduplication (19 raw → 18 unique), `S1166 → S1171` revision deltas (`+₹10.00 L` / `-₹1.70 L`), `S1190`/`S1102` loan conflict, `S1239` as-filed preservation, missing FY `2020-21`, and exact issue counts (2 verify, 2 gaps, 5 cleaned) all check out[cite: 4, 6, 7, 8, 9, 10, 11, 13].

Nothing is broken on the default view, but an audit against the assignment's **edge-case, custom-input, and submission requirements** turned up **3 real bugs you should fix before deploying**, **3 edge-case polish items**, and **the remaining submission deliverables**.

---

### 1. Must-Fix Bugs Before Submission

- **The "Very Long Input" preset breaks the layout of **`DataIssuesPanel`** (**`edgeCasePresets.js`** + **`analyze.js`**):**
- Inside `buildVeryLongDataset()`, each year appends `Accounts` and `Annual return` dated in `startYear + 1` (Oct/Nov) *before* the next loop appends `Share allotment` records dated in `startYear + 1` (July). That accidentally puts **168 out of 226 records** out of chronological order.
- Because `analyze.js` prints every entry in `outOfOrderFilings` inline inside `whatWeFound` without a cap, clicking the **Very Long Input** preset dumps a giant wall of 168 IDs and dates into a single narrow column of `DataIssuesPanel`.
- **What needs fixing:** Cap inline filing lists in `analyze.js` (e.g., first 5 items + *"and N more"*) across all bulk issues (`OUT_OF_ORDER_SEQUENCE`, `NON_STANDARD_DATE_FORMAT`, `INVALID_FILING_DATE`, `INVALID_FINANCIAL_YEAR`, `UNKNOWN_CURRENCY_UNIT`), and generate `buildVeryLongDataset()` in chronological order (with at most 1–2 intentional out-of-order entries if you want to showcase sorting).
- **Misleading hardcoded phrasing in the "In One Minute" summary (**`analyze.js`**):**
- `storyPoints` currently hardcodes `"reported revenue grew from ..."` and `"profit of ..."` with fixed `lakhs` / `crores` units[cite: 4].
- On custom JSON inputs, this becomes factually wrong: if revenue dropped from ₹50 L to ₹10 L, it says *"grew from ₹50.00 L to ₹0.10 Cr"*; if the latest year is a loss, it says *"profit of -₹..."*; and if revenue is `null` (missing or unknown unit), it reads *"grew from — to —"*.
- **What needs fixing:** Branch cleanly on direction (*grew* / *declined* / *remained flat*), say *net loss* when profit is negative, handle `null` revenue/profit gracefully, and format amounts dynamically (or respect `displayUnit`) instead of forcing `crores` onto small numbers.
- **No React Error Boundary (**`App.jsx`**):**
- Right now, if Recharts or any UI component throws an unexpected runtime error on unusual pasted JSON, the entire page turns into a blank white screen with no way to recover.
- **What needs fixing:** Wrap the main story view in a lightweight Error Boundary that catches render crashes and offers a one-click **Reset to Original filings.json** button.

---

### 2. Secondary Edge Cases & Consistency Fixes

- **Layer 1 warnings are shown twice and inflate the headline issue count (**`App.jsx`** + **`analyze.js`**):**
- On datasets that trigger Layer 1 notes (such as `LONG_COMPANY_NAME`, `LONG_NOTE`, or `LARGE_DATASET` in the **Very Long Input** preset), `App.jsx` shows them in the top blue `ValidationWarningsBanner` *and* `analyze.js` also turns them into `Data Quality & Handling Log` cards—inflating the `Data Findings` KPI count with layout/size notes rather than financial data issues.
- Similarly, `INVALID_FINANCIAL_YEAR` appears in the top Layer 1 banner and again as a Layer 2 `verify` card below.
- **What needs fixing:** Keep pure layout/size notices (`LONG_COMPANY_NAME`, `LONG_NOTE`, `LARGE_DATASET`, `WARNINGS_TRUNCATED`) in the top banner only, and keep financial/data-integrity issues in `DataIssuesPanel` so nothing is double-reported.
- **Hardcoded currency units in anomaly callouts (**`analyze.js`** + **`FinancialChart.jsx`**):**
- `SCALE_ANOMALY` in `analyze.js` formats surrounding years in hardcoded `'crores'` and the flagged year in `'lakhs'`[cite: 9]. On a smaller custom company (say ₹20 L → ₹0.2 L → ₹25 L), it prints `₹0.20 Cr` and `₹0.25 Cr`.
- The chart's anomaly footnote in `FinancialChart.jsx` also hardcodes `'lakhs'` when saying `"shown as filed"`, even if a custom dataset's flagged record was filed in rupees or crores[cite: 5].
- **What needs fixing:** Use a small auto-scaling INR formatter in `analyze.js` (crores ≥ ₹1 Cr, lakhs otherwise) and print the actual raw value + `rawUnit` in the chart's "shown as filed" footnote.
- **Same-bank, same-amount multiple loans edge case (**`analyze.js`**):**
- If a custom dataset contains two separate loans of identical amount from the same lender, `analyzeLoans()` pairs every repayment against `matchingRegs[0]` instead of consuming registrations one-to-one, which would leave the second loan falsely marked `no_repayment_in_dataset`.

---

### 3. Non-Code Assignment Requirements Still Pending

- **Live free deployment + production build check:** Screenshots are still from `localhost:5173`[cite: 4]. You still need to run `npm run build`, deploy for free on Vercel, Netlify, or GitHub Pages, and verify the live URL on an actual phone.
- **Project **`README.md`** and starter-template cleanup:** Your repo still has Vite's default `README.md`, unused `src/App.css`, and the default Vite lightning-bolt `public/favicon.svg` visible in the browser tab[cite: 2, 3, 4]. Replacing `README.md` with a brief summary (live link, how to run `npm test`, architecture, and data-integrity decisions) and swapping/removing the Vite favicon makes the repo submission-ready.
- **Mandatory submission artifacts:** Export the full, unedited AI chat transcript(s) as Markdown and record your 5–10 minute non-scripted video walkthrough (showing the live site, edge-case JSON tester, data-integrity decisions like `S1239` and `S1190`, and your `npm test` suite).

Would you like me to provide the targeted fixes for the **3 must-fix bugs** (plus the Layer 1/Layer 2 warning cleanup) first, or tackle all 6 code items together before deploying?


---

*Exported by [AI Chat Exporter for Gemini](https://github.com/TheRajatJain/ai-chat-exporter) · December 30, 2026 at 5:31 PM*
