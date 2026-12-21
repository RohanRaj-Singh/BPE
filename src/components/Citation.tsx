import { EVIDENCE_SOURCES } from '../content/research';

/** Compact source attribution placed near a chart or claim. */
export function SourceCitation({ ids, note }: { ids: string[]; note?: string }) {
  return (
    <div className="mt-3 shrink-0 border-t border-ink/20 pt-2 font-mono text-[10px] leading-[1.45] tracking-[0.01em] text-ink-3">
      {ids.map((id) => {
        const s = EVIDENCE_SOURCES[id];
        if (!s) return null;
        return (
          <p key={id}>
            <span className="font-semibold text-ink-2">Source:</span> {s.lead} — “{s.title}” ({s.date}); {s.sample}.{' '}
            <span className="text-ink-4">{s.limitation}</span>{' '}
            <span className="break-all text-blue">{s.url.replace(/^https?:\/\//, '')}</span>
          </p>
        );
      })}
      {note ? <p className="text-ink-4">{note}</p> : null}
    </div>
  );
}
