'use client';

import { useState } from 'react';
import { samples } from './lesson-data';
import { CodeLines, ConsoleInput, ConsoleOutput, StepControls, ValueMove } from './TraceUi';

export function TypeLab() {
  const [value, setValue] = useState('12');
  const [type, setType] = useState<'str' | 'int' | 'float'>('str');
  const [show, setShow] = useState(false);
  const converted = type === 'str' ? 'raw' : `${type}(raw)`;
  const valid = type === 'int' ? /^[+-]?\d+$/.test(value.trim()) : /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value.trim());
  const numberTotal = Number(value) + 1;

  return <section className="py-lab" aria-labelledby="type-title">
    <h3 id="type-title">入力した値を、文字列と数値で比べる</h3>
    <div className="py-lab-grid">
      <div className="py-controls">
        <label htmlFor="type-input">入力する値</label>
        <input id="type-input" value={value} maxLength={8} onChange={event => { setValue(event.target.value); setShow(false); }} />
        <label htmlFor="type-mode">input()で受け取った値の扱い</label>
        <select id="type-mode" value={type} onChange={event => {
          const mode = event.target.value;
          if (mode === 'str' || mode === 'int' || mode === 'float') setType(mode);
          setShow(false);
        }}><option value="str">str｜文字列のまま使う</option><option value="int">int｜整数に変換する</option><option value="float">float｜小数を扱える数値に変換する</option></select>
        <button type="button" className="py-primary" onClick={() => setShow(true)}>結果を見る</button>
      </div>
      <div className="py-controls">
        <pre className="py-code"><code>{`raw = input("値：")\nx = ${converted}\nprint(x + ${type === 'str' ? '"1"' : '1'})`}</code></pre>
        <div className="py-result" role="status" data-kind={show && type !== 'str' && !valid ? 'error' : undefined}>
          <h4>結果</h4>
          {!show ? <p>12と1がつながるか、足し算になるか予想してから試そう。</p>
            : type === 'str' ? <><p className="py-trace-expression"><code>{`${JSON.stringify(value)} + "1"`}</code></p><output>{value + '1'}</output><p>文字列同士の <code>+</code> は、左と右をつなげます。</p></>
            : !valid ? <p>△ {type === 'int' ? 'ValueError。「12.5」は整数の形の文字列ではありません。小数ならfloat()を使います。' : 'ValueError。12や12.5のように数値に変換できる文字を入力します。'} </p>
            : <><p className="py-trace-expression"><code>{`${type}(${JSON.stringify(value)}) + 1`}</code></p><output>{type === 'float' && Number.isInteger(numberTotal) ? numberTotal.toFixed(1) : numberTotal}</output><p>引用符で囲まれた入力を数値に変換してから、1を足します。</p></>}
        </div>
      </div>
    </div>
    <p className="py-note">Webでは半角で書いた8文字までの数を試せます。12.5を入れ、intとfloatの違いも確かめよう。</p>
  </section>;
}

export function SequenceLab() {
  const [draft, setDraft] = useState('');
  const [name, setName] = useState('');
  const [step, setStep] = useState(0);
  const message = `こんにちは、${name}さん`;
  const explanations = [
    '始めるを押すと、1行目のinputまで進みます。',
    '実際の入力欄と同じように、名前を書いてEnterを押すか、「入力を確定」を押します。',
    'inputが受け取った文字列を、変数nameに入れます。',
    'nameの値を取り出し、前後の文字列と + でつなぎます。',
    'できた挨拶を、変数messageに入れます。',
    'printがmessageの値を読み、実行結果に表示します。',
  ];

  return <section className="py-lab" aria-labelledby="sequence-lab-title">
    <h3 id="sequence-lab-title">挨拶が表示されるまでを1行ずつ追う</h3>
    <div className="py-lab-grid">
      <div className="py-controls">
        <CodeLines source={samples[2].code} current={[undefined, 1, 1, 2, 2, 3][step]} label="挨拶するプログラム" />
        {step === 1 && <ConsoleInput label="名前は？" value={draft} update={setDraft} maxLength={12} submit={() => { setName(draft); setStep(2); }} />}
        {step !== 1 && <ConsoleOutput value={step === 5 ? message : undefined} arrival={step === 5} />}
      </div>
      <div className="py-result py-assignment-result" role="status">
        <h4>{['実行前', '1行目｜入力待ち', '1行目｜代入', '2行目｜文字列をつなぐ', '2行目｜代入', '3行目｜出力'][step]}</h4>
        <div className="py-value-cards"><div data-updated={step === 2}><span>変数 name</span><b>{step >= 2 ? (name || '空文字列') : '未代入'}</b></div>
          <div data-updated={step === 4}><span>変数 message</span><b>{step >= 4 ? message : '未代入'}</b></div></div>
        <div className="py-movement-slot">
          {step === 2 && <ValueMove key={step} from="入力欄" to="変数 name" value={JSON.stringify(name)} />}
          {step === 3 && <ValueMove key={step} from="変数 name" to="右の式" value={JSON.stringify(name)} />}
          {step === 4 && <ValueMove key={step} from="つないだ文字列" to="変数 message" value={message} />}
          {step === 5 && <ValueMove key={step} from="変数 message" to="実行結果" value={message} />}
        </div>
        <p>{explanations[step]}</p>
      </div>
    </div>
    <StepControls step={step} last={5} move={setStep} waiting={step === 1} />
  </section>;
}

