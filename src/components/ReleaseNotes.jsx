import DdakCard from './ddak/DdakCard'
import { RELEASES, FIRST_DEPLOYED_ON } from '../lib/releases'

export default function ReleaseNotes() {
  const [latest, ...older] = RELEASES
  return <DdakCard>
    <details className="landing-updates">
    <summary className="cursor-pointer py-2 text-sm font-bold">업데이트 내역 · <time dateTime={latest.date}>{latest.date.replaceAll('-', '.')}</time></summary>
    <ul className="list-disc pl-5 space-y-2 mt-3 text-sm">{latest.changes.map((change) => <li key={change}>{change}</li>)}</ul>
    <details className="mt-5"><summary className="cursor-pointer text-sm font-bold">이전 업데이트 보기</summary>
      {older.map((release) => <div key={release.version} className="ink-subcard p-4 mt-3"><h3 className="text-sm">{release.version} · {release.date}</h3><ul className="list-disc pl-5 mt-3 space-y-2 text-sm">{release.changes.map((change) => <li key={change}>{change}</li>)}</ul></div>)}
    </details>
    <p className="text-xs mt-5">무무마니또 최초 배포일 · {FIRST_DEPLOYED_ON}</p>
    </details>
  </DdakCard>
}
