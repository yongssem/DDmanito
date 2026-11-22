import test from 'node:test'
import assert from 'node:assert/strict'
import { revealOrder, objectJosa } from '../src/lib/reveal.js'
import { matchManito } from '../src/lib/matching.js'
import { badgeFor } from '../src/lib/missions.js'

test('공개식은 릴레이로 모든 학생을 한 번씩, 실제 마니또와 맞게 공개한다', () => {
  const roster = Array.from({ length: 23 }, (_, i) => ({ num: i + 1, name: `학생${i + 1}` }))
  const matched = matchManito(roster)
  const order = revealOrder(matched)
  assert.equal(order.length, 23)
  assert.equal(new Set(order.map((o) => o.receiver.num)).size, 23)
  for (const { receiver, giver } of order) assert.equal(giver.manitoNum, receiver.num)
  for (let i = 1; i < order.length; i++) assert.equal(order[i].receiver.num, order[i - 1].giver.num)
})

test('원형이 아닌 매칭도 빠짐없이 공개한다', () => {
  const s = [{ num: 1, manitoNum: 2 }, { num: 2, manitoNum: 1 }, { num: 3, manitoNum: 4 }, { num: 4, manitoNum: 3 }]
  assert.deepEqual(revealOrder(s).map((o) => o.receiver.num).sort(), [1, 2, 3, 4])
})

test('조사와 배지 기준', () => {
  assert.equal(objectJosa('가람'), '을')
  assert.equal(objectJosa('다온이'), '를')
  assert.equal(objectJosa('Kim'), '을(를)')
  assert.equal(badgeFor(5, 5), '🏅 다정함의 달인')
  assert.equal(badgeFor(13, 60), '🧭 우정 탐험가')
  assert.equal(badgeFor(14, 14), '🏅 다정함의 달인')
  assert.equal(badgeFor(0, 5), '🌰 씨앗 친구')
})
