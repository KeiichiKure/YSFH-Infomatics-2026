'use client';

import { useState } from 'react';
import { checkFirstPrint, codeHints, compareLines } from './code-checks';
import { printCases, samples } from './lesson-data';

export function PrintWorkshop() {
  const [selected, select] = useState(0);
  const [drafts, setDrafts] = useState(() => printCases.map(example => example.code));
  const [result, setResult] = useState<ReturnType<typeof checkFirstPrint>>();
  const source = drafts[selected];

  function edit(value: string) {
    setDrafts(previous => previous.map((draft, index) => index === selected ? value : draft));
    setResult(undefined);
  }

  return <section className="py-lab" aria-labelledby="print-lab-title">
    <h3 id="print-lab-title">1行で「こんにちは」を表示しよう</h3>
    <fieldset className="py-exercise-picker"><legend>まず「見本を見て1行書く」から</legend>
      <div className="py-actions">{printCases.map((example, index) => <button type="button" key={example.label} aria-pressed={selected === index}
        onClick={() => { select(index); setResult(undefined); }}>{example.label}</button>)}</div>
    </fieldset>
    <p>{printCases[selected].task}</p>
    <div className="py-lab-grid">
      <div className="py-controls">
        <label htmlFor="initial-code">自分のコード</label>
        <textarea id="initial-code" rows={2} maxLength={160} placeholder={selected === 0 ? 'ここに書く' : undefined} autoCapitalize="off" autoComplete="off" spellCheck={false} value={source}
          onChange={event => edit(event.target.value)} onKeyDown={event => {
            if ((event.ctrlKey || event.metaKey) && event.key === 'Enter' && !event.nativeEvent.isComposing) {
              event.preventDefault();
              setResult(checkFirstPrint(source));
            }
          }} />
        <div className="py-actions">
          <button type="button" className="py-primary" onClick={() => setResult(checkFirstPrint(source))}>書いた1行を確認</button>
          <button type="button" onClick={() => edit(printCases[selected].code)}>練習を最初に戻す</button>
        </div>
      </div>
      <div className="py-controls">
        {selected === 0 ? <><h4>見本</h4><pre className="py-code"><code>{samples[0].code}</code></pre></>
          : <><h4>直す前のコード</h4><pre className="py-code"><code>{printCases[selected].code}</code></pre></>}
        <div className="py-result" role="status" data-kind={result?.kind}>
          <h4>確認結果</h4>
          {!result ? <p>表示の目標は <code>こんにちは</code>。確認すると、出力や直すヒントがここに出ます。</p>
            : result.kind === 'error' ? <p>△ {result.message}</p>
            : <><p>{result.kind === 'correct' ? '✓ 目標どおりです。別の例も直してみよう。' : '文字列は表示できます。「こんにちは」に変えてみよう。'}</p>
              <pre aria-label="出力の例">{result.value || '〈空行〉'}</pre></>}
        </div>
      </div>
    </div>
    <p className="py-note">Webでは短い文字列を表示する1行の書き方を確認できます。Pythonでの実行はColabで行います。</p>
  </section>;
}

export function CodeComparison() {
  const [sampleIndex, setSampleIndex] = useState(0);
  const [source, setSource] = useState('');
  const [visibleSpaces, setVisibleSpaces] = useState(false);
  const [compared, setCompared] = useState(false);
  const sample = samples[sampleIndex].code.split('\n');
  const lines = source.replace(/\n$/, '').split('\n');
  const overLimit = lines.length > 40;
  const rows = compared && !overLimit ? compareLines(lines, sample) : [];
  const hints = compared && !overLimit ? codeHints(lines) : [];

  const display = (line: string) => visibleSpaces ? line.replace(/ /g, '·').replace(/　/g, '□').replace(/\t/g, '⇥') : line;

  return <section className="py-lab py-comparison" id="compare" aria-labelledby="compare-title">
    <h3 id="compare-title">Colabのコードを見本と比べる</h3>
    <p>つまずいたセルからコードだけを貼り付け、目的が近い見本を選びます。</p>
    <div className="py-lab-grid">
      <div className="py-controls">
        <label htmlFor="compare-source">自分のコード</label>
        <textarea id="compare-source" rows={5} maxLength={2000} aria-describedby="compare-limits" autoCapitalize="off" autoComplete="off" spellCheck={false}
          value={source} onChange={event => { setSource(event.target.value); setCompared(false); }} />
      </div>
      <div className="py-controls">
        <label htmlFor="compare-sample">比べる見本</label>
        <select id="compare-sample" value={sampleIndex} onChange={event => { setSampleIndex(Number(event.target.value)); setCompared(false); }}>
          {samples.map((example, index) => <option key={example.label} value={index}>{example.label}</option>)}
        </select>
        <pre className="py-code"><code>{samples[sampleIndex].code}</code></pre>
      </div>
    </div>
    <div className="py-actions">
      <button type="button" className="py-primary" disabled={!source.trim() || overLimit} onClick={() => setCompared(true)}>見本と比べる</button>
      <label className="py-checkbox"><input type="checkbox" checked={visibleSpaces} onChange={event => setVisibleSpaces(event.target.checked)} />空白に印を付ける</label>
    </div>
    <p className="py-note" id="compare-limits">1セルずつ、40行・2,000文字まで。比較はブラウザー内で行います。</p>
    {overLimit && <p role="status">40行を超えています。エラーの前後を選んで貼り直してください。</p>}
    {visibleSpaces && <p className="py-note">半角スペース <code>·</code>　全角スペース <code>□</code>　Tab <code>⇥</code></p>}
    <p className="py-note" aria-live="polite">{compared && (rows.every(row => row.same) ? '見本と同じ書き方です。Colabで結果を確かめよう。' : '「違いあり」の行を確認しましょう。変数名や文章が違っていても、正しく動くことがあります。')}</p>
    {compared && <>
      {hints.length > 0 && <ul className="py-findings">{hints.map(hint => <li key={`${hint.line}-${hint.message}`}>{hint.line}行目　{hint.message}</li>)}</ul>}
      <table className="py-table py-differences">
        <thead><tr><th scope="col">状態</th><th scope="col">自分のコード</th><th scope="col">見本</th></tr></thead>
        <tbody>{rows.map((row, index) => <tr key={index} data-different={!row.same}>
          <td>{row.same ? '一致' : '違いあり'}</td>
          <td>{row.student === undefined ? '—' : <><small aria-label={`${row.student + 1}行目`}>{row.student + 1}</small><code>{display(lines[row.student])}</code></>}</td>
          <td>{row.sample === undefined ? '—' : <><small aria-label={`${row.sample + 1}行目`}>{row.sample + 1}</small><code>{display(sample[row.sample])}</code></>}</td>
        </tr>)}</tbody>
      </table>
    </>}
  </section>;
}
