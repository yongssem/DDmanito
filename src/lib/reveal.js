// 공개식 순서: "A를 챙겨준 친구는?" → B 공개 → "B를 챙겨준 친구는?" … 릴레이로 반 전체를 한 바퀴 돈다.
// 매칭이 한 바퀴(원형)가 아니어도 남은 학생부터 다시 이어서 모두 한 번씩 공개한다.
export function revealOrder(students) {
  const byManito = new Map(students.map((s) => [s.manitoNum, s]))
  const left = new Set(students.map((s) => s.num))
  const sorted = students.slice().sort((a, b) => a.num - b.num)
  const order = []
  while (left.size) {
    let receiver = sorted.find((s) => left.has(s.num))
    while (receiver && left.has(receiver.num)) {
      const giver = byManito.get(receiver.num)
      if (!giver) break
      left.delete(receiver.num)
      order.push({ receiver, giver })
      receiver = giver
    }
  }
  return order
}

// 받침 유무로 '을/를' 고르기 (한글이 아니면 '을(를)')
export function objectJosa(name) {
  const code = name.trim().charCodeAt(name.trim().length - 1) - 0xac00
  if (code < 0 || code > 11171) return '을(를)'
  return code % 28 ? '을' : '를'
}
