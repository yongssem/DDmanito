import { useCallback, useEffect, useMemo, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import DdakLayout from '../components/ddak/DdakLayout'
import DdakHeader from '../components/ddak/DdakHeader'
import DdakCard from '../components/ddak/DdakCard'
import DdakButton from '../components/ddak/DdakButton'
import { trigger as confetti } from '../components/ddak/DdakConfetti'
import { loadTeacherActivity } from '../lib/activity'
import { todayInSeoul } from '../lib/missions'
import { revealOrder, objectJosa } from '../lib/reveal'

const swap = { type: 'spring', stiffness: 220, damping: 26 }
const pop = { type: 'spring', stiffness: 200, damping: 12 }

export default function TeacherReveal() {
  const { activityId } = useParams()
  const navigate = useNavigate()
  // 교사 브라우저에 저장된 활동만 읽는다 — 학생 링크로는 전체 짝을 볼 수 없다.
  const [activity] = useState(() => loadTeacherActivity(activityId))
  const order = useMemo(() => (activity ? revealOrder(activity.students) : []), [activity])
  const [step, setStep] = useState(-1) // -1 = 시작 전, order.length = 끝
  const [shown, setShown] = useState(false)
  const early = activity && todayInSeoul() < activity.end

  const next = useCallback(() => {
    if (step >= 0 && step < order.length && !shown) { setShown(true); confetti(); return }
    setShown(false)
    setStep((s) => Math.min(s + 1, order.length))
  }, [step, shown, order.length])

  // 프레젠터 리모컨·키보드(스페이스/엔터/→)로도 진행
  useEffect(() => {
    if (step < 0) return undefined
    const onKey = (e) => { if ([' ', 'Enter', 'ArrowRight', 'PageDown'].includes(e.key)) { e.preventDefault(); next() } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [step, next])

  if (!activity) return <DdakLayout>
    <DdakHeader title="정체 공개식" subtitle="선생님 전용" emoji="🎉" />
    <main className="flex-1 max-w-xl mx-auto w-full px-5 py-8"><DdakCard>
      <h2 className="text-xl">이 브라우저에 활동이 없어요</h2>
      <p className="text-sm mt-3 leading-relaxed">공개식은 활동을 만든 브라우저에서만 열 수 있어요.</p>
      <DdakButton className="mt-5" onClick={() => navigate('/')}>홈으로</DdakButton>
    </DdakCard></main>
  </DdakLayout>

  const cur = order[step]
  return <DdakLayout>
    <main className="flex-1 max-w-4xl mx-auto w-full px-5 py-8 flex flex-col justify-center">
      <AnimatePresence mode="wait">
        {step < 0 ? <motion.div key="intro" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={swap}>
          <DdakCard className="text-center py-10">
            <p className="text-6xl" aria-hidden="true">🎁</p>
            <p className="ink-badge inline-block mt-6">{activity.c} · {activity.students.length}명</p>
            <h1 className="text-4xl sm:text-5xl mt-5">비밀 친구 공개식</h1>
            <p className="text-lg mt-4 leading-relaxed">{activity.start}부터 {activity.end}까지<br />나를 몰래 챙겨준 친구는 누구였을까요?</p>
            {early && <p className="ink-subcard text-sm mt-6 p-3">⚠️ 아직 활동 마지막 날({activity.end}) 전이에요. 학생들이 보지 않을 때 확인해주세요.</p>}
            <DdakButton className="mt-8 !text-xl !px-10 !py-4" onClick={() => setStep(0)}>공개식 시작 🎉</DdakButton>
            <p className="text-xs mt-4">시작한 뒤에는 스페이스·엔터·→ 키나 프레젠터 리모컨으로도 넘길 수 있어요.</p>
          </DdakCard>
        </motion.div> : cur ? <motion.div key={`r${step}`} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} transition={swap}>
          <DdakCard className="text-center py-10">
            <p className="ink-badge inline-block">{step + 1} / {order.length}</p>
            <h2 className="text-3xl sm:text-5xl mt-6 leading-snug">
              <span className="text-ddak-accent">{cur.receiver.num}번 {cur.receiver.name}</span>{objectJosa(cur.receiver.name)}<br />몰래 챙겨준 친구는…?
            </h2>
            <div className="min-h-[9rem] sm:min-h-[11rem] flex items-center justify-center mt-6">
              <AnimatePresence mode="wait">
                {shown ? <motion.p key="name" initial={{ scale: 0.3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={pop} className="text-5xl sm:text-7xl font-bold">
                  {cur.giver.num}번 {cur.giver.name} 💌
                </motion.p> : <motion.p key="q" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.3 }} className="text-6xl sm:text-8xl" aria-hidden="true">❓</motion.p>}
              </AnimatePresence>
            </div>
            {shown && <p className="text-lg mt-2">고마운 마음을 한마디로 전해볼까요?</p>}
            <DdakButton className="mt-8 !text-xl !px-10 !py-4" onClick={next}>
              {shown ? (step + 1 < order.length ? `다음 → ${cur.giver.name}${objectJosa(cur.giver.name)} 챙겨준 친구는?` : '공개 마치기') : '두구두구… 공개! 🥁'}
            </DdakButton>
          </DdakCard>
        </motion.div> : <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={pop}>
          <DdakCard className="text-center py-12">
            <p className="text-6xl" aria-hidden="true">🌈</p>
            <h2 className="text-4xl sm:text-5xl mt-6">모두 공개 완료!</h2>
            <p className="text-lg mt-4 leading-relaxed">{activity.students.length}명이 서로를 몰래 챙겨줬어요.<br />비밀 친구가 끝나도 다정함은 계속해요.</p>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <DdakButton onClick={() => { setShown(false); setStep(-1) }}>처음부터 다시</DdakButton>
              <DdakButton variant="secondary" onClick={() => navigate(`/teacher/share/${activity.id}`)}>QR 목록으로</DdakButton>
            </div>
          </DdakCard>
        </motion.div>}
      </AnimatePresence>
    </main>
  </DdakLayout>
}
