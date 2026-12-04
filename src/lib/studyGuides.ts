export interface StudyGuide {
  slug: string;
  title: string;
  description: string;
  audience: string;
  intro: string;
  sections: { id: string; title: string; body: string }[];
  checklist: string[];
  related: string[];
  published?: string;
}

export const GUIDE_DATE = '2026-10-09';

export const STUDY_GUIDES: StudyGuide[] = [
  {
    slug: 'percentages-base-value-and-successive-change',
    title: 'Percentage changes: choose the right base before using a shortcut',
    description: 'Understand percentage increase, successive changes, reverse percentages and percentage points with worked examples and a self-check.',
    audience: 'Arithmetic learners', published: '2026-10-10',
    intro: 'Most percentage errors begin before multiplication: the wrong number is chosen as the base. This lesson follows one idea through price changes, discounts and reverse questions. The examples are original study exercises, not recalled exam questions.',
    sections: [
      { id: 'base', title: 'Write the base beside the percentage', body: `A percentage compares a part with a base of 100. To find 15% of 240, calculate $240 × 15 ÷ 100 = 36$. Here 240 is the base.

When a value changes, the percentage change usually compares the difference with the **original** value. A price rises from 400 to 460. The increase is 60, so the percentage rise is $60 ÷ 400 × 100 = 15$.

If the price falls from 460 back to 400, the decrease is still 60, but its base is now 460. The percentage fall is $60 ÷ 460 × 100$, approximately 13.04%. Equal differences do not mean equal percentage changes when their bases differ.

Before calculating, write “percentage of ___” in the margin. If the question says profit as a percentage of cost, the base is cost. If it asks the discount on marked price, the base is marked price. Learn those definitions in [profit, loss and discount](/quant/profit-loss-discount/).` },
      { id: 'multipliers', title: 'Turn successive changes into multipliers', body: `A 20% increase retains the original 100% and adds 20%, so its multiplier is 1.20. A 20% decrease retains 80%, so its multiplier is 0.80.

Starting with 500, a 20% rise followed by a 20% fall gives $500 × 1.20 × 0.80 = 480$. This is a 20 decrease from the original 500, or 4% overall.

For signed changes $a$ and $b$, the combined percentage is $a + b + ab ÷ 100$. Use positive values for increases and negative values for decreases. With 20 and −20, the result is $20 - 20 - 4 = -4$.

The multiplier method is often easier to audit. For a 10% increase followed by a 10% decrease, $1.10 × 0.90 = 0.99$, a 1% decrease. This assumes that each change applies to the value produced by the previous change. If two discounts apply independently to the original price, read the wording before multiplying.` },
      { id: 'reverse', title: 'Reverse a change by division', body: `After a 25% increase, a fee is 750. The original fee is not 750 minus 25% of 750: that would use the wrong base.

Let the original fee be $x$. Then $1.25x = 750$, so $x = 750 ÷ 1.25 = 600$. Check forward: 25% of 600 is 150, and 600 + 150 is 750.

After a 20% discount, a book costs 640. Its marked price is $640 ÷ 0.80 = 800$. Check: 20% of 800 is 160, leaving 640.

A useful boundary check is that a positive increase makes the final value larger than the original; a discount makes it smaller. If your reverse answer violates this, examine the multiplier or division.` },
      { id: 'points', title: 'Distinguish percentage points from percentage change', body: `A test accuracy rate rises from 40% to 50%. The difference is **10 percentage points**. The relative increase in the rate is $10 ÷ 40 × 100 = 25\\%$.

These answer different questions. Percentage points subtract two rates. Percentage change divides the difference by the original rate. Do not say “10% increase” when the question asks for the relative change from 40% to 50%.

For a population of 200 students, 40% is 80 and 50% is 100. The increase of 20 students is 25% of the original 80, which confirms the relative calculation. This example assumes the population stays at 200.` },
      { id: 'practice', title: 'Check the idea with four short problems', body: `Try these with the answers covered:

1. A quantity rises from 800 to 920. Find its percentage increase.
2. A price of 1,000 receives successive discounts of 10% and 20%. Find the final price and overall discount.
3. A value is 900 after a 25% decrease. Find the original value.
4. An accuracy rate rises from 60% to 72%. Find the percentage-point difference and relative increase.

**Worked answers:** (1) $120 ÷ 800 × 100 = 15\\%$. (2) $1000 × 0.90 × 0.80 = 720$, so the discount is 28%. (3) $900 ÷ 0.75 = 1200$. (4) 12 percentage points; $12 ÷ 60 × 100 = 20\\%$ relative increase.

If you got a wrong answer, record the base you used in your [error notebook](/study-guides/error-notebook-for-exam-preparation/). Then retry with different numbers. Continue with the [percentage topic](/quant/percentage/) and put a closed-book review in the [revision planner](/revision-planner/).` },
    ],
    checklist: ['Name the base before multiplying.', 'Use multipliers for successive changes.', 'Divide to reverse an increase or decrease.', 'Keep percentage points separate from relative change.', 'Check the result by applying the change forward.'],
    related: ['maths-from-basics-for-competitive-exams', 'error-notebook-for-exam-preparation', 'revision-without-forgetting'],
  },
  {
    slug: 'reading-comprehension-find-evidence',
    title: 'Reading comprehension: choose an answer the passage can support',
    description: 'A practical reading-comprehension method with an original passage, worked main-idea and inference questions, and a review checklist.',
    audience: 'English and CAT learners', published: '2026-10-10',
    intro: 'A familiar topic can make a wrong option feel convincing. Reading comprehension asks what this passage supports, not everything you know about the topic. Work through the short original passage below, then use the same evidence-first method on longer texts.',
    sections: [
      { id: 'passage', title: 'Read for the author’s claim and its limits', body: `**Original practice passage**

When a neighbourhood library extended its evening hours for six weeks, attendance after 6 pm increased. The staff had also placed a notice about the new hours at a nearby bus stop. Some visitors said they came because the later closing time suited their work schedules; others had learned about the library from the notice. The trial cost more because a second staff member stayed late. The manager recommended continuing it for another month while recording the number of repeat visitors and the extra staffing cost. She did not claim that longer opening hours alone explained the increase.

The first sentence reports an observation: attendance increased during the trial. The next sentences describe two possible influences, visitor comments and a cost. The final recommendation is cautious: continue collecting evidence. The passage does not prove that one change caused the whole increase.

After reading, state the passage in one sentence: “An evening-hours trial increased attendance, but the manager wants more evidence before judging its value.” This summary keeps both the result and the limitation.` },
      { id: 'main-idea', title: 'Compare the scope of the main-idea options', body: `**Question:** Which statement best captures the passage?

A. Longer opening hours always improve a library’s performance.

B. A library trial showed promising attendance, but its causes and costs still need evaluation.

C. Advertising is the only reason people visit libraries.

D. Libraries should avoid employing extra staff.

**Answer: B.** It includes the attendance change and the manager’s qualified recommendation. A adds “always”, although the passage discusses one six-week trial. C turns one possible influence into the only cause. D converts a reported cost into advice the author never gives.

A main-idea answer should fit the whole passage. A detail such as the bus-stop notice is important evidence, but it is too narrow to replace the central point.` },
      { id: 'inference', title: 'Make the smallest inference the evidence allows', body: `**Question:** What can reasonably be inferred about the manager?

A. She knows that the notice had no effect.

B. She thinks the trial should be assessed using more than attendance alone.

C. She wants to close the library immediately.

D. She believes every visitor works late.

**Answer: B.** She asks for repeat-visitor counts and extra staffing cost, so her assessment goes beyond the current attendance increase. A conflicts with her refusal to isolate a cause. C conflicts with extending the trial. D takes comments from “some visitors” and applies them to everyone.

Inference is not free speculation. Ask whether the passage gives enough support for the answer without adding a new fact. “Some”, “all”, “may” and “must” change the strength of an option. Treat these words as part of the reasoning, not decorative language.` },
      { id: 'evidence', title: 'Use an evidence line to test close options', body: `For each candidate answer, identify the sentence that supports it. If there is no supporting sentence or clear combination of sentences, you may be relying on outside knowledge.

Suppose an option says “The trial proved that later closing alone caused attendance to rise.” The passage explicitly says the manager **did not claim** this. Another option might say “Staffing cost rose during the trial.” That follows directly from the sentence about a second staff member staying late.

For a vocabulary question, first identify the word’s role in that sentence. In this passage, “trial” means a limited experiment, not a court case. Replace the word with your proposed meaning and check whether the sentence still fits.

Tone questions also need evidence. Here the manager’s recommendation is cautious and investigative. “Angry” or “triumphant” would require language that the passage does not contain.` },
      { id: 'routine', title: 'Review the reason an option failed', body: `Use a 20-minute practice block: read a short passage for 5 minutes, answer its questions for 8 minutes, and spend 7 minutes reviewing. Adjust the timing to your level and target exam; this is a learning routine, not a universal test strategy.

Record one reason for each rejected option: too broad, too narrow, unsupported cause, reversed meaning, or stronger language than the passage. If you chose a wrong answer, write the evidence you overlooked. Avoid keeping only the option letter, which does not explain the error.

For longer CAT passages, map each paragraph’s role: introduce a claim, explain it, qualify it, offer evidence, or challenge an alternative. Do not assume that every paragraph states the author’s own opinion. Read attribution words such as “critics argue” carefully.

Continue with [reading comprehension](/english/reading-comprehension/), the [beginner English routine](/study-guides/english-for-competitive-exams-beginners/) and the [error notebook](/study-guides/error-notebook-for-exam-preparation/). Revisit this passage later and explain why each incorrect option fails without looking at the solutions.` },
    ],
    checklist: ['Summarise the passage with its limits intact.', 'Find evidence for the selected answer.', 'Check strong words such as always and only.', 'Keep inference smaller than speculation.', 'Review why the wrong options fail.'],
    related: ['english-for-competitive-exams-beginners', 'error-notebook-for-exam-preparation', 'study-with-job-or-college'],
  },
  {
    slug: 'maths-from-basics-for-competitive-exams',
    title: 'Weak in maths? Start competitive exam preparation from the basics',
    description: 'A practical maths learning order for SSC, Railway and Banking beginners, with worked examples and a two-week starter routine.',
    audience: 'Maths beginners',
    intro: 'If fractions, percentages or word problems feel difficult, start with the small skills those questions depend on. You do not need to finish an entire school textbook before opening an exam topic. Learn one skill, solve a few questions, then check whether you can explain the method without looking.',
    sections: [
      { id: 'find-the-gap', title: 'Find the exact skill you need to repair', body: `Try these three examples on paper before reading the answers:

1. What is three quarters of 80?
2. A price rises from 200 to 250. What is the percentage increase?
3. Two workers finish a job individually in 12 and 18 days. How long do they take together?

**Answers:** 60; 25%; 7.2 days.

For the first, divide 80 into four equal parts and take three: $80 ÷ 4 × 3 = 60$. For the second, divide the increase by the original price: $50 ÷ 200 × 100 = 25$.

For the third, assume 36 units of work. The workers complete 3 and 2 units daily. Together they finish 5 units daily, so the time is $36 ÷ 5 = 7.2$ days.

If the first example is unclear, repair fractions before percentages. If only the third is difficult, start with rates and [Time & Work](/quant/time-work/). This short check locates a gap; it does not measure your exam readiness.` },
      { id: 'learning-order', title: 'Learn in an order that reduces repeated effort', body: `| Stage | Learn | Why it comes here |
| --- | --- | --- |
| 1 | [Number system](/quant/number-system/), [simplification](/quant/simplification/), [HCF and LCM](/quant/hcf-lcm/) | Division, factors and fractions appear in later topics. |
| 2 | [Ratio](/quant/ratio-proportion/), [percentage](/quant/percentage/), [average](/quant/average/) | Learn how quantities relate and change. |
| 3 | [Profit and loss](/quant/profit-loss-discount/), [interest](/quant/interest/), [mixtures](/quant/mixture-alligation/) | Apply percentages and ratios to stories. |
| 4 | [Time and work](/quant/time-work/), [speed and distance](/quant/time-speed-distance/) | Build and compare rates. |
| 5 | [Algebra](/quant/algebra/), [geometry](/quant/geometry/), [mensuration](/quant/mensuration-2d/) | Follow your target exam's syllabus. |

This is a learning order, not a claim about marks or topic weightage. Check your [exam page](/exams/) before including advanced topics. CAT, Banking and SSC need different levels of depth.` },
      { id: 'daily-block', title: 'Use a 45-minute block that ends with evidence', body: `Spend 10 minutes on one lesson and its worked example. Close the example and rebuild its steps yourself.

Spend 20 minutes solving 8 to 12 questions from that subtopic. Begin without a timer if the idea is new. Use the [topic notes](/learn/) to find the matching practice set.

Spend 10 minutes reviewing every wrong answer and every guess. Write the first step that failed, rather than copying the whole solution.

Spend the final 5 minutes retrying yesterday's mistakes. If you still cannot choose the first step, return to the lesson. If the method is clear but calculation is slow, practise that calculation separately.

> **Tip:** Write units beside numbers. Days, kilometres and rupees often reveal whether your setup makes sense.` },
      { id: 'two-weeks', title: 'Try this two-week starter routine', body: `Use days 1–3 for fractions, factors and simplification. Use days 4–6 for ratio and percentages. On day 7, retry the questions you got wrong without seeing their solutions.

Use days 8–10 for average and profit/loss. Use days 11–13 for rates, starting with time and work. On day 14, mix questions from the topics you studied and explain the first step for each.

Move slower when needed. Two weeks is a starter routine, not a promise to finish maths. Keep English and your other exam subjects in small daily slots while rebuilding maths.

Add each completed topic to the [revision planner](/revision-planner/) so you return to it after a gap.` },
      { id: 'shortcuts', title: 'Add speed after the method is reliable', body: `A shortcut is useful when you know why it works and when it applies. For example, 25% means one quarter, so 25% of 360 is $360 ÷ 4 = 90$. This saves work because the fraction is exact.

Avoid memorising a trick whose conditions you cannot explain. First solve a small example by the standard method. Then use the shortcut on the same example and compare the answers.

Use the [formula sheet](/formula-sheet/) for recall after learning the topic. Reading a formula repeatedly is not the same as recognising when to use it.` },
    ],
    checklist: ['Identify the first unclear step, not just the wrong answer.', 'Finish one subtopic before collecting another course.', 'Explain a solved question with the solution closed.', 'Return to errors after a gap.', 'Build accuracy before shortening your time limit.'],
    related: ['error-notebook-for-exam-preparation', 'study-with-job-or-college', 'revision-without-forgetting'],
  },
  {
    slug: 'english-for-competitive-exams-beginners',
    title: 'English for competitive exams: a beginner routine you can follow daily',
    description: 'Learn grammar, vocabulary and reading comprehension with a 30-minute routine, original examples and clear ways to review mistakes.',
    audience: 'English beginners',
    intro: 'You can improve exam English without learning every grammar rule at once. Start with the kinds of mistakes you actually make. Study a small rule, apply it in a sentence, and return to it later. This guide focuses on written exam questions rather than spoken fluency.',
    sections: [
      { id: 'three-skills', title: 'Separate grammar, vocabulary and reading', body: `**Grammar** helps you judge how words fit together. **Vocabulary** helps you understand a word in context. **Reading** helps you follow what a passage says and supports.

Treat these as three small daily tasks. A long list of word meanings will not fix subject–verb agreement. Learning tense names will not automatically improve passage reading.

Start with [grammar essentials](/english/grammar-essentials/), [synonyms and antonyms](/english/synonyms-antonyms/), and [reading comprehension](/english/reading-comprehension/). Use your exam's syllabus to decide how much attention each needs.` },
      { id: 'grammar-example', title: 'Learn a rule through the mistake it prevents', body: `Consider: “The list of selected candidates **are** on the notice board.”

The subject is **list**, which is singular. “Of selected candidates” describes the list. The verb therefore becomes **is**: “The list of selected candidates is on the notice board.”

Now compare: “The selected candidates **are** waiting outside.” Here, the subject is **candidates**, which is plural.

When reviewing an agreement question, underline the subject and circle the verb. Write a new sentence with the same structure. This makes the rule usable beyond the original question.

Work through [error spotting](/english/error-spotting/) and [sentence improvement](/english/sentence-improvement/) one rule at a time.` },
      { id: 'vocabulary', title: 'Keep fewer words, with better context', body: `Choose five words from a passage or practice set. For each, record a plain meaning, one sentence and one contrasting word if useful.

Example: **reluctant** means unwilling or hesitant. “Ravi was reluctant to change his study plan.” A useful contrast is **willing**.

Next day, hide the meaning and explain the word aloud or on paper. Then read your sentence. If you remember only its Hindi translation but cannot use it, write another simple sentence.

Use the [vocab bank](/vocab/) and [idioms](/english/idioms-phrases/) as material for recall. Five words is a manageable starting choice, not a universal daily requirement. Reduce the number when reviews start piling up.` },
      { id: 'reading', title: 'Keep passage answers tied to evidence', body: `Read this original example: “The library extended its evening hours for one month. More students visited after work. The librarian said the trial would continue only if staffing remained available.”

**What can you conclude?** Evening access helped some students attend after work. **What cannot you conclude?** The longer hours are permanent, or every student prefers evenings.

For an inference question, choose what the passage supports. Do not add a stronger claim from your own knowledge. Words such as “all”, “always” and “only” deserve extra attention.

After each passage, write its main point in one sentence. For each wrong answer, locate the sentence that contradicts it or note the missing evidence.` },
      { id: 'routine', title: 'Use a 30-minute routine and a weekly review', body: `Spend 10 minutes learning one grammar rule and applying it to a few questions. Spend 10 minutes reading a short passage and explaining its main point. Spend 5 minutes recalling yesterday's vocabulary and 5 minutes recording one error.

Once a week, solve a mixed practice set. Separate the errors into rule gaps, unknown words and unsupported inferences. Use that list to choose next week's work.

Forgetting a word is a signal to review it, not to abandon the whole list. Use the [revision planner](/revision-planner/) for vocabulary groups or grammar topics. Keep the topic names specific, such as “subject–verb agreement”, rather than “all English”.` },
    ],
    checklist: ['Name the rule behind a grammar correction.', 'Use new words in original sentences.', 'Support passage answers with evidence.', 'Review guessed answers as well as wrong ones.', 'Choose next week’s work from your error list.'],
    related: ['error-notebook-for-exam-preparation', 'revision-without-forgetting', 'study-with-job-or-college'],
  },
  {
    slug: 'study-with-job-or-college',
    title: 'Prepare for government exams alongside a job or college',
    description: 'A realistic two-hour weekday study routine, a busy-day fallback and a weekly review system for working and college aspirants.',
    audience: 'Working and college aspirants',
    intro: 'Build your plan around hours you can repeat, not the longest day you once managed. A small weekday routine with a weekly review is easier to adjust when work, classes or travel change. Use this as a starting template and fit it to your actual week.',
    sections: [
      { id: 'time-budget', title: 'Count available time before choosing a timetable', body: `Write down your fixed commitments first: work or classes, travel, meals and sleep. Put study blocks into the gaps that remain.

For example, five weekdays at two hours each plus three hours on each weekend day gives 16 hours a week. That is a planning budget, not a guarantee of selection.

Choose one target [exam](/exams/) first. Shared subjects let you reuse learning, but exam-specific sections and difficulty still matter. Keep your syllabus beside the plan so you do not spend limited time on an irrelevant topic.` },
      { id: 'weekday', title: 'Give each weekday block one clear job', body: `| Minutes | Task | Finish with |
| --- | --- | --- |
| 45 | Your weakest subject: one lesson and its practice | An explanation of the method |
| 30 | A second subject | A small checked practice set |
| 20 | English reading or exam-relevant GK | A few recall prompts |
| 15 | Due revision | Closed-book answers |
| 10 | Error review and tomorrow's plan | One specific repair task |

These blocks total 120 minutes. You can split them across morning and evening. Put difficult learning in the slot when you are most alert.

“Finish maths” is too vague for an evening. “Learn successive percentage change and check ten questions” tells you where to start and stop.` },
      { id: 'rotation', title: 'Rotate subjects without abandoning the basics', body: `Use three weekday learning blocks for your weakest subject and two for the next weakness. Keep short reading and recall slots steady.

If maths is the gap, follow the [maths beginner route](/study-guides/maths-from-basics-for-competitive-exams/). If English is the gap, use the [English routine](/study-guides/english-for-competitive-exams-beginners/).

On one weekend block, revisit questions you missed during the week. On another, continue a lesson that needs uninterrupted time. Review your actual progress before filling every spare hour with new content.` },
      { id: 'busy-day', title: 'Keep a 20-minute fallback for unusually busy days', body: `Use 10 minutes to retry three old errors, 5 minutes to recall a formula or vocabulary group, and 5 minutes to decide the next study task.

The fallback maintains contact with your preparation. It does not replace your normal study blocks. If most days become fallback days, reduce the plan to match your schedule.

Avoid treating a missed evening as a debt that must be repaid through lost sleep. Move the unfinished task to the next suitable block and reduce lower-priority new work.` },
      { id: 'weekly-review', title: 'Measure work completed, not just hours watched', body: `At the end of the week, list the subtopics studied, questions checked, errors retried and reviews completed. Video hours alone do not show whether you can solve questions.

Choose one change for next week. For example: “I repeatedly lose signs in algebra, so two review blocks will focus on that.”

Use the [error notebook method](/study-guides/error-notebook-for-exam-preparation/) and [revision planner](/revision-planner/) to make those blocks concrete. Shorten the amount of new material when reviews become unmanageable.` },
    ],
    checklist: ['Choose repeatable slots after fixed commitments.', 'Set one outcome for each block.', 'Keep a busy-day fallback.', 'Check whether your plan matches the syllabus.', 'Review errors before adding more material.'],
    related: ['maths-from-basics-for-competitive-exams', 'english-for-competitive-exams-beginners', 'revision-without-forgetting'],
  },
  {
    slug: 'revision-without-forgetting',
    title: 'How to revise for competitive exams without only rereading notes',
    description: 'Turn notes into recall prompts, review them after a gap and use a free calendar planner to build a manageable revision routine.',
    audience: 'Students who keep forgetting',
    intro: 'A familiar page can feel easy even when you cannot recall its method later. Revision should reveal what you can produce with the notes closed. Then reopen the lesson to repair what was missing. This is a practical routine you can use with topics, formulas and vocabulary.',
    sections: [
      { id: 'recall', title: 'Close the notes before checking what you remember', body: `After learning percentages, write three prompts: “What is the base quantity?”, “How do I find percentage change?” and “Why does a 20% rise followed by a 20% fall not return to the start?”

Answer without looking. Then compare with the lesson. If you cannot explain the base quantity, review that idea before attempting a faster shortcut.

For vocabulary, recall a meaning and sentence. For reasoning, rebuild the diagram. For GK, answer a specific fact prompt. Choose a task that resembles the skill you need in questions.` },
      { id: 'gaps', title: 'Return after a gap, with a flexible schedule', body: `A convenient starting schedule is the next day, then 3, 7 and 14 days after learning. These are suggested reminders, not a scientifically fixed best interval for every student.

If you struggle at a review, repair the lesson and revisit it sooner. If a topic is easy across several reviews, give it a longer gap. Near an exam, adapt the schedule to the time available.

The [free revision planner](/revision-planner/) creates these dates and exports them to a calendar. It does not claim you have mastered a topic just because a reminder is complete.` },
      { id: 'example', title: 'Use a worked example to test the idea', body: `Start with a quantity of 100. A 20% rise makes it 120. A 20% fall from 120 subtracts 24, leaving 96. The total change is a 4% fall.

The second percentage acts on a new base. That is the idea worth recalling. Memorising “20 minus 20 equals zero” fails because it ignores the changed base.

For a review, change the starting quantity to 250. The same changes produce 300 and then 240, still a 4% fall. Explain why before opening [percentage notes](/quant/percentage/).

For a non-numeric topic, use an equivalent check: create a new sentence for a grammar rule or redraw a seating diagram from its clues.` },
      { id: 'backlog', title: 'Keep revision small enough to repeat', body: `Review due topics before starting more new topics. Give weak ideas more attention than facts you recall easily.

When a backlog builds, group related items. For example, review five percentage errors together instead of creating five large revision sessions. Keep a short prompt for each error.

If you keep forgetting the same step, rereading the whole chapter may be inefficient. Write a tiny worked example for that step and solve a similar question. Use the [error notebook](/study-guides/error-notebook-for-exam-preparation/) to record the repair.` },
      { id: 'weekly-check', title: 'Check whether revision changes your answers', body: `Once a week, retry a mixed group of old errors without solutions. Record which you solved independently, which you guessed, and which still needed help.

Use that result to adjust next week's reviews. A completed calendar entry records effort; an independent correct solution provides better evidence of progress.

Use [formulas](/formula-sheet/) as recall prompts and [topic practice](/learn/) to check application. Keep both parts: knowing a formula and choosing it in a question.` },
    ],
    checklist: ['Turn notes into specific questions.', 'Attempt recall before rereading.', 'Use review intervals as adjustable reminders.', 'Repair repeated gaps with small examples.', 'Check progress using independent answers.'],
    related: ['error-notebook-for-exam-preparation', 'current-affairs-revision-method', 'study-with-job-or-college'],
  },
  {
    slug: 'current-affairs-revision-method',
    title: 'How to study and revise current affairs for competitive exams',
    description: 'A focused method for choosing relevant current affairs, writing useful fact prompts and reviewing monthly notes without collecting endless PDFs.',
    audience: 'GK and current affairs learners',
    intro: 'Current affairs can turn into a growing folder of unread material. Give every item a purpose: understand the event, identify the fact your exam may ask, and practise recalling it. Follow your exam syllabus rather than assuming every headline needs equal attention.',
    sections: [
      { id: 'scope', title: 'Set the scope from your exam', body: `Check whether your target exam includes general awareness and which areas its syllabus names. Banking awareness, static GK and broad current affairs are different preparation needs.

There is no universal “last six months is enough” rule for every exam. Use the syllabus and past question patterns to choose a period, then extend it when a gap appears.

Open the [current affairs archive](/current-affairs/) for month-wise material. The archive is a collection of study notes, not a guarantee that every event from each month is covered.` },
      { id: 'fact-card', title: 'Write a fact card that can become a question', body: `For an event, record the following only when relevant:

| Field | Prompt |
| --- | --- |
| Event | What happened? |
| Person or institution | Who was involved? |
| Place | Where did it happen? |
| Date | Which date or year matters? |
| Exam fact | What could a short question ask? |
| Static connection | Which related concept should I understand? |

For example, an appointment can lead to a name-and-role prompt. A report can lead to its publishing organisation and subject. Do not invent a rank, amount or year when the note does not establish it.

If two sources conflict, mark the item for checking rather than memorising both versions.` },
      { id: 'routine', title: 'Use a small daily block and a larger weekly review', body: `Spend 10 minutes reading a few relevant items. Spend 5 minutes writing recall prompts and 5 minutes answering prompts from earlier days.

At the weekend, close the notes and answer the week's prompts. Check the answers, then keep the missed items for another review. The number of items matters less than whether you can recall the useful facts.

Use a monthly quiz to find gaps. Review the wrong answers and explain why each correct fact belongs to that event. Avoid using quiz accuracy alone as proof of complete coverage.` },
      { id: 'static-gk', title: 'Connect an event to one static concept', body: `A news item about a constitutional office may reveal a gap in [polity](/ga/polity/). An economic announcement may need a basic [economy](/ga/economy/) concept. A location can lead to [Indian geography](/ga/indian-geography/).

Read the relevant concept briefly, then return to the event. Do not let one headline become an entire day of unrelated reading.

Use the [static GK tables](/static-gk/) for structured recall. Keep current facts and stable background facts distinguishable in your notebook, since current roles and figures can change.` },
      { id: 'monthly-close', title: 'Finish a month by reducing it to retrievable facts', body: `Group missed prompts by category: appointments, awards, economy, science, sports or other syllabus areas. Delete duplicate prompts from your personal notes, and keep the version with enough context.

At month-end, identify which facts remain hard to recall. Schedule a review for those groups in the [revision planner](/revision-planner/). Do not repeatedly read the full month when only a small group is weak.

When using time-sensitive information for an application or decision, confirm it with the examining body or the relevant official announcement. Preparation notes support study; they do not replace official instructions.` },
    ],
    checklist: ['Choose scope from your exam syllabus.', 'Turn each relevant event into a clear prompt.', 'Keep unknown details marked for checking.', 'Recall older items before collecting more.', 'Connect current events to useful static concepts.'],
    related: ['revision-without-forgetting', 'study-with-job-or-college', 'error-notebook-for-exam-preparation'],
  },
  {
    slug: 'error-notebook-for-exam-preparation',
    title: 'Make an error notebook that helps you fix repeated exam mistakes',
    description: 'A reusable error-log template, a worked percentage example and a skip-versus-attempt method for reducing avoidable mistakes.',
    audience: 'Students repeating the same mistakes',
    intro: 'An error notebook should tell you what to do differently next time. Copying a long solution often hides the actual mistake. Record the failed step, the corrected rule and a question to retry. Include correct guesses: they still reveal uncertain understanding.',
    sections: [
      { id: 'template', title: 'Use six fields that lead to a repair', body: `| Field | What to write |
| --- | --- |
| Topic and question | Enough detail to find it again |
| My first wrong step | The exact line or choice that failed |
| Error type | Concept, calculation, reading, recall or time decision |
| Correct rule | One sentence that changes the method |
| Retry prompt | A question to solve with the solution closed |
| Review result | Independent answer, guess or still unclear |

Use paper or your [revision notebook](/revision/). Keep the note short enough to reread before practice. If you need the whole solution, link to the question rather than copying every line.` },
      { id: 'worked-log', title: 'Record why the answer went wrong', body: `**Question:** A price rises 20% and then falls 20%. What is the net change?

**My wrong step:** I cancelled the two percentages and answered zero.

**Error type:** Concept.

**Correct rule:** Each percentage uses the quantity immediately before that change.

**Correct working:** Start at 100. After the rise it is 120. After the fall it is 96. The net change is a 4% fall.

**Retry prompt:** Try a 10% rise followed by a 10% fall. Starting at 100 gives 110 and then 99: a 1% fall.

This entry points to the changed base, not just the final answer. Revisit [percentage](/quant/percentage/) if you cannot explain that step.` },
      { id: 'repair-type', title: 'Match the repair to the error type', body: `A concept gap needs a lesson and a fresh example. A calculation error needs the exact calculation repeated carefully. A reading error needs the condition you overlooked written clearly.

For recall errors, turn the fact or formula into a closed-book prompt. For time decisions, record when you should have moved on. The same “practise more” advice does not fix every error.

Example: if a speed question uses metres while time is in hours, write “convert units before comparing rates”. Then solve a question with different units. That is more useful than writing “silly mistake”.` },
      { id: 'skip', title: 'Use a clear reason to skip a question', body: `Before investing more time, ask: “Do I know a valid first step?” If not, mark the question and move on when the interface allows it. Return after securing questions you can solve.

If the method is clear but the calculation is long, compare the remaining time with the rest of the section. Use your own practice timing to set checkpoints. A single seconds-per-question rule does not fit every exam or question.

For a scoring scheme with reward $R$, penalty $P$ and probability $p$ of being correct, the expected score is $pR - (1-p)P$. It becomes positive when $p > P ÷ (R+P)$.

For an illustrative reward of 2 and penalty of 0.5, the threshold is 0.2. This mathematical threshold is not a blanket guessing recommendation: your probability estimate can be wrong, time has a cost, and your exam may use different rules. Confirm its marking scheme first.` },
      { id: 'review', title: 'Retry errors until the corrected method is independent', body: `After recording an error, try a similar question. Return later to the original question with its solution hidden.

If you solve it only because you remember the option, change the numbers or explain every step. For grammar, make another sentence. For reasoning, rebuild the diagram from the clues.

Keep repeated errors in the next review group. Move a repaired error to a longer interval once you can explain and apply the rule independently. Use the [revision planner](/revision-planner/) and [revision method](/study-guides/revision-without-forgetting/) for reminders.` },
    ],
    checklist: ['Record the first failed step.', 'Review correct guesses too.', 'Choose a repair that matches the error.', 'Retry with the solution hidden.', 'Use question evidence to decide the next topic.'],
    related: ['revision-without-forgetting', 'maths-from-basics-for-competitive-exams', 'english-for-competitive-exams-beginners'],
  },
  {
    slug: 'negative-marking-when-to-guess',
    title: 'Negative marking: when is a guess worth it?',
    description: 'Work out the expected value of a guess under negative marking, see how eliminating options changes it, and set an attempt rule from your own mock data.',
    audience: 'Mock test takers', published: '2026-12-04',
    intro: 'Advice such as “never guess” or “attempt everything” skips the arithmetic. The right choice depends on the marks for a correct answer, the penalty and how many options you can honestly rule out. The numbers below use +2 for correct, −0.5 for wrong and four options. Check your own exam notice and replace them if they differ.',
    sections: [
      { id: 'expected', title: 'Calculate what one guess is worth on average', body: `With four options and no information, you are right with probability 1/4 and wrong with probability 3/4. The average result of one guess is

$$\\tfrac14 (2) + \\tfrac34 (-0.5) = 0.125$$

That is slightly positive, but small. Over 8 blind guesses the average gain is only 1 mark, and a single paper can easily fall below the average. If all 8 are wrong you lose 4 marks.

The break-even probability is where gain and loss cancel: $2p = 0.5(1-p)$, so $p = 0.2$. Any guess you expect to get right more than one time in five gains marks on average.` },
      { id: 'elimination', title: 'See how elimination changes the value', body: `| Options still possible | Chance if truly equal | Average marks per guess |
|---|---|---|
| 4 | 25% | 0.125 |
| 3 | 33.3% | 0.333 |
| 2 | 50% | 0.75 |

Check the two-option row: $0.5 × 2 - 0.5 × 0.5 = 0.75$.

The table assumes you eliminated correctly. If you often remove the right answer, your real probability is lower than the table says. “This option looks unfamiliar” is not a reason to eliminate it. A wrong unit, an impossible sign or a value outside a clear bound is.` },
      { id: 'other-schemes', title: 'Repeat the calculation for a different scheme', body: `Suppose a paper gives +1 for correct and deducts one third of a mark. With four options:

$$\\tfrac14 (1) + \\tfrac34 \\left(-\\tfrac13\\right) = 0$$

A blind guess then gains nothing on average, while still adding risk. Ruling out one option raises the value to $\\tfrac13 - \\tfrac23 × \\tfrac13 = \\tfrac19$.

The general break-even probability is $p = w ÷ (c + w)$, where $c$ is the mark for a correct answer and $w$ is the size of the penalty. Work it out once before the exam. Sectional cut-offs and normalisation are separate matters that this formula does not cover.` },
      { id: 'data', title: 'Replace the theory with your own record', body: `In your next three mocks, tag every answer as **sure**, **two-option** or **hunch**. Afterwards count how many in each tag were correct.

Example record: 20 two-option guesses with 11 correct gives $11 × 2 - 9 × 0.5 = 17.5$ marks. Another student records 20 hunches with 3 correct: $3 × 2 - 17 × 0.5 = -2.5$ marks. The second student should stop answering hunches until the hit rate improves.

Twenty questions is still a small sample, so keep recording. Add repeated mistakes to your [error notebook](/study-guides/error-notebook-for-exam-preparation/) and practise the weak topic from [Learn](/learn/).` },
    ],
    checklist: ['Read the marking scheme in your notice.', 'Calculate the break-even probability.', 'Eliminate only for a reason you can state.', 'Tag guesses in mocks and count the results.', 'Leave enough time for questions you can solve.'],
    related: ['error-notebook-for-exam-preparation', 'revision-without-forgetting'],
  },
  {
    slug: 'time-and-work-lcm-method',
    title: 'Time and work: solve with units of work instead of fractions',
    description: 'Use the LCM method for combined work, alternate days, leaving workers and pipes, with original worked questions and answers.',
    audience: 'Arithmetic learners', published: '2026-12-04',
    intro: 'Time and work questions become easier when the job is a countable number of units. Choose a total divisible by each given time, find each daily rate, and then add or subtract rates. All questions here are original practice exercises.',
    sections: [
      { id: 'combined', title: 'Turn days into daily units', body: `A can finish a job in 12 days and B in 18 days. Take the total work as the LCM of 12 and 18, which is 36 units.

A does $36 ÷ 12 = 3$ units a day. B does $36 ÷ 18 = 2$ units a day. Together they do 5 units, so the job takes $36 ÷ 5 = 7.2$ days.

Check the size of the answer: two workers together must be faster than the faster one alone, so it must be less than 12 days. The total need not be the LCM. Any common multiple gives the same time.` },
      { id: 'leaves', title: 'Handle a worker who leaves', body: `Using the same A and B, they start together and B leaves after 4 days. How many more days does A need?

In 4 days they complete $4 × 5 = 20$ units. The remaining work is $36 - 20 = 16$ units. A needs $16 ÷ 3 = 5\\tfrac13$ days.

Another form says B leaves 3 days **before completion**. Then A works alone for the last 3 days and does 9 units. The other 27 units were done together in $27 ÷ 5 = 5.4$ days, so the total is 8.4 days. “After 4 days” and “3 days before completion” fix different ends of the timeline.` },
      { id: 'alternate', title: 'Count alternate days as cycles', body: `A and B work on alternate days, with A starting. One two-day cycle completes $3 + 2 = 5$ units.

Seven full cycles take 14 days and complete 35 units. One unit remains. Day 15 belongs to A, who works 3 units a day, so only one third of the day is needed. The answer is $14\\tfrac13$ days.

If B starts, the seven cycles still finish 35 units, but day 15 belongs to B. B needs half a day for the last unit, giving 14.5 days. Never divide the total by the average rate without checking who works in the final part.` },
      { id: 'pipes', title: 'Treat an outlet as a negative rate', body: `Pipe P fills a tank in 10 hours and pipe Q empties it in 15 hours. Take capacity as 30 units. P adds 3 units an hour and Q removes 2. With both open from empty, the net rate is 1 unit an hour, so filling takes 30 hours.

**Try these:** (1) C takes 20 days and D takes 30 days. Time together? (2) They work together for 6 days. What fraction remains?

**Answers:** Take 60 units; the rates are 3 and 2. (1) $60 ÷ 5 = 12$ days. (2) In 6 days they do 30 units, so one half remains. Continue with [time and work lessons](/quant/time-work/).` },
    ],
    checklist: ['Choose a total divisible by every given time.', 'Write each rate with its sign.', 'Mark who works in each part of the timeline.', 'Check the last incomplete cycle separately.', 'Confirm that the answer has a sensible size.'],
    related: ['percentages-base-value-and-successive-change', 'maths-from-basics-for-competitive-exams'],
  },
  {
    slug: 'average-speed-and-relative-speed',
    title: 'Speed questions: average speed and relative speed without traps',
    description: 'Why average speed is not the simple mean, how relative speed works for trains and boats, with original worked examples and a self-check.',
    audience: 'Arithmetic learners', published: '2026-12-04',
    intro: 'Most speed errors come from using a formula outside its condition. Write distance, speed and time for each part of a journey, and say what is being measured from where. The examples are original study exercises.',
    sections: [
      { id: 'average', title: 'Divide total distance by total time', body: `A rider goes 120 km at 40 km/h and returns at 60 km/h. The times are 3 hours and 2 hours. Average speed is $240 ÷ 5 = 48$ km/h, not 50.

The slower leg lasts longer, so it carries more weight. For **equal distances** at speeds $a$ and $b$, the average is $2ab ÷ (a+b)$.

If the rider instead spends **equal time** at 40 and 60 km/h, say one hour each, the distance is 100 km in 2 hours, and the average is 50 km/h. Read which quantity is equal before choosing.` },
      { id: 'units', title: 'Convert units once, at the start', body: `One kilometre per hour is 1000 metres in 3600 seconds. So multiply km/h by $\\tfrac{5}{18}$ to get m/s, and multiply m/s by $\\tfrac{18}{5}$ to go back.

72 km/h is 20 m/s. 15 m/s is 54 km/h. A 200 m train at 72 km/h passes a pole in $200 ÷ 20 = 10$ seconds.

To cross a 300 m platform, the front of the train must travel the platform length plus its own length, $500$ m, taking 25 seconds.` },
      { id: 'relative', title: 'Add or subtract according to direction', body: `Two trains of length 150 m and 100 m run at 54 km/h and 36 km/h, which are 15 m/s and 10 m/s.

**Opposite directions:** the gap closes at $15 + 10 = 25$ m/s. The distance to clear is $150 + 100 = 250$ m, so they take 10 seconds.

**Same direction:** the faster train gains at $15 - 10 = 5$ m/s. The same 250 m now takes 50 seconds.

For a man sitting in one train who watches the other pass, only the length of the **other** train counts.` },
      { id: 'boats', title: 'Apply the same idea to a stream', body: `A boat covers 36 km downstream in 2 hours and 24 km upstream in 2 hours. Downstream speed is 18 km/h and upstream speed is 12 km/h.

Speed in still water is $(18+12) ÷ 2 = 15$ km/h. Stream speed is $(18-12) ÷ 2 = 3$ km/h.

**Try these:** (1) Equal distances at 30 and 45 km/h: average speed? (2) A 180 m train at 90 km/h passes a pole in how many seconds?

**Answers:** (1) $2 × 30 × 45 ÷ 75 = 36$ km/h. (2) 90 km/h is 25 m/s, so $180 ÷ 25 = 7.2$ seconds. Continue with [time, speed and distance](/quant/time-speed-distance/).` },
    ],
    checklist: ['Check whether distance or time is equal.', 'Convert units before calculating.', 'Add train lengths when one train clears another.', 'Add speeds in opposite directions only.', 'Keep still-water and stream speeds separate.'],
    related: ['time-and-work-lcm-method', 'percentages-base-value-and-successive-change'],
  },
  {
    slug: 'mixtures-and-alligation-explained',
    title: 'Mixtures and alligation: understand the weighted average first',
    description: 'See why the alligation cross works, when it applies, and how to handle repeated replacement, with original worked questions.',
    audience: 'Arithmetic learners', published: '2026-12-04',
    intro: 'Alligation is a compact way to write a weighted average. Knowing where it comes from tells you when it is safe to use. The prices and quantities below are invented for practice.',
    sections: [
      { id: 'why', title: 'Balance the amounts above and below the mean', body: `Rice at ₹40 a kg is mixed with rice at ₹55 a kg to give a cost of ₹46 a kg. Let the quantities be $x$ and $y$.

Each kg of the cheaper rice is ₹6 below the mean. Each kg of the dearer rice is ₹9 above it. The totals must balance: $6x = 9y$, so $x:y = 3:2$.

That is the cross: cheaper quantity to dearer quantity equals $(55-46):(46-40)$. Check with 3 kg and 2 kg: $(120 + 110) ÷ 5 = 46$.` },
      { id: 'when', title: 'Use it only on quantities that average by weight', body: `The method works for cost per kg, concentration by volume or mass, and average marks of two groups weighted by group size.

For speeds, the weights are **times**, not distances. Alligation on equal distances gives the wrong ratio. See [average speed](/study-guides/average-speed-and-relative-speed/).

When a mixture is sold at a profit, first find its cost price. If the mixture sells at ₹55.20 for a 20% profit, the cost is $55.20 ÷ 1.20 = 46$. Then apply the cross to cost prices.` },
      { id: 'water', title: 'Track the quantity that does not change', body: `A 60 L solution is 70% milk. How much water makes it 60% milk?

Water is added, so milk stays fixed at 42 L. For 42 L to be 60% of the total, the total is $42 ÷ 0.60 = 70$ L. Add 10 L of water.

Treating water as 0% milk gives the same result by alligation: old solution to water is $(60-0):(70-60) = 6:1$, and 60 L to 10 L matches.` },
      { id: 'replacement', title: 'Handle repeated replacement as multiplication', body: `A vessel has 50 L of pure milk. 10 L is removed and replaced with water, and this is done twice.

Each operation keeps $1 - \\tfrac{10}{50} = \\tfrac45$ of the milk present. After two operations the milk is $50 × (\\tfrac45)^2 = 32$ L, leaving 18 L of water. It is not $50 - 20 = 30$, because the second removal takes some water too.

**Try this:** In what ratio should 20% and 50% solutions be mixed to get 30%? **Answer:** $(50-30):(30-20) = 2:1$. Continue with [mixture and alligation](/quant/mixture-alligation/).` },
    ],
    checklist: ['Name the quantity being averaged and its weight.', 'Convert selling price to cost price first.', 'Fix the ingredient that is not added or removed.', 'Multiply the retained fraction for replacement.', 'Substitute the ratio back to check the mean.'],
    related: ['average-speed-and-relative-speed', 'percentages-base-value-and-successive-change'],
  },
  {
    slug: 'data-interpretation-estimation',
    title: 'Data interpretation: estimate first, calculate only as far as needed',
    description: 'Read a table, compare ratios, estimate percentage growth and avoid unit traps using one original data set with worked answers.',
    audience: 'DI and quantitative aptitude learners', published: '2026-12-04',
    intro: 'Data interpretation rewards reading before calculating. Check the units, see how far apart the options are, and choose the precision that separates them. The table below is invented for this lesson.',
    sections: [
      { id: 'read', title: 'Read headings, units and totals', body: `**Applications and selections (invented data)**

| Centre | Applications | Selected |
|---|---|---|
| North | 4,800 | 312 |
| South | 6,500 | 390 |
| East | 3,600 | 270 |
| West | 5,200 | 364 |

Total applications are 20,100 and total selected are 1,336. Before any question, notice that the largest number of selections need not mean the highest selection rate.` },
      { id: 'compare', title: 'Compare rates using easy benchmarks', body: `Start with 1% of each application count, then see how many times it fits into the selections.

- North: $312 ÷ 48 = 6.5\\%$
- South: $390 ÷ 65 = 6\\%$
- East: $270 ÷ 36 = 7.5\\%$
- West: $364 ÷ 52 = 7\\%$

East has the highest rate although South selects the most people.

The overall rate is $1336 ÷ 20100$, about 6.65%. It is not the simple average of the four rates, which is 6.75%, because centres differ in size.` },
      { id: 'estimate', title: 'Choose precision from the options', body: `Question: South applications are what percentage more than East applications?

The difference is 2,900 and the base is East, 3,600. $29 ÷ 36$ is a little above 0.80, about 80.6%. If options are 45%, 60%, 80% and 95%, estimation settles it. If they are 80.1%, 80.6% and 81.1%, divide fully.

The reverse question, how much **less** East is than South, uses base 6,500: $2900 ÷ 6500 ≈ 44.6\\%$.` },
      { id: 'check', title: 'Run a check before moving on', body: `**Try these:** (1) What is the ratio of North to West selections? (2) If West applications rise 25% and its selection rate stays 7%, how many are selected?

**Answers:** (1) $312:364 = 6:7$, after dividing both by 52. (2) Selections rise by the same 25%: $364 × 1.25 = 455$.

For a chart in thousands or lakhs, write the unit beside your result. For more sets, use [data interpretation practice](/quant/data-interpretation/) and revise percentage bases in [this guide](/study-guides/percentages-base-value-and-successive-change/).` },
    ],
    checklist: ['Read units and headings first.', 'Name the base of every percentage.', 'Do not average rates from groups of different size.', 'Match precision to the gap between options.', 'Check that the answer has the right direction.'],
    related: ['percentages-base-value-and-successive-change', 'negative-marking-when-to-guess'],
  },
  {
    slug: 'blood-relations-family-tree-method',
    title: 'Blood relations: build the family tree before you answer',
    description: 'Solve blood-relation questions by turning each statement into a small family tree, with worked examples, common traps and practice questions.',
    audience: 'Reasoning learners for SSC, railway and banking exams', published: '2026-12-04',
    intro: 'Blood-relation questions look like word puzzles, but they are bookkeeping. Each sentence adds one link to a family tree. Draw the link, then read the answer off the tree. Guessing from the sentence alone is how marks are lost.',
    sections: [
      { id: 'symbols', title: 'Use four symbols and one rule', body: `Write each person as a letter with a sign: **M** for male, **F** for female, and **?** when the sentence does not tell you.

- A vertical line goes from parent to child.
- A horizontal line joins brothers and sisters.
- An equals sign joins a married couple.
- Put one generation on one row, so you can see "grandfather" or "nephew" at a glance.

The rule is to use only what the sentence says. If a sentence says "B is the child of A", do not decide that B is a son. Mark B as **?** and move on. Exam convention treats the other parent of a person's child as the spouse, with no remarriage or step-relations.` },
      { id: 'phrases', title: 'Translate the tricky phrases first', body: `Most errors come from three kinds of phrases.

- **"Only daughter of my mother"** is a sister if the speaker is a man. The mother has one daughter, and the speaker is not her.
- **"Father's only son"** is the speaker's brother if the speaker is a woman. If the speaker is a man, it is the speaker.
- **"Mother's brother"** is a maternal uncle. **"Father's sister"** is a paternal aunt. The side of the family matters when the question asks for it.

Resolve the phrase into a plain relation on paper before you attach it to anyone else.` },
      { id: 'examples', title: 'Worked examples', body: `**Example 1.** Ravi, a man, points to another man and says, "His mother is the only daughter of my mother." How is the man related to Ravi?

The only daughter of Ravi's mother is Ravi's sister. She is the man's mother, so the man is her son. He is Ravi's **nephew**.

**Example 2.** A is B's brother. C is B's father. D is C's mother. How is A related to D?

C is the father of both A and B, since A is B's brother. D is C's mother, so D is the mother of A's father. A is D's **grandson**, and D is A's paternal grandmother.

**Example 3.** P is the father of Q. Q is the sister of R. R is the son of S. How is S related to P?

Q and R are siblings, so R is also P's child. R is the son of S, so S is the other parent of R. By exam convention S is P's **wife**.` },
      { id: 'practice', title: 'Run a check before moving on', body: `**Try these:**
1. A is the mother of B. B is the brother of C. C's father is D. How is D related to A?
2. Meera, a woman, points to a girl and says, "She is the daughter of my father's only son." How is the girl related to Meera?

**Answers:** (1) B and C are siblings, so D is also the father of B. A is the mother of B, so D is A's **husband**. (2) Meera's father's only son is her brother, since she is a woman. His daughter is Meera's **niece**.

If a question stays unclear after two attempts, mark it and move on. For more sets use the [blood relations lesson](/reasoning/blood-relations/) and note each wrong answer in your [error notebook](/study-guides/error-notebook-for-exam-preparation/).` },
    ],
    checklist: ['Draw the tree, never solve from the sentence alone.', 'Mark gender as unknown until the sentence says it.', 'Convert phrases like "only daughter of my mother" into a plain relation first.', 'Keep each generation on one row.', 'Re-read the question to see who the answer is about.'],
    related: ['error-notebook-for-exam-preparation', 'negative-marking-when-to-guess'],
  },
  {
    slug: 'direction-sense-right-angle-method',
    title: 'Direction sense: turns, net displacement and the 3-4-5 shortcut',
    description: 'Track facing direction after turns, find net displacement and distance from the start, and use common right-angled triples to avoid square roots.',
    audience: 'Reasoning learners for SSC, railway and banking exams', published: '2026-12-04',
    intro: 'Direction questions have two parts: which way someone faces after each turn, and how far they end up from the start. Handle them separately and both stay simple.',
    sections: [
      { id: 'turns', title: 'Track the facing direction with a compass', body: `Draw a small compass with North at the top. A **right turn** moves clockwise: North, East, South, West, then North again. A **left turn** moves anticlockwise: North, West, South, East.

Example: a person faces east and turns left, left, then right. East becomes North, then West, then North. The final facing direction is **North**.

Turn from the direction the person faces now, not from North. A left turn from facing south leads to East, not West.` },
      { id: 'net', title: 'Add opposite moves, then use Pythagoras', body: `Collapse the journey into two numbers: net movement along north-south and net movement along east-west. Subtract opposite moves from each other.

Example: 14 km north, 9 km east, 6 km south, 3 km west. North-south is 14 minus 6, which is 8 km north. East-west is 9 minus 3, which is 6 km east. The person is 8 km north and 6 km east of the start.

The straight-line distance is the hypotenuse: $\\sqrt{8^2 + 6^2} = \\sqrt{100} = 10$ km. The person is in the **north-east** of the starting point.` },
      { id: 'triples', title: 'Know the common right-angled triples', body: `Four triples cover most questions: **3-4-5**, **5-12-13**, **8-15-17** and **7-24-25**. Any multiple works too, such as 6-8-10 or 15-20-25.

- 8 km north and 6 km east: this is 3-4-5 doubled, so the distance is 10 km.
- 5 km west then 12 km south: this is 5-12-13, so the distance is 13 km.
- 15 km east then 20 km north: this is 3-4-5 times 5, so the distance is 25 km.

If your two numbers do not match a triple, compute the square root as usual. The triple is a shortcut, not a rule.` },
      { id: 'practice', title: 'Run a check before moving on', body: `**Try these:**
1. A person goes 24 km south and then 7 km west. How far is the person from the start?
2. A person goes 11 km east, 24 km north and 4 km west. How far from the start, and in which direction?

**Answers:** (1) 7-24-25, so **25 km**. (2) East-west is 11 minus 4, which is 7 km east. North is 24 km. This is 7-24-25, so the distance is **25 km**, to the **north-east**.

Shadow questions use one more fact: in the morning the sun is in the east, so a shadow falls to the west. In the evening it falls to the east. Practise more in the [direction and distance lesson](/reasoning/direction-distance/).` },
    ],
    checklist: ['Redraw the compass after every turn.', 'Turn from the current facing, not from North.', 'Subtract opposite moves before using Pythagoras.', 'Check for 3-4-5, 5-12-13, 8-15-17 and 7-24-25.', 'State the final direction relative to the starting point.'],
    related: ['blood-relations-family-tree-method', 'error-notebook-for-exam-preparation'],
  },
  {
    slug: 'subject-verb-agreement-error-spotting',
    title: 'Error spotting: subject-verb agreement rules that decide most questions',
    description: 'Learn the eight subject-verb agreement rules that appear most in error-spotting questions, each with a correct example and a practice set.',
    audience: 'English learners for SSC, railway and banking exams', published: '2026-12-04',
    intro: 'In many error-spotting questions the error is a verb that does not match its subject. Find the real subject first, check it against a small set of rules, and the error becomes easy to see.',
    sections: [
      { id: 'find', title: 'Find the real subject', body: `The subject is the noun that does the action. It is not always the noun next to the verb. Cross out any phrase that starts with *of*, *with*, *along with* or *as well as*, then check the verb against what remains.

- "The box of chocolates **is** on the table." The subject is *box*.
- "The teacher, along with the students, **is** coming." The subject is *teacher*.

A wrong version often puts a plural noun near the verb on purpose, such as "The quality of the apples **are** poor". The subject is *quality*, so the verb must be *is*.` },
      { id: 'rules', title: 'Eight rules to memorise', body: `1. **Each, every, either, neither** take a singular verb: "Each of the students **has** a book." "Neither of the answers **is** correct."
2. **One of the + plural noun** takes a singular verb: "One of my friends **is** a doctor."
3. **Two subjects joined by and** take a plural verb: "Ram and Shyam **are** friends." If the two make one idea, the verb is singular: "Bread and butter **is** my breakfast."
4. **Or, nor, either...or, neither...nor** make the verb agree with the nearer subject: "Neither the teacher nor the students **were** present."
5. **Collective nouns** such as *committee* or *team* take a singular verb when they act as one: "The committee **has** decided."
6. **News, mathematics, physics** look plural but take a singular verb: "The news **is** good."
7. **Many a + singular noun** takes a singular verb: "Many a student **has** failed."
8. **A number of** takes a plural verb, **the number of** takes a singular verb: "A number of students **have** applied." "The number of students **is** large."` },
      { id: 'method', title: 'A four-step method for the exam', body: `1. Read the sentence once and underline the verb.
2. Ask "who or what does this?" to find the subject. Ignore phrases that begin with *of* or *with*.
3. Decide if the subject is singular or plural, using the rules above.
4. If the verb disagrees, that part is the error. If every part agrees, check tense and articles before choosing "no error".

Do not choose "no error" only because the sentence sounds fine. Many wrong sentences sound natural in speech.` },
      { id: 'practice', title: 'Run a check before moving on', body: `**Find the error:**
1. The quality of the apples are poor.
2. Neither of the two candidates were selected.
3. A number of students has applied.
4. The news from the villages are alarming.

**Answers:** (1) *are* should be **is**, as the subject is *quality*. (2) *were* should be **was**, as *neither* is singular. (3) *has* should be **have**, as *a number of* takes a plural verb. (4) *are* should be **is**, as *news* is singular.

For timed sets, use the [error spotting lesson](/english/error-spotting/) and the [grammar essentials lesson](/english/grammar-essentials/).` },
    ],
    checklist: ['Underline the verb, then find its subject.', 'Cross out phrases beginning with of, with or along with.', 'Treat each, every, either and neither as singular.', 'With or and nor, agree with the nearer subject.', 'Choose "no error" only after checking tense and articles.'],
    related: ['english-for-competitive-exams-beginners', 'error-notebook-for-exam-preparation'],
  },
  {
    slug: 'fundamental-rights-articles-in-clusters',
    title: 'Polity: remember fundamental rights and duties as clusters, not a list',
    description: 'Learn the articles on fundamental rights, directive principles and fundamental duties in groups, with the amendments that changed them.',
    audience: 'General awareness learners for SSC, railway and banking exams', published: '2026-12-04',
    intro: 'Polity questions often ask for an article number or the amendment that changed a right. Single numbers are hard to hold, but ranges attached to a theme are easy. Learn the clusters first and the exceptions second.',
    sections: [
      { id: 'parts', title: 'Know where the topics sit', body: `The Constitution was adopted on 26 November 1949 and came into force on 26 January 1950. Three parts matter most for exams.

- **Part III**, Articles 12 to 35: Fundamental Rights.
- **Part IV**, Articles 36 to 51: Directive Principles of State Policy.
- **Part IV-A**, Article 51A: Fundamental Duties, added by the 42nd Amendment in 1976.

Rights are enforceable in court. Directive Principles guide the state but cannot be enforced in court. This difference is a common one-mark question.` },
      { id: 'clusters', title: 'Six clusters of fundamental rights', body: `Attach one theme to each range.

| Articles | Theme |
|---|---|
| 14 to 18 | Right to equality |
| 19 to 22 | Right to freedom |
| 23 and 24 | Right against exploitation |
| 25 to 28 | Right to freedom of religion |
| 29 and 30 | Cultural and educational rights |
| 32 | Right to constitutional remedies |

Inside the freedom cluster, Article 21 is the right to life and personal liberty. Article 32 lets a person go directly to the Supreme Court to enforce a fundamental right.` },
      { id: 'changes', title: 'Remember the amendments that changed the list', body: `Three changes are asked often.

- **Right to property** was a fundamental right. The 44th Amendment in 1978 removed it from Part III. It is now a legal right under **Article 300A**.
- **Article 21A**, the right to education for children aged 6 to 14, was added by the 86th Amendment in 2002.
- **Fundamental duties** started with 10 duties in 1976. The 86th Amendment in 2002 added an 11th, the duty of parents to provide opportunities for education to their children aged 6 to 14.

When a question asks "which amendment", link the theme to the number: property is 44th, education is 86th, duties is 42nd.` },
      { id: 'practice', title: 'Run a check before moving on', body: `**Try these:**
1. Under which Part of the Constitution are the Fundamental Duties placed?
2. Which article gives the right to move the Supreme Court directly for enforcing a fundamental right?
3. Which amendment removed the right to property from the list of fundamental rights?

**Answers:** (1) **Part IV-A**, Article 51A. (2) **Article 32**. (3) The **44th Amendment**, 1978.

Revise the cluster table once a week using [spaced revision](/study-guides/revision-without-forgetting/). For more questions, use the [polity lessons](/ga/polity/).` },
    ],
    checklist: ['Learn the six article ranges with one theme each.', 'Separate enforceable rights from non-enforceable principles.', 'Attach each amendment number to one theme.', 'Know that property is now Article 300A.', 'Revise the table weekly, not the night before.'],
    related: ['revision-without-forgetting', 'current-affairs-revision-method'],
  },
];

export const getStudyGuide = (slug: string) => STUDY_GUIDES.find((guide) => guide.slug === slug);