const comparisons = [
  { symbol: '<=', test: (score: number) => score <= 80 },
  { symbol: '>', test: (score: number) => score > 80 },
  { symbol: '>=', test: (score: number) => score >= 80 },
];

export function BranchLab() {
  const [selected, setSelected] = useState(2);
  const [draft, setDraft] = useState('');
  const [score, setScore] = useState(0);
  const [invalid, setInvalid] = useState(false);
  const [step, setStep] = useState(0);
  const comparison = comparisons[selected];
  const matches = comparison.test(score);
  const expected = score >= 80;
  const current = [undefined, 1, 1, 2, matches ? 3 : 5][step];
  const skipped = step >= 3 ? (matches ? [4, 5] : [3]) : [];
  const result = matches ? '合格' : '不合格';

  function enterScore() {
    const value = Number(draft.trim());
    if (!/^\d{1,3}$/.test(draft.trim()) || value > 100) { setInvalid(true); return; }
    setInvalid(false);
    setScore(value);
    setStep(2);
  }

  return <section className="py-lab" aria-labelledby="branch-lab-title">
    <h3 id="branch-lab-title">点数を1つ入力して、実行する行を追う</h3>
    <div className="py-lab-grid">
      <div className="py-controls">
        <fieldset><legend>条件式の記号を選ぶ</legend><div className="py-options">
          {comparisons.map((option, index) => <label key={option.symbol}>
            <input type="radio" name="comparison" value={index} checked={selected === index} onChange={() => { setSelected(index); setStep(0); }} />
            <code>{option.symbol}</code>
          </label>)}
        </div></fieldset>
        <CodeLines source={samples[3].code.replace('>=', comparison.symbol)} current={current} skipped={skipped} />
        {step === 1 && <ConsoleInput label="点数は？" value={draft} update={value => { setDraft(value); setInvalid(false); }} submit={enterScore} inputMode="numeric" maxLength={3}>
          <p className="py-note" role="status">{invalid ? '0〜100の整数を半角で入力してください。' : 'まず79を入力し、次に80や81でも試します。'}</p>
        </ConsoleInput>}
        {step !== 1 && <ConsoleOutput value={step === 4 ? result : undefined} arrival={step === 4} />}
      </div>
      <div className="py-result py-branch-result" role="status" data-kind={step === 4 ? (matches === expected ? 'correct' : 'error') : undefined}>
        <h4>{['実行前', '1行目｜入力待ち', '1行目｜変換と代入', '2行目｜条件式の判定', `${current}行目｜表示`][step]}</h4>
        <div className="py-value-cards"><div data-updated={step === 2}><span>変数 score</span><b>{step >= 2 ? score : '未代入'}</b></div>
          <div data-updated={step === 3}><span>条件式</span><b>{step >= 3 ? `${score} ${comparison.symbol} 80` : '—'}</b></div></div>
        {step === 0 && <p>「80点以上で合格」を目標にします。「始める」を押して、点数の入力欄を開こう。</p>}
        {step === 1 && <p><code>input()</code>で停止しています。「点数は？」の欄へ入力します。</p>}
        {step === 2 && <><ValueMove key={step} from="入力欄" to="変数 score" value={String(score)} />
          <p><code>input()</code>で受け取った文字列を<code>int()</code>で整数に変換し、<code>score</code>に入れます。</p></>}
        {step >= 3 && <p><code>{matches ? 'True' : 'False'}</code>。{matches ? '条件が成り立つので、if側の3行目を実行します。' : '条件が成り立たないので3行目を飛ばし、else側の5行目を実行します。'}</p>}
        {step === 4 && <><ValueMove key={step} from="print" to="実行結果" value={result} />
          <p>{matches === expected ? '✓ この点数では、期待した表示になりました。' : `× この点数で期待する表示は「${expected ? '合格' : '不合格'}」。条件式の記号を見直そう。`}</p></>}
      </div>
    </div>
    <StepControls step={step} last={4} move={setStep} waiting={step === 1} />
    <p className="py-note">79点を追ったら、80点と81点も試そう。記号を変えたときは、同じ点数で比べます。</p>
  </section>;
}

type LoopFrame = {
  line?: number; day?: number; total?: number; completed: number; message: string;
  expression?: string; update?: 'day' | 'total'; output?: boolean;
};

