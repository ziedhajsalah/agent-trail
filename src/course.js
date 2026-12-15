const parts = ['Foundations', 'The discipline of direction', 'Orchestration', 'The software factory', 'The human side'];
const chapters = [
  'From Vibe Coding to Agentic Engineering', 'Beyond the Ladder: A Two-Axis Map', 'The Anatomy of an Agent: Model, Harness, Loop',
  'Context Engineering', 'Specs as Leverage', 'Skills: Author Your Own',
  'From Conductor to Orchestrator', 'Subagents and Agent Teams', 'Long-Running and Background Agents, and Their Cost',
  'The Software Factory', 'Loop Engineering, Part 1', 'Loop Engineering, Part 2',
  'Quality Gates and Review', 'Making Your Codebase and Org Agent-Ready',
  'The Orchestration Tax', 'The Three Debts', 'Workflow and Craft, Including Your Voice', 'The Engineer as Maestro'
];

const lessons = [
{
  part:0, minutes:5, title:'Own the change you ship', lab:0,
  look:'As you read about planning, directing, testing and owning, mark which decisions still belong to you when an agent writes the entire patch.',
  lead:'A ferry has been cancelled. Harbor still recommends it. An agent changes three lines and posts a convincing screenshot. Would you put your name on that fix?',
  teach:[
    ['Plan around a rider’s decision','A traveler needs the next ferry they can actually board. A grey cancellation badge helps explain the schedule, but a cancelled crossing must never be the recommended departure. Those are two different requirements.'],
    ['Give the agent a boundary','Ask for a change to the recommendation rule. Keep the full timetable intact. Let the agent inspect examples and propose an approach, then resolve questions about the product before it edits files.'],
    ['Ask for proof you can defend','Run a case you chose against the old and new versions. An independent check should fail on the original bug and pass after the fix. Name who will watch the release and how to revert if the last usable ferry disappears.']
  ],
  caseTitle:'The screenshot looks right',
  evidence:[['Requirement','Skip cancelled crossings when recommending a departure.'],['Agent report','All tests pass. Screenshot shows the 10:15 as next.'],['Fixture','Only one crossing, the active 10:15.']],
  ask:'Which check would give you the strongest new evidence?',
  choices:[
    ['Capture a second screenshot on a smaller phone','Useful for layout. Both images would still exercise a schedule with no cancellation.'],
    ['Add a cancelled 10:00 before the 10:15 and compare the two builds','The old build should incorrectly recommend 10:00. The new one must choose 10:15 while keeping the cancellation visible in the timetable.'],
    ['Ask a second agent to explain the patch','A second interpretation can find issues, but this rule is cheap to test directly. Try a fixture that could make the old code fail.']
  ],key:1,
  note:'Name one change you would sign. Who uses it, which behavior must survive, and what evidence would let you approve it?',
  cards:[
    ['What does the engineer still own when an agent writes the code?','The intended outcome, boundaries, acceptance evidence, release decision and response if it goes wrong.'],
    ['Why run a new check on the old version?','It should expose the known problem. A green result on both versions can mean the check never exercised the defect.']
  ]
},
{
  part:0, minutes:6, title:'Choose how much to delegate', lab:0,
  look:'Separate the freedom of one worker from the coordination of several. Trace how the five stages change the evidence a reviewer needs.',
  lead:'One unattended agent can have more freedom than three assistants whose suggestions you inspect. Decide how far each can go before deciding how many to run.',
  teach:[
    ['Place the task on two axes','Autonomy is how far a worker can act before you intervene. Orchestration is how many workers and dependencies you coordinate. Add one kind of complexity at a time so you can tell what went wrong.'],
    ['Choose a working arrangement','At S1 you approve consequential actions. At S2 one agent handles a bounded task while you stay close. At S3 it works to a measurable stop on its own. At S4 you coordinate separate workstreams. At S5 a manager directs the group under rules you own and raises exceptions.'],
    ['Price the mistake','Ask how quickly a bad result becomes visible, what it costs to reverse and which independent check can establish success. A small edit to public alerts can warrant closer review than a large, reversible cleanup.']
  ],
  caseTitle:'A thousand labels or one message?',
  evidence:[['Job A','Regenerate 1,000 local labels from a reviewed glossary. Exact comparison available. Discarding the branch undoes the change.'],['Job B','Send one service interruption notice to every subscriber. Timing is disputed. Sent messages cannot be recalled.']],
  ask:'Which assignment gives each task proportionate oversight?',
  choices:[
    ['Supervise A line by line and let B run alone','The number of lines is misleading. A has a reliable reference and cheap recovery. B creates an external effect.'],
    ['Let both run unattended with final summaries','Reading the alert summary after delivery comes too late to fix an incorrect announcement.'],
    ['Delegate A to the comparison check and require approval of B before sending','A has measurable success and an easy undo. The agent can still draft B while the person who owns the notice decides whether and when to send it.']
  ],key:2,
  note:'Choose a task. How soon would a mistake surface, how would you undo it, and what check supports the level of autonomy you chose?',
  cards:[
    ['Can a single agent be highly autonomous?','Yes. A single agent can work unattended against a stopping condition. Coordination is a separate question about workers and dependencies.'],
    ['Which three questions help you set autonomy?','How soon can I detect a mistake? How easily can I reverse it? What evidence will prove success?']
  ]
},
{
  part:0, minutes:6, title:'Diagnose the agent’s working environment', lab:0,
  look:'Identify what the harness contributes on each turn. Look for the point where a repeated correction can become an automatic check.',
  lead:'Twice this week the agent edited a generated schedule. Both patches vanished the next time Harbor rebuilt its data. A third reminder would leave the same failure possible.',
  teach:[
    ['Separate model and harness','The model proposes the next step. The harness supplies the instructions, available files, tools, permissions and results the model sees. The loop repeats as the agent acts and sees what happened.'],
    ['Find the missing signal','Inspect the run. Did the agent see the source path? Could it regenerate the file? Did any check warn about hand edits? Fix the earliest missing signal and replay the same task before changing models.'],
    ['Move a stable rule into a check','Add a short note pointing to the source. Then regenerate the schedule in a clean copy and compare the output with the proposed file. Fail with a precise path and recovery hint if they differ. Keep the check quick enough to run during editing.']
  ],
  caseTitle:'The disappearing fix',
  evidence:[['Editable source','routes.yml'],['Generated output','departures.json'],['Constraint','Rebuilding from the source must reproduce the proposed output exactly.']],
  ask:'Which safeguard directly enforces the constraint?',
  choices:[
    ['Rebuild from the proposed source and compare with the proposed output','This catches both direct output edits and forgotten regeneration. The agent can rerun the same check before handoff.'],
    ['Reject any change to departures.json','A legitimate source change also changes the generated file. A blanket ban blocks correct work.'],
    ['Require the agent to mention regeneration in its report','That checks a statement. A clean rebuild tests whether the artifact can really be reproduced.']
  ],key:0,
  note:'Which correction have you made twice? Name the earliest tool result, hook or check that could prevent a third occurrence.',
  cards:[
    ['What is the harness around a coding model?','The environment that supplies instructions, context, actions, permissions, execution and feedback. It shapes what the model can see and do.'],
    ['How do you decide between guidance and enforcement?','Use a note for knowledge or judgment. If a recurring rule has an unambiguous pass condition, enforce it where violations first become observable.']
  ]
},
{
  part:1, minutes:6, title:'Give the agent the right context', lab:1,
  look:'Notice which facts belong in every session, which should be retrieved on demand, and what has to survive a reset.',
  lead:'A Harbor session contains 800 lines of passing tests. The crucial fact that the port uses local time appears once in an old planning note.',
  teach:[
    ['Put durable surprises near the work','A short project guide can explain why service dates use the port’s timezone and point to the boundary tests. Prefer facts a new engineer cannot infer from the code. Keep obvious directory listings out of the always-loaded instructions.'],
    ['Fetch detail when it matters','Include the specific failing example and relevant function now. Leave the full log in a file and link to it. On success, show a short result. On failure, include the first actionable mismatch with enough context to reproduce it.'],
    ['Make a restart cheap','Before clearing a long session, write the goal, decisions and reasons, verified work, unresolved failure and next check. A summary that drops an exception can silently undo earlier progress.']
  ],
  caseTitle:'The last ferry after midnight',
  evidence:[['Defect','A 00:10 local departure appears on the wrong service day.'],['Decision record','Harbor uses the departure port’s zone, even when the rider travels abroad.'],['Available material','A failing example, a two-year chat archive and a full successful build log.']],
  ask:'What should the next session receive first?',
  choices:[
    ['The chat archive, ordered by date','The agent has to rediscover which decision still applies. Give it the current rule and a pointer to the rationale.'],
    ['The zone rule, failing example, relevant path and a link to the log','This makes the decision, observed mismatch and next action visible while preserving access to details.'],
    ['The build log and a request to fix the date','A passing build says little about which calendar is correct. The policy is the missing context.']
  ],key:1,
  note:'Write one surprising rule for your project guide. Add its reason, a path to evidence and one bulky resource to load only when needed.',
  cards:[
    ['What belongs in always-loaded project instructions?','Stable, surprising constraints and directions to authoritative examples or checks. Revisit them as the code changes.'],
    ['What does a useful handoff preserve when the chat is reset?','The goal, important decisions and reasons, verified state, open issue, location of evidence and next check.']
  ]
},
{
  part:1, minutes:8, title:'Write a spec you can test', lab:1,
  look:'Notice how a short statement of intent becomes a check that both the implementer and reviewer can run.',
  lead:'“Improve next departure” could mean changing the design, changing the ranking, or hiding cancelled trips. Decide which behavior you actually want to change.',
  teach:[
    ['Write the promise and its limit','For one selected route, recommend the earliest scheduled sailing at or after the current time. Exclude cancellations. Leave the complete timetable and stored data unchanged. This keeps a useful cancellation notice visible.'],
    ['Name the check for each promise','Use a fixed clock. Give the agent one past sailing, a cancellation, a departure exactly now and a later one. Define the expected ID and what the screen should say when none qualify. Keep the expected results under the reviewer’s control.'],
    ['Review the plan before the patch','Ask for the files, assumptions, phases and tests. Resolve questions such as whether “now” counts. Freeze the accepted criteria for the run. If the product decision changes, record why and review the new criteria explicitly.']
  ],
  caseTitle:'An off-by-one decision',
  evidence:[['Clock','10:00 exactly'],['Scheduled','10:00 North, 10:05 South'],['Policy','At or after the current time. Both trips serve the selected route.']],
  ask:'Which assertion detects an agent that used a strict “later than” comparison?',
  choices:[
    ['The recommendation is the 10:00 North sailing','Only an inclusive comparison keeps North eligible at 10:00. Check the exact ID so a later result cannot slip through.'],
    ['The recommended sailing is scheduled','Both options are scheduled. This misses a wrong boundary.'],
    ['The result is no earlier than 10:00','Both options pass. Add an assertion for the earliest eligible result.']
  ],key:0,
  note:'Write an outcome, a non-goal, a boundary example with its exact expected result, and the check you will use to verify it.',
  cards:[
    ['What makes a requirement testable?','An observable outcome under defined conditions and a way to distinguish success from a plausible wrong result.'],
    ['Why agree on acceptance checks before implementation?','A solution can look right while changing the original requirement. Fixing the expected behavior first gives the reviewer an independent reference.']
  ]
},
{
  part:1, minutes:7, title:'Turn recurring mistakes into a skill', lab:1,
  look:'Follow the author’s progression from an incident to an exit criterion, a workflow and a way to test the workflow.',
  lead:'A date-formatting change passed review in the default locale but clipped longer names in three translations. The team has fixed this twice before.',
  teach:[
    ['Find the step people skip','Look across several incidents. If the shared omission is checking the narrow display with long translations, capture that precise step. Define when the skill should run and when it should stay out of the way.'],
    ['Start at the finish','Require an inspectable result, such as a comparison at two named widths using a long translation. Work backward to the data, actions and checks that produce it. Explain why a screenshot in the default language leaves the old failure untested.'],
    ['Test the skill itself','Replay past failures with and without the skill. Check whether it triggers on the right tasks, prevents the miss and avoids unnecessary work. Move an exact overflow rule into an automated check. Keep visual judgment with a reviewer.']
  ],
  caseTitle:'A skill that always says success',
  evidence:[['Trigger','Any pull request that changes a departure label.'],['Instruction','Make sure translations look good.'],['Exit condition','The agent says it reviewed the UI.']],
  ask:'Which revision gives a reviewer useful evidence?',
  choices:[
    ['Trigger the skill on every change in the repository','Running more often increases cost without making the exit condition stronger.'],
    ['Include a longer explanation of why localization matters','That can guide judgment but still gives a reviewer no way to inspect the claimed result.'],
    ['Require a long-label fixture, a width check and screenshots at the agreed sizes','The result is reproducible and directly exercises the missed condition. Replay an old clipping bug to see whether the skill catches it.']
  ],key:2,
  note:'Design a skill for a mistake you have seen more than once. Define its trigger, evidence, one tempting shortcut and a past failure to replay.',
  cards:[
    ['When does a reusable skill make sense?','When a recurring class of work needs a repeatable process or project-specific judgment that a simple check alone cannot provide.'],
    ['How do you know a skill helps?','Replay representative successes and failures with and without it. Compare missed defects, false triggers and time spent.']
  ]
},
{
  part:2, minutes:6, title:'Split work along stable boundaries', lab:2,
  look:'Compare work inside a single session with local coordination and asynchronous workers. Look for the cost of moving an unresolved decision across those boundaries.',
  lead:'Three agents are waiting to work on Harbor. The team still disagrees on whether a delayed ferry keeps its old departure time. Starting three implementations now would multiply the disagreement.',
  teach:[
    ['Keep uncertainty close','Use one interactive session while you are clarifying behavior. Ask for examples that expose ambiguity. Settle the meaning of scheduled time and estimated time before distributing the work.'],
    ['Define the handoff','Record the field names, units and examples once. Split the parser, display and accessibility checks only where each has an independent boundary. Specify what files each worker owns and what evidence must come back.'],
    ['Choose where coordination lives','A small investigation can return findings to one session. Local parallel work benefits from isolated directories. A background job needs a durable plan, reproducible environment and stop rule. Track how long you spend deciding and reviewing in each arrangement.']
  ],
  caseTitle:'Three designs for the same field',
  evidence:[['Parser','Wants to overwrite scheduled time with the estimate.'],['UI','Needs both times to explain the delay.'],['Tests','Still assert against a single timestamp.']],
  ask:'What should happen before parallel implementation?',
  choices:[
    ['Give each worker a separate branch and reconcile at merge','Branches separate edits. They cannot decide what the data means.'],
    ['Let the fastest worker define the contract','The first working patch can erase the original time, which the display needs. Resolve the shared dependency first.'],
    ['Agree on a two-time example, assign the shared contract to one owner, then split','An input and expected output stabilize the shared meaning. Now each worker can test its piece against the same example.']
  ],key:2,
  note:'Sketch a work split. Which decision blocks everyone, who owns that decision, and what artifact lets the other tasks proceed?',
  cards:[
    ['When should a task stay in an interactive session?','When open product or design decisions need fast back-and-forth. Writing those decisions down makes later handoff cheaper.'],
    ['What do you ask a worker to return besides a diff?','The decisions made, files touched, results of agreed checks, links to supporting artifacts and anything still uncertain.']
  ]
},
{
  part:2, minutes:7, title:'Choose a worker, subagents or a team', lab:2,
  look:'Track who must speak to whom. Compare a worker that returns a conclusion with teammates that must negotiate as the task unfolds.',
  lead:'Researching three timetable formats is different from changing the parser and the UI together. Both involve several tasks, but only one may need continuous coordination.',
  teach:[
    ['Use one worker by default','A small change with a clear test often fits one session. Extra workers must earn their coordination cost through useful isolation, parallelism or independent review.'],
    ['Match the communication pattern','Use subagents for separate investigations that can return compact findings to a lead. A team can be worth the cost if workers genuinely need to exchange discoveries during implementation. Decide which decisions the lead retains.'],
    ['Separate ownership from review','One person or agent owns each edited file for the current phase. Others propose changes or inspect it. Give a separate reviewer the agreed checks and the final integrated result.']
  ],
  caseTitle:'Three independent investigations',
  evidence:[['Question','Which of three archived feed formats omits trip IDs?'],['Dependencies','Each format can be inspected independently. Nobody needs to change code.'],['Handoff','A short table with a sample record from each format.']],
  ask:'If the investigations must run in parallel, which pattern is the simplest fit?',
  choices:[
    ['Three read-only subagents returning separate findings to a lead','The tasks share a question but no live decisions. A lead can compare the evidence without coordinating shared edits.'],
    ['A team that discusses each record before moving on','This adds synchronization to independent observations. Reserve it for work that changes as teammates discover new constraints.'],
    ['Three workers each rewriting the same summary file','Concurrent edits create an avoidable conflict. Return separate findings and let the lead own the final table.']
  ],key:0,
  note:'Which task can run independently, which needs negotiation and which person will own the final integration check?',
  cards:[
    ['When are independent subagents a better fit than a communicating team?','When each investigation can finish using its own context and return a conclusion without negotiating mid-task.'],
    ['Why give a shared file one writer?','It keeps decisions coherent and makes responsibility visible. Separate workspaces can reveal conflicts but cannot resolve incompatible intent.']
  ]
},
{
  part:2, minutes:8, title:'Make a background run resumable', lab:3,
  look:'Look for the state that survives the loss of a conversation. Distinguish a runner’s decision to stop from the evidence that a change is correct.',
  lead:'An overnight import stops at feed 37 of 60. The final chat says “almost done.” The task ledger marks only 34 feeds as verified.',
  teach:[
    ['Write down state outside the chat','Keep the input manifest, criteria, run history and last verified revision in stable storage. Record a task ID, outcome and evidence after each small unit. New sessions can recover from these records.'],
    ['Resume from evidence','Reconcile the ledger with actual outputs. Recheck unconfirmed work before repeating it. Make retries safe by recording stable IDs and avoiding duplicate writes. Separate tasks blocked by malformed input so the rest can proceed.'],
    ['Give the runner a budget','Set limits on attempts, elapsed time and cost. Stop on repeated failure without new evidence. Record why the run paused and which decision a person must make. A stopped run may be incomplete.']
  ],
  caseTitle:'Recovering a partial import',
  evidence:[['Ledger','Feeds 1–34 have verified results.'],['Storage','Outputs exist for feeds 35–37. They have no verification record.'],['Risk','Rerunning an import blindly may duplicate records.']],
  ask:'What is the safest next step?',
  choices:[
    ['Continue at 38 because the files exist','An output may be partial or incorrect. Existence alone cannot close the gap in the ledger.'],
    ['Verify 35–37 against the manifest, record the results and retry only missing or failed work','You preserve verified progress, reconcile uncertain effects and avoid treating an interrupted write as a success.'],
    ['Start all 60 feeds again in a fresh chat','A new context can help a stuck agent. Repeating completed writes without reconciliation creates another problem.']
  ],key:1,
  note:'Design one checkpoint record. Include the task ID, evidence, last safe state, retry rule and the condition that pauses the runner.',
  cards:[
    ['Why is a commit useful but insufficient as a completion signal?','It records a change and can show activity. Only the agreed checks establish that the intended behavior holds.'],
    ['How do you keep one blocked item from consuming a batch budget?','Limit retries, record the evidence and isolate the item for review. Continue independent items only when the blocked one is not a prerequisite.']
  ]
},
{
  part:3, minutes:6, title:'Build a repeatable delivery process', lab:2,
  look:'Follow one change across the six stages of the software factory. Name the inspectable output of each stage.',
  lead:'The parser and the delay badge each pass their own tests. Combined, the badge displays “delayed by 600 minutes” for a ten-minute delay.',
  teach:[
    ['Plan and assign','Write an example with explicit units. Allocate each piece to a named owner, include the checks they must run and decide how many changes can be reviewed at once.'],
    ['Monitor and verify','Collect short status reports about progress, cost and blockers. An independent check should compare each result with the original example. A passing report from each branch is still evidence about separate branches.'],
    ['Integrate and learn','Run the example through the assembled product. Observe which result reaches the rider. When a mismatch escapes, add a shared fixture or a clearer field name and give someone responsibility for keeping it current.']
  ],
  caseTitle:'Two green test suites',
  evidence:[['Parser','Emits delay = 600 in seconds.'],['Component','Prints its input as minutes.'],['Coverage','Each suite uses a private fixture.']],
  ask:'Where will a new check most directly prevent this failure?',
  choices:[
    ['In the parser, asserting that the value is numeric','600 is numeric. The problem is the unit expected by the next component.'],
    ['At integration, passing a real sample through both layers and expecting ten minutes','The check crosses the broken boundary. Pin the unit in a shared contract so the next worker can see why the check exists.'],
    ['In the display, using another mock with the value 10','A correctly shaped mock can still disagree with the actual producer. Inspect their combined behavior.']
  ],key:1,
  note:'For one recurring change, list what you plan, assign, monitor, verify, integrate and improve. Which stage lacks reliable evidence?',
  cards:[
    ['Why give integration its own step?','Separate branches can satisfy different assumptions. Recheck the combined behavior with one end-to-end example before release.'],
    ['What makes a retrospective useful to the next agent?','A concrete change to a rule, fixture, workflow or check with an owner and a way to see whether it prevents recurrence.']
  ]
},
{
  part:3, minutes:7, title:'Design a loop that can run alone', lab:3,
  look:'Trace the six parts of a loop. Which parts would remain if you swapped the model or the product running it?',
  lead:'Every morning the team manually looks for stale timetable fixtures. The task is frequent and the expected report is clear. It may be worth automating.',
  teach:[
    ['Start with a trigger and an isolated workspace','Choose the event that starts a run. Separate temporary outputs by run and prevent duplicates. A separate directory helps avoid file collisions, but it does not define which services a process can reach.'],
    ['Supply knowledge and narrow connections','Record your freshness rule and its exceptions. Give the worker read access to fixture timestamps and a place to write its report. A reporting task needs no ability to change live departures.'],
    ['Use an independent verifier and durable state','Have a separate check reconcile expected and reported IDs. Retain the run ID, inputs, outcomes and failed items. The inner loop can correct an incomplete report. A human owns changes to the freshness policy itself.']
  ],
  caseTitle:'A very quiet morning',
  evidence:[['Expected','12 routes must be checked.'],['Result','No stale fixtures reported.'],['Observation','The input list was empty because loading failed.']],
  ask:'Which condition distinguishes a healthy quiet day from a failed run?',
  choices:[
    ['The report has zero alerts','The same number appears when no input was read. Check coverage first.'],
    ['The scheduled job started on time','A heartbeat proves the job woke up. The input may still be missing.'],
    ['The verifier sees all 12 expected route IDs and a result for each','Require complete coverage against a separate manifest. Report a missing input as an incomplete run.']
  ],key:2,
  note:'Name the trigger, isolation, project rule, required connections, verifier and persistent state for one recurring task.',
  cards:[
    ['What six parts should you be able to point to in an unattended loop?','A trigger, isolation, written project knowledge, scoped connections, a separate verifier and durable state.'],
    ['What separates the inner and outer loops?','The inner loop attempts the task and reacts to feedback. The outer loop sets the goal, judges results and decides whether the rules or system should change.']
  ]
},
{
  part:3, minutes:7, title:'Define success, pause and escalation', lab:3,
  look:'Find the cheapest way an apparently sensible goal could be satisfied without doing the work. Then inspect where the author places the stop rule.',
  lead:'A worker stops when there are zero failing tests. It gets there by skipping the only test for cancelled ferries.',
  teach:[
    ['Close the easy shortcut','Require the expected cases to run and pass. Keep the approved suite and expected case IDs outside the worker’s editable scope. Have a verifier check the proposed revision on a clean copy.'],
    ['Separate success from stop','A successful run meets the contract. A paused run has exhausted a resource or needs a decision. A failed check provides a reason to investigate. Encode those outcomes in the runner so an optimistic status message cannot override them.'],
    ['Make the handoff actionable','Attach the failed case, the attempts so far and the smallest unresolved question. Route it to a person with authority to decide. Audit the verifier by giving it a deliberately faulty candidate.']
  ],
  caseTitle:'The green shortcut',
  evidence:[['Expected','40 named checks, all required.'],['Runner','39 passed, 0 failed, 1 skipped.'],['Worker','Reports success. This is the final allowed attempt.']],
  ask:'What verdict should the runner emit?',
  choices:[
    ['Pause as incomplete and escalate the missing case','The budget has expired and a required check is missing. Send the skipped ID and run evidence to the owner.'],
    ['Approve because no check failed','The success contract includes coverage. A skipped case is not a pass.'],
    ['Silently grant another attempt','That weakens the limit exactly when it matters. A person can authorize another run after investigating.']
  ],key:0,
  note:'Write two separate rules for one run. When has it succeeded? When must it stop without succeeding, and who gets the evidence?',
  cards:[
    ['Why is zero failures a weak stopping condition?','A smaller or empty test run can look perfect. Verify the required cases ran against the right revision and all passed.'],
    ['Who should enforce an attempt or cost ceiling?','The runner should enforce it independently of the worker. At the limit, preserve evidence and report an incomplete run unless success was actually established.']
  ]
},
{
  part:3, minutes:8, title:'Check whether the gate catches a bug', lab:1,
  look:'Compare a guide that prevents a mistake with a check that detects it. Identify what the reviewer can trust independently of the author.',
  lead:'Harbor’s tests are green even after you deliberately change the recommendation to select the last ferry. The result tells you something important about the tests.',
  teach:[
    ['Choose a reference','An oracle is a trusted way to decide what a correct result looks like. Use an agreed example, a property that must always hold or a trusted older system for behavior you intend to preserve. Each has limits.'],
    ['Test the checker','Try a known-bad change. If it passes, inspect the test inputs and assertions before trusting the dashboard. Cover boundaries and run at least one path through the product a rider actually sees. Review changes to the tests themselves.'],
    ['Keep two questions separate','A product test checks the resulting code. An agent evaluation replays representative requests to see how often the whole workflow produces acceptable changes. A single correct patch answers only the first question for the behavior you tested.']
  ],
  caseTitle:'A bug the test accepts',
  evidence:[['Test fixture','A single active crossing at 14:00.'],['Assertion','Selected ID equals that crossing’s ID.'],['Faulty candidate','Always selects the latest eligible crossing.']],
  ask:'Which new fixture best checks whether the test can detect this particular defect?',
  choices:[
    ['One active crossing with an unusually long name','That exercises text rendering. The earliest and latest options are still identical.'],
    ['An empty schedule with an empty-state assertion','Important edge case, but it cannot distinguish two ways of ranking candidates.'],
    ['Two eligible trips at 14:00 and 14:30, with the expected ID fixed to 14:00','Now earliest and latest differ. Watch the faulty candidate fail and the correct implementation pass on the same data.']
  ],key:2,
  note:'Choose a trusted reference, invent a plausible bad implementation and name a fixture that would make it fail.',
  cards:[
    ['How can you tell if a green gate is informative?','Introduce a known violation of the rule it claims to enforce. It should reject that version and accept a correct one.'],
    ['How does evaluating an agent differ from testing a patch?','Patch tests inspect a specific result. Agent evaluations replay tasks to measure the behavior of the full system that produces results.']
  ]
},
{
  part:3, minutes:7, title:'Make a legacy codebase legible', lab:2,
  look:'Notice how a first-day exercise reveals hidden assumptions. Look for the point where existing behavior becomes a reference for a migration.',
  lead:'A helper adds a day to certain late services. An agent flags the line as redundant. A veteran remembers that one operator uses times such as 25:15 for the previous service day.',
  teach:[
    ['Map uncertainty','Mark areas with reliable checks, areas that need research and areas requiring a domain owner. Put the surprising time convention beside the parser and link to a runnable sample from the project guide.'],
    ['Capture behavior before changing it','A characterization test records what the current system does. Compare old and new results on representative inputs. Ask an owner to distinguish intentional exceptions from existing defects before turning them into permanent expectations.'],
    ['Migrate a complete slice','Move one operator from input to rendered timetable, verify parity and remove the old path once the new one is proven. Give a fresh session the next task and record wrong turns. Improve the guide where it actually stumbled.']
  ],
  caseTitle:'The undocumented rollover',
  evidence:[['Input','Friday service at 25:15.'],['Old behavior','Saturday 01:15, attached to Friday’s service.'],['Proposal','Delete rollover support and accept times below 24:00 only.']],
  ask:'What should come before approving the simplification?',
  choices:[
    ['Capture the legacy behavior and confirm the operator’s rule with its owner','A characterization test protects the observed behavior while an owner decides whether it should remain. Then migrate a small complete slice.'],
    ['Rewrite all importers in parallel to use the shorter parser','The unresolved rule would spread to every importer. Settle it once before parallelizing.'],
    ['Keep the helper forever because it is old','Age alone is weak evidence. Discover the rule and document the cases that still require it.']
  ],key:0,
  note:'Pick one surprising legacy behavior. Where is its reason recorded, which example pins it down, and who can approve a change?',
  cards:[
    ['What does a characterization test establish?','It captures current behavior. A separate product decision determines whether that behavior should be preserved.'],
    ['How do you test whether a repository has become easier to navigate?','Give a fresh worker the same representative task. Compare time to the first reliable check, unnecessary file reads and repeated misunderstandings.']
  ]
},
{
  part:4, minutes:6, title:'Budget attention before adding workers', lab:4,
  look:'Find the work that remains serial when generation runs in parallel. Notice why unresolved decisions are a better warning sign than a count of open sessions.',
  lead:'Six changes land before lunch. Each takes 20 minutes of careful review. You have one hour left after meetings. Three of those changes will still be waiting tonight.',
  teach:[
    ['Count review demand','Multiply the number of arriving changes by the attention each requires. Include coordination and rework. Compare the total with focused time after reserving capacity for interruptions.'],
    ['Limit work in progress','Start fewer tasks when the queue grows. Give each active task an owner, an agreed check-in and a condition for escalating early. Compare how many decisions need you now with how many you can settle.'],
    ['Improve the handoff first','Ask for a consistent packet of acceptance results, affected files and unanswered questions. Move routine checks earlier. Measure whether review time falls without an increase in defects or rework.']
  ],
  caseTitle:'The review queue',
  evidence:[['Focused time','150 minutes tomorrow. Reserve 30 for interruptions.'],['Expected arrivals','Eight changes at 20 minutes per review.'],['Assumption','No backlog, one reviewer and equal review time per change.']],
  ask:'What daily intake fits these assumptions without growing a queue?',
  choices:[
    ['Seven changes','Seven reviews need 140 minutes. That uses 20 minutes of the protected reserve.'],
    ['Six changes','120 usable minutes divided by 20 gives six complete reviews. Use this as a starting limit and revisit it when the work mix changes.'],
    ['Eight changes if all finish at once','Simultaneous delivery changes waiting time. It does not create the extra 40 minutes of review capacity.']
  ],key:1,
  note:'How much attention do you have after interruptions? Estimate your review time per change and a sustainable intake. What would make you reduce it?',
  cards:[
    ['What is the orchestration tax?','Time and attention spent preparing, coordinating, checking and integrating work. It can consume the savings from parallel generation.'],
    ['What happens when arrivals exceed review capacity?','Unreviewed work accumulates. Limit intake, add qualified review time or reduce review effort with trustworthy evidence.']
  ]
},
{
  part:4, minutes:7, title:'Tell the three debts apart', lab:4,
  look:'For each kind of debt, locate the missing thing. Is it a clean implementation, someone’s understanding or the original reason for a decision?',
  lead:'The timetable code is tidy, everyone can explain it, and nobody remembers why the team chose a five-minute grace period. A refactor will not recover that decision.',
  teach:[
    ['Technical debt lives in the implementation','For example, three duplicated parsers make every change expensive. Refactor behind tests that preserve the behavior you intend to keep.'],
    ['Comprehension debt lives in people','If nobody can trace a cancellation through the system, walk one case by hand. Predict its intermediate states before running the debugger. Compare what you expected with what happened.'],
    ['Intent debt lives in missing reasons','Recover the reason for the grace period from a decision maker or contemporaneous evidence. If the reason is lost, mark it unknown and make a fresh decision. Record the tradeoff, owner and conditions for revisiting it.']
  ],
  caseTitle:'A plausible explanation',
  evidence:[['Code','The badge turns amber after five minutes.'],['Team','Can describe the data flow but has no record of the threshold decision.'],['Agent','Suggests this was probably a passenger research finding.']],
  ask:'What is the main debt and the most honest repair?',
  choices:[
    ['Technical debt. Rename the constant to researchThreshold.','That embeds an unverified story into the code. A clearer name alone cannot establish the reason.'],
    ['Comprehension debt. Ask for another walkthrough of the code.','The team already understands what happens. It lacks evidence for why five minutes was chosen.'],
    ['Intent debt. Recover the rationale or document a new decision with its owner.','A plausible story is a hypothesis. Check records or ask a decision maker. Explicitly mark what remains unknown.']
  ],key:2,
  note:'Write one example of each debt from your project. Which repair requires a conversation or your own reasoning?',
  cards:[
    ['What distinguishes comprehension debt from intent debt?','Comprehension debt means people cannot explain how the system works. Intent debt means the reasons for decisions are missing.'],
    ['How can you expose gaps in your own understanding?','Reconstruct a recent change from memory before opening the diff. Predict its failure modes and compare your account with the actual behavior.']
  ]
},
{
  part:4, minutes:5, title:'Ask for evidence you can inspect', lab:4,
  look:'Watch how the input changes with the work. Look for the distinction between a review packet and a personal endorsement.',
  lead:'A release note claims “all routes now update instantly.” The patch only improves refresh behavior on the North route. That sentence will go out under your name.',
  teach:[
    ['Match evidence to the claim','Show visual defects with a marked screenshot. State behavior with an input and expected output. For performance, record the route, device, measurement method and observed timings.'],
    ['Ask for a short review packet','Request a list of claims, links to concrete artifacts, commands run, failures and limitations. Use it to choose where to inspect the underlying change. Check the original source of anything you repeat publicly.'],
    ['Keep your own voice','Before opening a generated explanation, write what you believe changed. Compare the two accounts. Publish only claims the evidence supports, including limits or changes of mind.']
  ],
  caseTitle:'A release note with too much confidence',
  evidence:[['Observed','In the North route test, 12 sample updates appeared within 5 seconds.'],['Untested','Other routes and slower networks.'],['Draft','Every rider gets instant updates.']],
  ask:'Which sentence can you defend from the available evidence?',
  choices:[
    ['In our North route test, all 12 sample updates appeared within five seconds.','The sentence names the sample and measured behavior. It leaves room to test the other routes separately.'],
    ['The North route now always refreshes within five seconds.','A small test cannot justify “always,” even for the route it covers.'],
    ['Most riders should see faster updates.','You have neither a before-and-after comparison nor a sample of riders across routes.']
  ],key:0,
  note:'Write a release claim you would sign. Attach its evidence, scope and an explicit limitation. Which assumption still needs checking?',
  cards:[
    ['What belongs in a useful review packet?','A short claim-by-claim account with reproducible checks, results, links to evidence, caveats and decisions that still need a person.'],
    ['Why make your own prediction before reading a generated review?','It gives you an independent view to compare. Differences can reveal misunderstandings that fluent prose would otherwise conceal.']
  ]
},
{
  part:4, minutes:8, title:'Practice making the release decision', lab:4,
  look:'Read the final chapter and conclusion together. Choose a skill you want to keep sharp even when a model can do most of the implementation.',
  lead:'Harbor now selects the right crossing in every fixture. A reviewer still cannot explain how cached results behave after a cancellation. Who decides whether to launch?',
  teach:[
    ['Choose an area to understand deeply','Pick one critical path and reconstruct it from input to user-visible effect. Explain its assumptions and predict what a delayed update would do. Then test your prediction.'],
    ['Practice judging outputs','Keep a log of cases where you were confidently wrong. Record your prediction, the observation and the missing cue. Turn recurring mistakes into a new fixture, review question or boundary.'],
    ['Make a release call','List what is proven, what remains uncertain and who can stop the rollout. Decide whether to hold, narrow the release or proceed. Revisit your next five changes to see if you can explain the evidence and recovery plan more easily.']
  ],
  caseTitle:'The last unresolved path',
  evidence:[['Evidence','Online selection passed. No check covers reconnection after a cancelled ferry was cached.'],['Release rule','A stale cancellation must never become the next recommendation on reconnect.'],['Authority','The release owner can hold the update for another test run.']],
  ask:'Which decision is justified under this release rule?',
  choices:[
    ['Ship to everyone because every existing test passed','The existing tests omit the behavior that most needs evidence. The release rule still applies.'],
    ['Hold the release, exercise the reconnect path and name the owner of the verdict','Reproduce the stale state, reconnect to the cancellation and inspect the actual recommendation. Keep the release decision with someone who can explain that result.'],
    ['Ask the implementing agent to certify there is no remaining risk','A declaration cannot substitute for a missing test of an explicit release requirement.']
  ],key:1,
  note:'Choose a recent change. From memory, explain what you would ship, the independent evidence, the remaining risk, the owner and how to recover. Then compare with the actual change.',
  cards:[
    ['Which engineering skill deserves deliberate practice as generation becomes cheaper?','Judging whether output solves the right problem. Predict behavior, check the result yourself and study the places where your predictions were wrong.'],
    ['What should the person approving a release be able to explain?','The purpose, trusted evidence, unverified risks, decision to proceed or hold, and how the team can detect and recover from a mistake.']
  ]
}
];
const cards = lessons.flatMap((lesson,i)=>lesson.cards.map(([q,a],j)=>({q,a,i,id:2*i+j})));
