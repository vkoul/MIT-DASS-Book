import { Link } from 'react-router-dom'

interface BridgeLink {
  /** Route, e.g. '/ch9' */
  to: string
  /** Chapter label, e.g. 'Ch 9: Moments' */
  label: string
  /** One sentence: what idea connects the two chapters */
  why: string
}

interface ChapterBridgeProps {
  /** Earlier chapters this one builds on */
  builtOn?: BridgeLink[]
  /** Later chapters that reuse this one */
  leadsTo?: BridgeLink[]
}

/** "Where this comes from / where it goes" box, placed near the top of a chapter. */
export function ChapterBridge({ builtOn = [], leadsTo = [] }: ChapterBridgeProps) {
  if (builtOn.length === 0 && leadsTo.length === 0) return null
  const List = ({ items }: { items: BridgeLink[] }) => (
    <ul className="space-y-1 mt-1">
      {items.map(l => (
        <li key={l.to + l.why} className="text-sm">
          <Link to={l.to} className="font-medium text-blue-700 dark:text-blue-300 hover:underline">{l.label}</Link>
          <span className="text-gray-600 dark:text-gray-400"> — {l.why}</span>
        </li>
      ))}
    </ul>
  )
  return (
    <aside className="my-6 grid sm:grid-cols-2 gap-4 rounded-lg border border-gray-200 dark:border-gray-700 p-4 bg-gray-50 dark:bg-gray-800/50" aria-label="How this chapter connects to others">
      {builtOn.length > 0 && (
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Builds on</p>
          <List items={builtOn} />
        </div>
      )}
      {leadsTo.length > 0 && (
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Leads to</p>
          <List items={leadsTo} />
        </div>
      )}
    </aside>
  )
}
