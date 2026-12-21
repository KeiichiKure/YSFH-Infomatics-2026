'use client';

import { useState } from 'react';
import { CodeLines, ConsoleOutput, StepControls, ValueMove } from './TraceUi';

const ranges = [
  { code: 'range(1, 4)', values: [1, 2, 3], note: '1から始め、4に届く手前で止まります。4は含めません。' },
  { code: 'range(5)', values: [0, 1, 2, 3, 4], note: '開始値を省略すると0から始めます。5の手前までです。' },
  { code: 'range(2, 9, 2)', values: [2, 4, 6, 8], note: '2から始めて2ずつ増やし、9以上になる手前で止まります。' },
];

export function ForPrimer() {
  const [index, setIndex] = useState(0);
  const [guess, setGuess] = useState<number>();
  const example = ranges[index];
  return <section className="py-lab" aria-labelledby="for-primer-title">
    <h3 id="for-primer-title">for｜並んだ値を1個ずつ使う</h3>
    <p><code>for day in range(1, 4):</code> は、<code>range(1, 4)</code>が渡す値を先頭から1個ずつ<code>day</code>に入れ、字下げされた処理を1回ずつ行います。<code>range</code>の終了値は含めません。</p>
    <div className="py-lab-grid"><div className="py-controls">
      <div className="py-actions" aria-label="試すrange">{ranges.map((item, number) => <button type="button" key={item.code} aria-pressed={number === index} onClick={() => { setIndex(number); setGuess(undefined); }}><code>{item.code}</code></button>)}</div>
      <pre className="py-code"><code>{`for day in ${example.code}:\n    print(day)`}</code></pre>
      <h4>printは何回実行される？</h4><div className="py-actions">{[3, 4, 5].map(value => <button key={value} type="button" aria-pressed={guess === value} onClick={() => setGuess(value)}>{value}回</button>)}</div>
    </div><div className="py-result" role="status" data-kind={guess === undefined ? undefined : (guess === example.values.length ? 'correct' : 'error')}>
      <h4>dayに入る値</h4>
      {guess === undefined ? <p>始まりと、含めない終了値に注目して回数を考えよう。</p> : <>
        <div className="py-range-values"><ol>{example.values.map(value => <li key={value} data-taken>{value}</li>)}</ol></div>
        <p>{guess === example.values.length ? '✓ 正解。' : '× 数えるのは、dayに実際に入る値です。'} {example.note}</p>
        <p><code>print(day)</code>は{example.values.length}回実行されます。</p>
      </>}
    </div></div>
  </section>;
}

export function WhilePrimer() {
  const [updates, setUpdates] = useState(true);
  const [guess, setGuess] = useState<string>();
  const correct = updates ? '3回' : '止まらない';
  return <section className="py-lab" aria-labelledby="while-primer-title">
    <h3 id="while-primer-title">while｜条件がTrueの間は繰り返す</h3>
    <p>繰り返す前に、毎回条件を調べます。<code>day &lt;= 3</code>が<code>True</code>なら中へ進み、<code>False</code>になったら外へ出ます。</p>
    <div className="py-lab-grid"><div className="py-controls">
      <div className="py-actions" aria-label="dayの更新を切り替える">
        <button type="button" aria-pressed={updates} onClick={() => { setUpdates(true); setGuess(undefined); }}>dayを1ずつ増やす</button>
        <button type="button" aria-pressed={!updates} onClick={() => { setUpdates(false); setGuess(undefined); }}>dayを増やさない</button>
      </div>
      <pre className="py-code"><code>{'day = 1\nwhile day <= 3:\n    print(day)'}{updates && '\n    day = day + 1'}</code></pre>
      <h4>printは何回実行される？</h4><div className="py-actions">{['3回', '4回', '止まらない'].map(value => <button key={value} type="button" aria-pressed={guess === value} onClick={() => setGuess(value)}>{value}</button>)}</div>
    </div><div className="py-result" role="status" data-kind={guess === undefined ? undefined : (guess === correct ? 'correct' : 'error')}>
      <h4>条件を調べるたびのday</h4>
      {guess === undefined ? <p>1回目の処理のあとに、dayの値が変わるかを見よう。</p> : <>
        <p className="py-trace-expression"><code>{updates ? '1 → 2 → 3 → 4' : '1 → 1 → 1 → …'}</code></p>
        <p>{guess === correct ? '✓ 正解。' : '× dayの変化を追うと分かります。'} {updates ? '4になった時点で条件がFalseになり、4は表示せずに止まります。' : 'dayはずっと1です。条件がTrueのままなので、同じ値を表示し続けます。これが無限ループです。'}</p>
      </>}
    </div></div>
  </section>;
}