function loopFrames(mode: 'for' | 'while', days: number) {
  const frames: LoopFrame[] = [{ completed: 0, message: 'まだ実行前です。「始める」を押して、dayとtotalの値を追いかけよう。' }];
  let total = 0;
  frames.push({ line: 1, total, completed: 0, update: 'total', expression: 'total = 0', message: '入金前なので、totalに0を入れます。' });
  if (mode === 'while') frames.push({ line: 2, day: 1, total, completed: 0, update: 'day', expression: 'day = 1', message: '1日目から始めるので、dayに1を入れます。' });

  for (let day = 1; day <= days; day++) {
    frames.push(mode === 'for'
      ? { line: 2, day, total, completed: day - 1, update: 'day', expression: `day ← ${day}`, message: `rangeの${day}個目の値は${day}。dayに入れて、字下げされた処理へ進みます。` }
      : { line: 3, day, total, completed: day - 1, expression: `${day} <= ${days} → True`, message: '条件が成り立つので、字下げされた処理へ進みます。' });
    const gain = day * 10;
    const addition = `${total} + ${day} × 10 = ${total + gain}`;
    total += gain;
    frames.push({ line: mode === 'for' ? 3 : 4, day, total, completed: day, update: 'total', expression: addition,
      message: `${day}日目の${gain}円を足して、totalを${total}円に更新します。入金の表にも${day}日目の結果が加わります。` });
    if (mode === 'while') frames.push({ line: 5, day: day + 1, total, completed: day, update: 'day', expression: `${day} + 1 = ${day + 1}`, message: 'dayを1増やし、whileの行へ戻って条件を調べます。' });
  }

  frames.push(mode === 'for'
    ? { line: 2, day: days, total, completed: days, expression: '次の値がない', message: `${days + 1}はrangeに含まれません。繰り返しを終え、字下げの外へ進みます。` }
    : { line: 3, day: days + 1, total, completed: days, expression: `${days + 1} <= ${days} → False`, message: `dayが${days + 1}になり、条件が偽です。繰り返しを終えて、字下げの外へ進みます。` });
  frames.push({ line: mode === 'for' ? 4 : 6, day: mode === 'for' ? days : days + 1, total, completed: days, output: true, expression: `print(${total})`, message: 'この行は字下げの外にあるので、繰り返しを終えた後で1回だけ表示します。' });
  return frames;
}

export function LoopLab() {
  const [mode, setMode] = useState<'for' | 'while'>('for');
  const [days, setDays] = useState(3);
  const [step, setStep] = useState(0);
  const code = mode === 'for'
    ? `total = 0\nfor day in range(1, ${days + 1}):\n    total = total + day * 10\nprint(total)`
    : `total = 0\nday = 1\nwhile day <= ${days}:\n    total = total + day * 10\n    day = day + 1\nprint(total)`;
  const frames = loopFrames(mode, days);
  const frame = frames[step];
  const total = (day: number) => 10 * day * (day + 1) / 2;

  return <section className="py-lab" aria-labelledby="loop-lab-title">
    <h3 id="loop-lab-title">毎日、日数の10倍を入金する</h3>
    <div className="py-lab-grid">
      <div className="py-controls">
        <div className="py-loop-settings">
          <label>書き方<select value={mode} onChange={event => { setMode(event.target.value === 'for' ? 'for' : 'while'); setStep(0); }}>
            <option value="for">for</option><option value="while">while</option></select></label>
          <label>何日分？<select value={days} onChange={event => { setDays(Number(event.target.value)); setStep(0); }}>
            {[2, 3, 4, 5].map(day => <option key={day} value={day}>{day}日</option>)}</select></label>
        </div>
        <CodeLines source={code} current={frame.line} />
        {mode === 'for' && <div className="py-range-values" aria-label="rangeが渡す値">
          <b>rangeが渡す順番</b><ol>{Array.from({ length: days }, (_, index) => index + 1).map(day =>
            <li key={day} aria-current={frame.day === day && frame.completed < day ? 'step' : undefined} data-taken={frame.day !== undefined && day <= frame.day}>{day}</li>)}</ol>
        </div>}
      </div>
      <div className="py-result" role="status">
        <h4>{frame.line ? `${frame.line}行目で起きたこと` : '実行前'}</h4>
        <div className="py-value-cards"><div data-updated={frame.update === 'day'}><span>変数 day</span><b>{frame.day ?? '未代入'}</b></div>
          <div data-updated={frame.update === 'total'}><span>変数 total</span><b>{frame.total === undefined ? '未代入' : `${frame.total}円`}</b></div></div>
        <p className="py-trace-expression"><code>{frame.expression ?? '—'}</code></p>
        <p className="py-loop-note">{frame.message}</p>
        <div className="py-loop-output">{frame.output ? <output aria-label="printの出力">{frame.total}</output> : <span className="py-note">出力待ち</span>}</div>
        <table className="py-table"><thead><tr><th scope="col">day</th><th scope="col">足す額</th><th scope="col">total</th></tr></thead>
          <tbody>{Array.from({ length: days }, (_, index) => index + 1).map(day => <tr key={day} data-active={frame.update === 'total' && frame.day === day}>
            <th scope="row">{day}日目</th><td>{day <= frame.completed ? `${day * 10}円` : '—'}</td><td>{day <= frame.completed ? `${total(day)}円` : '—'}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
    <StepControls step={step} last={frames.length - 1} move={setStep} />
  </section>;
}
