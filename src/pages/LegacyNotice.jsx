import { useNavigate } from 'react-router-dom'
import DdakLayout from '../components/ddak/DdakLayout'
import DdakHeader from '../components/ddak/DdakHeader'
import DdakCard from '../components/ddak/DdakCard'
import DdakButton from '../components/ddak/DdakButton'

// 예전 공통 링크(/share, /r)는 한 링크에 반 전체 짝이 담겨 있어 출석번호만 알면 남의 결과를 볼 수 있었다.
// 내용을 해석하지 않고 안내만 보여준다.
export default function LegacyNotice() {
  const navigate = useNavigate()
  return <DdakLayout>
    <DdakHeader title="예전 초대장이에요" subtitle="지금은 학생마다 다른 QR을 써요" emoji="📮" />
    <main className="flex-1 max-w-xl mx-auto w-full px-5 py-8">
      <DdakCard>
        <h2 className="text-xl">이 링크는 더 이상 열 수 없어요</h2>
        <p className="text-sm leading-relaxed mt-3">반 전체가 같은 링크를 쓰던 예전 방식이에요. 친구의 비밀을 지키기 위해 닫아 두었어요.</p>
        <p className="text-sm leading-relaxed mt-2"><b>학생</b>: 선생님께 내 이름이 적힌 QR을 받아주세요.</p>
        <p className="text-sm leading-relaxed mt-1"><b>선생님</b>: 새 활동을 만들면 학생별 QR이 생겨요.</p>
        <DdakButton className="w-full mt-6" onClick={() => navigate('/teacher')}>새 활동 만들기</DdakButton>
        <DdakButton variant="secondary" className="w-full mt-3" onClick={() => navigate('/')}>홈으로</DdakButton>
      </DdakCard>
    </main>
  </DdakLayout>
}
