import { Info } from 'lucide-react'
import { site } from '../../data/content'

/** Faixa de aviso visível no topo, antes do header. */
export function NoticeBar() {
  return (
    <div role="note" className="bg-primary text-[#EAF6F2]">
      <div className="mx-auto flex w-full max-w-[1200px] items-start justify-center gap-2 px-6 py-2.5 text-center text-xs font-medium leading-snug md:items-center md:px-10 md:text-[0.8125rem]">
        <Info className="mt-[0.15rem] size-3.5 shrink-0 text-mint md:mt-0" aria-hidden="true" />
        <p className="text-pretty">{site.disclaimer}</p>
      </div>
    </div>
  )
}
