// Exercise the same functions that run in the standalone page.
const fs = require('fs');
const read = file => fs.readFileSync(__dirname + '/src/' + file, 'utf8');
// The HTML evidence formatter lives in the UI. Stub it for headless grading.
const course = new Function('evidence', read('course.js') + '\n' + read('labs.js') +
  '\nreturn {parts,chapters,lessons,cards,experiments,labTitles,labChapters,runTests,checkTests,checkRuns,checkReview};')(() => '');
const {parts,chapters,lessons,cards,experiments,labTitles,labChapters,runTests,checkTests,checkRuns,checkReview} = course;

function assert(value, message) {
  if (!value) throw new Error(message);
}
assert(lessons.length === 18 && chapters.length === lessons.length, 'Chapter count');
assert(new Set(cards.map(c => c.id)).size === 36 && cards.length === 36, 'Card IDs');
assert(experiments.length === 5 && labTitles.length === 5, 'Lab count');
lessons.forEach((lesson, i) => {
  const name = 'Lesson ' + (i + 1);
  assert(parts[lesson.part] && experiments[lesson.lab], name + ' references');
  assert(lesson.choices.length === 3 && lesson.choices[lesson.key], name + ' answer key');
  assert(lesson.choices.every(([choice, feedback]) => choice && feedback), name + ' feedback');
  assert(lesson.cards.length === 2 && lesson.note && lesson.look, name + ' study materials');
});
labChapters.forEach((n, i) => assert(lessons[n].lab === i, 'Related lesson for lab ' + (i + 1)));

// Check every subset of the five fixtures. The reference should always pass.
const winners = [];
for (let mask = 0; mask < 32; ++mask) {
  const selected = Array.from({length: 5}, (_, i) => Boolean(mask & (1 << i)));
  const [reference, ...bugs] = runTests(selected);
  assert(!reference.failures.length, 'Reference failed');
  if (bugs.every(b => b.failures.length)) winners.push(mask);
  assert(checkTests(selected)[0] === (mask === 30), 'Minimal suite feedback');
}
assert(winners.join(',') === '30,31', 'A timetable no longer detects its intended bug');
assert(!checkRuns([0,3,1])[0], 'A skipped check must block approval');
assert(!checkRuns([1,4,1])[0], 'Budget cannot exceed three attempts');
assert(!checkRuns([1,3,0])[0], 'A repeat must be escalated');
assert(checkRuns([1,3,1])[0], 'A sound loop must pass');
assert(!checkReview([5,30,1])[0] && !checkReview([4,20,1])[0], 'Queue or reserve violation');
assert(checkReview([4,30,1])[0] && checkReview([4,40,1])[0], 'Sustainable schedule');
console.log('Course, test suites, run limits and review capacity passed.');