type JumpFrame = { line?: number; day?: number; output: string[]; message: string; jump?: 'break' | 'continue' };

function jumpFrames(action: 'break' | 'continue') {
  const frames: JumpFrame[] = [{ output: [], message: 'iが3になった回に、どの行へ進むか予想しよう。' }];
  let output: string[] = [];
  for (let day = 1; day <= 5; day++) {
    frames.push({ line: 1, day, output, message: `rangeから${day}を取り出して、iに入れます。` });
    frames.push({ line: 2, day, output, message: `i == 3 は${day === 3 ? 'True。3行目へ進みます。' : 'False。3行目を飛ばして、4行目のprint(i)へ進みます。'}` });
    if (day === 3) {
      frames.push({ line: 3, day, output, jump: action, message: action === 'continue'
        ? 'この回のprint(i)は飛ばし、1行目のforへ戻って次の値を受け取ります。'
        : '残りの繰り返しを終えます。print(i)を飛ばして、forの外の5行目へ進みます。' });
      if (action === 'break') break;
      continue;
    }
    output = [...output, String(day)];
    frames.push({ line: 4, day, output, message: `print(i)が${day}を1行追加します。次は1行目のforへ戻ります。` });
  }
  if (action === 'continue') frames.push({ line: 1, day: 5, output, message: 'rangeから取り出す次の値がありません。forの外の5行目へ進みます。' });
  frames.push({ line: 5, day: action === 'break' ? 3 : 5, output: [...output, 'おわり'], message: '字下げの外のprintが実行されました。' });
  return frames;
}

export function JumpLab() {
  const [action, setAction] = useState<'break' | 'continue'>('break');
  const [step, setStep] = useState(0);
  const frames = jumpFrames(action);
  const frame = frames[step];
  const source = `for i in range(1, 6):\n    if i == 3:\n        ${action}\n    print(i)\nprint("おわり")`;
  return <section className="py-lab" aria-labelledby="jump-title">
    <h3 id="jump-title">iが3になったら、どの行へ進む？</h3>
    <div className="py-actions" aria-label="ループの途中で行う処理">
      <button type="button" aria-pressed={action === 'break'} onClick={() => { setAction('break'); setStep(0); }}>breakを試す</button>
      <button type="button" aria-pressed={action === 'continue'} onClick={() => { setAction('continue'); setStep(0); }}>continueを試す</button>
    </div>
    <div className="py-lab-grid"><div className="py-controls">
      <CodeLines source={source} current={frame.line} skipped={frame.jump ? [4] : []} />
      <div className="py-range-values" aria-label="rangeが渡す値"><b>iに入る候補</b><ol>{[1, 2, 3, 4, 5].map(value => <li key={value} aria-current={frame.day === value ? 'step' : undefined} data-taken={frame.day !== undefined && value <= frame.day}>{value}</li>)}</ol></div>
    </div><div className="py-controls">
      <div className="py-result py-jump-result" role="status">
        <h4>{frame.line ? `${frame.line}行目｜iは${frame.day}` : '実行前'}</h4><p>{frame.message}</p>
        <div className="py-movement-slot">{frame.jump && <ValueMove key={step} from={`3行目 ${frame.jump}`} to={frame.jump === 'continue' ? '1行目 for' : '5行目 ループの外'} value={frame.jump === 'continue' ? '次の回へ' : '反復を終了'} direction={frame.jump === 'continue' ? 'left' : 'right'} />}</div>
      </div>
      <ConsoleOutput value={frame.output.length ? frame.output.join('\n') : undefined} />
    </div></div>
    <StepControls step={step} last={frames.length - 1} move={setStep} />
  </section>;
}
