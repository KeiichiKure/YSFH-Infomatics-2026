import { useEffect, useRef, type ReactNode } from 'react';

export function CodeLines({ source, current, skipped = [], label = 'プログラム' }: {
  source: string; current?: number; skipped?: number[]; label?: string;
}) {
  return <ol className="py-code-lines" aria-label={label}>
    {source.split('\n').map((line, index) => {
      const number = index + 1;
      return <li key={index} aria-current={current === number ? 'step' : undefined} data-skipped={skipped.includes(number) || undefined}>
        <span className="py-line-number" aria-label={`${number}行目`}>{number}</span>
        <code>{line}</code>
        {skipped.includes(number) && <small>実行しない</small>}
      </li>;
    })}
  </ol>;
}

export function StepControls({ step, last, move, waiting = false }: { step: number; last: number; move: (step: number) => void; waiting?: boolean }) {
  return <div className="py-actions py-step-controls">
    <button type="button" disabled={step === 0} onClick={() => move(step - 1)}>← 戻る</button>
    <button type="button" className="py-primary" disabled={step === last || waiting} onClick={() => move(step + 1)}>{step === 0 ? '始める' : '次へ →'}</button>
    <span aria-label={`全${last}段階中${step}段階目`}>{step} / {last}</span>
    <button type="button" disabled={step === 0} onClick={() => move(0)}>最初へ</button>
  </div>;
}

export function ConsoleOutput({ value, error = false, arrival = false }: { value?: string; error?: boolean; arrival?: boolean }) {
  return <div className="py-console" data-error={error || undefined} data-arrival={arrival || undefined}>
    <h4>実行結果</h4>
    <div className="py-console-body" role="status" aria-label="実行結果">
      {value === undefined ? <span>出力待ち</span> : <pre>{value || '\u00a0'}</pre>}
    </div>
  </div>;
}

export function ValueMove({ from, to, value, direction = 'right' }: {
  from: string; to: string; value: string; direction?: 'left' | 'right';
}) {
  return <div className="py-value-move" data-direction={direction}>
    <span>{from}</span><div className="py-value-track"><i aria-hidden="true">{direction === 'right' ? '→' : '←'}</i><code>{value}</code></div><span>{to}</span>
  </div>;
}

export function ConsoleInput({ label, value, update, submit, inputMode = 'text', maxLength, children }: {
  label: string; value: string; update: (value: string) => void; submit: () => void;
  inputMode?: 'text' | 'numeric'; maxLength: number; children?: ReactNode;
}) {
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => { field.current?.focus({ preventScroll: true }); }, []);
  return <form className="py-console-input" onSubmit={event => { event.preventDefault(); submit(); }}>
    <label>{label}<input ref={field} value={value} autoComplete="off" inputMode={inputMode} maxLength={maxLength} onChange={event => update(event.target.value)} /></label>
    <button type="submit" className="py-primary">入力を確定</button>
    {children}
  </form>;
}
