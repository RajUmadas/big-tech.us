import test from 'node:test'
import assert from 'node:assert/strict'
import * as game from '../public/games.mjs'

test('a hearing has five distinct questions and four different answers per round', () => {
  for (let n = 0; n < 20; n++) {
    const rounds = game.hearing?.() ?? []
    assert.equal(new Set(rounds.map((q) => q.question)).size, 5)
    for (const round of rounds) assert.equal(new Set(round.answers.map((a) => a.line)).size, 4)
  }
})
test('every response has its own headline that follows the answer through shuffling', () => {
  const bank = game.hearingBank ?? []
  assert.ok(bank.length >= 10)
  const answers = bank.flatMap((round) => round.answers)
  assert.ok(answers.every((a) => a.headline?.trim()))
  assert.equal(new Set(answers.map((a) => a.headline)).size, answers.length)
  for (const round of game.hearing()) {
    const source = bank.find((q) => q.question === round.question)
    for (const answer of round.answers) {
      assert.equal(answer.headline, source.answers.find((a) => a.line === answer.line).headline)
    }
  }
  assert.match(answers.find((a) => a.line.includes('Keith')).headline, /Keith/)
})
test('a straight answer loses the perfect dodge bonus and meters stay bounded', () => {
  const rounds = game.hearing?.() ?? []
  const picks = rounds.map((q) => q.answers.find((a) => a.kind === 'pivot'))
  const result = game.score?.(picks)
  assert.equal(result?.dodged, 5)
  picks[1] = rounds[1].answers.find((a) => a.kind === 'truth')
  assert.equal(game.score(picks).dodged, 4)
  for (const key of ['stock', 'approval', 'outrage']) assert.ok(result[key] >= 0 && result[key] <= 100)
})
test('the statement reflects the selected incident and role', () => {
  const issue = game.scandals?.[0]
  const opts = { issue, voice: 0, legal: 1, blame: 0, jargon: 1 }
  const msg = game.apology?.(opts, 0)
  assert.ok(msg?.includes(issue))
  assert.notEqual(msg, game.apology({ ...opts, voice: 2 }, 0))
  assert.notEqual(msg, game.apology(opts, 1))
})
test('each complaint has its own verdict and a different appeal', () => {
  assert.ok(game.complaints?.length >= 7)
  for (const item of game.complaints) {
    assert.ok(item.label && item.who && item.why && item.appeal)
    assert.notEqual(item.why, item.appeal)
  }
  assert.equal(new Set(game.complaints.map((c) => c.why)).size, game.complaints.length)
})
test('fictional appraisal adds up and increases with screen time', () => {
  const low = game.value?.([0, 0, 0, 0, 0])
  assert.equal(low?.total, 0)
  const high = game.value([5, 2, 3, 4, 5])
  assert.equal(
    high.total,
    high.parts.reduce((a, b) => a + b, 0),
  )
  assert.ok(high.total > game.value([0, 2, 3, 4, 5]).total)
})
test('circular seating counts the first and last seats as neighbors and every scenario can be solved', () => {
  assert.equal(game.adjacent?.([0, 1, 2, 3, 4, 5], 0, 5), true)
  assert.equal(game.adjacent([0, 1, 2, 3, 4, 5], 0, 3), false)
  for (let i = 0; i < 10; i++) {
    const puzzle = game.dinner()
    assert.deepEqual(puzzle.rules.map((r) => r.guest).sort(), [0, 1, 2, 3, 4, 5])
    assert.ok(puzzle.rules.some((r) => !r.check(puzzle.seats)))
    assert.ok(puzzle.rules.every((r) => r.check(puzzle.solution)))
    assert.equal(new Set(puzzle.seats).size, 6)
  }
})
test('the dinner desk reports new neighbors, separations and seat changes', () => {
  const apart = [0, 2, 1, 3, 4, 5],
    together = [0, 2, 5, 3, 4, 1]
  assert.match(game.dinnerNews?.(apart, together) ?? '', /Musk.*Zuckerberg/)
  assert.match(game.dinnerNews(together, apart), /separated/i)
  assert.equal(game.dinnerNews(apart, apart), '')
  const flipped = [3, 2, 1, 0, 4, 5]
  assert.match(game.dinnerNews([0, 1, 2, 3, 4, 5], [3, 1, 2, 0, 4, 5]), /separated/i)
  assert.ok(game.dinnerNews(apart, flipped))
  const start = [0, 2, 3, 1, 4, 5]
  assert.match(game.dinnerNews(start, [1, 2, 3, 0, 4, 5]), /Musk|Zuckerberg/)
})
test('all five-round strategies stay in range and perfect evasion is attainable', () => {
  let runs = [[]]
  for (let i = 0; i < 5; i++)
    runs = runs.flatMap((row) => game.hearingBank[0].answers.map((a) => [...row, a]))
  const results = runs.map(game.score)
  assert.equal(Math.max(...results.map((r) => r.points)), 100)
  assert.equal(Math.min(...results.map((r) => r.points)), 0)
  assert.ok(results.every((r) => r.points < 100 || r.dodged === 5))
})
test('every dinner story can run after a legal swap, without immediate repeats', () => {
  function perms(ids) {
    return ids.length
      ? ids.flatMap((i) => perms(ids.filter((x) => x !== i)).map((row) => [i, ...row]))
      : [[]]
  }
  const seen = new Set()
  for (const seats of perms([0, 1, 2, 3, 4, 5])) {
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < i; j++) {
        const next = seats.slice()
        ;[next[i], next[j]] = [next[j], next[i]]
        const story = game.dinnerNews(seats, next)
        assert.ok(story)
        seen.add(story)
      }
  }
  assert.equal(seen.size, 22)
})
test('expanded lineup has 25 unique problems with alternate verdicts and more than seven scandals', () => {
  assert.equal(new Set(game.complaints.map((c) => c.label)).size, 25)
  assert.ok(game.complaints.every((c) => c.alternate && c.alternate !== c.why))
  assert.ok(game.scandals.length > 7)
})
