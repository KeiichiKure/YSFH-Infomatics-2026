'use client';

import { useState } from 'react';
import { CodeLines, ConsoleOutput, StepControls, ValueMove } from './TraceUi';

type Question = { label: string; expression: string; choices: string[]; answer: string; reason: string };

const arithmetic: Question[] = [
  { label: '足し算', expression: 'print(8 + 3)', choices: ['5', '11', '24'], answer: '11', reason: '+ は足し算。8に3を足すと11になります。' },
  { label: '引き算', expression: 'print(8 - 3)', choices: ['5', '11', '24'], answer: '5', reason: '- は引き算。8から3を引くと5です。' },
  { label: '掛け算', expression: 'print(8 * 3)', choices: ['11', '24', '83'], answer: '24', reason: '* は掛け算。8を3つ分足すと24です。' },
  { label: '割り算', expression: 'print(8 / 2)', choices: ['4', '4.0', '16'], answer: '4.0', reason: '/ は割り算。割り切れたときも、Pythonでは小数を扱えるfloat型で4.0と表示されます。' },
  { label: '余り', expression: 'print(8 % 3)', choices: ['2', '3', '6'], answer: '2', reason: '% は割った余り。8から3を2回引くと2が残ります。' },
  { label: '計算の順番', expression: 'print(2 + 3 * 4)', choices: ['14', '20', '24'], answer: '14', reason: '先に 3 * 4 を計算して12、次に2を足して14。足し算を先にしたいときは (2 + 3) * 4 と書きます。' },
];

const comparison: Question[] = [
  { label: '等しい', expression: '4 □ 4', choices: ['=', '==', '!='], answer: '==', reason: '4と4は同じなので == で True になります。= は代入、!= は「等しくない」です。' },
  { label: '等しくない', expression: '4 □ 7', choices: ['==', '!=', '>'], answer: '!=', reason: '左右の値が違うとき、!= は True になります。== は値が同じときに True です。' },
  { label: '不等号の向き', expression: '5 □ 8', choices: ['<', '>', '=='], answer: '<', reason: '< は「左が右より小さい」。不等号の開いている側に、大きい数が来ます。' },
  { label: 'ちょうど80も含む', expression: '80 □ 80', choices: ['>', '>=', '<'], answer: '>=', reason: '>= は「左が右以上」。左右が同じでも True になります。> だと False です。' },
  { label: 'ちょうど3も含む', expression: '3 □ 3', choices: ['<', '>', '<='], answer: '<=', reason: '<= は「左が右以下」。3ちょうどを含めるなら「=」が付いたこの記号です。' },
];

const logic: Question[] = [
  { label: 'and｜両方', expression: '70 >= 60 and 70 >= 80', choices: ['True', 'False'], answer: 'False', reason: '70点は60点以上ですが、80点以上ではありません。andは両方が成り立つときだけTrueです。' },
  { label: 'or｜少なくとも一方', expression: '70 >= 60 or 70 >= 80', choices: ['True', 'False'], answer: 'True', reason: '右側はFalseですが、左側はTrueです。orは少なくとも一方がTrueならTrueです。両方がTrueでも成り立ちます。' },
  { label: 'not｜反対', expression: 'not (70 >= 80)', choices: ['True', 'False'], answer: 'True', reason: 'まず括弧の中を判定します。70は80以上ではないのでFalse。notでそれを反対にするとTrueです。' },
];

function ExpressionQuiz({ id, title, questionText, questions, comparisonMode = false }: {
  id: string; title: string; questionText: string; questions: Question[]; comparisonMode?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const question = questions[index];
  const choice = answers[index];
  const correct = choice === question.answer;
  const allCorrect = questions.every((item, number) => answers[number] === item.answer);

  return <section className="py-lab" aria-labelledby={id}>
    <h3 id={id}>{title}</h3>
    <div className="py-actions py-question-nav" aria-label="問題を選ぶ">
      {questions.map((item, number) => <button key={item.label} type="button" aria-pressed={number === index} onClick={() => setIndex(number)}>{item.label}</button>)}
    </div>
    <div className="py-lab-grid">
      <div className="py-controls">
        <p>{questionText}</p>
        <pre className="py-code"><code>{question.expression}</code></pre>
        <div className="py-actions py-answer-options" aria-label="答えの選択肢">
          {question.choices.map(option => <button type="button" key={option} aria-pressed={choice === option}
            onClick={() => setAnswers(previous => ({ ...previous, [index]: option }))}><code>{option}</code></button>)}
        </div>
      </div>
      <div className="py-result" role="status" data-kind={choice ? (correct ? 'correct' : 'error') : undefined}>
        <h4>答えと理由</h4>
        {choice ? <><p>{correct ? `✓ 正解。${question.answer}` : `× ${choice}を選びました。答えは${question.answer}です。`}</p>
          {comparisonMode && <pre><code>{question.expression.replace('□', choice)} → {choice === '=' ? 'SyntaxError' : correct ? 'True' : 'False'}</code></pre>}
          <p>{question.reason}</p></> : <p>左の式を読んで、予想した答えを選ぼう。</p>}
      </div>
    </div>
    <p className="py-note" aria-live="polite">{allCorrect ? '✓ 全ての問題で答えを確かめました。' : `正解 ${questions.filter((item, number) => answers[number] === item.answer).length} / ${questions.length}`}</p>
    {comparisonMode && <p><code>True</code>になったときに処理するのが <code>if</code> です。<a className="py-text-link" href="#branch">第5節で、選んだ条件式と実行行を確かめる</a></p>}
  </section>;
}

export function ArithmeticQuiz() {
  return <ExpressionQuiz id="arithmetic-title" title="計算の結果を予想する" questionText="printは何を表示する？" questions={arithmetic} />;
}

export function ComparisonQuiz() {
  const [points, setPoints] = useState(85);
  return <>
    <section className="py-lab" aria-labelledby="truth-title">
      <h3 id="truth-title">条件が「成り立つ」とは？</h3>
      <p>条件は、答えが「はい」か「いいえ」で決まる問いです。Pythonでは「はい」を <code>True</code>、「いいえ」を <code>False</code> と表します。</p>
      <div className="py-lab-grid"><div className="py-controls"><h4>「80点以上ですか？」</h4><div className="py-actions">
        {[85, 75].map(value => <button key={value} type="button" aria-pressed={points === value} onClick={() => setPoints(value)}>{value}点で確かめる</button>)}
      </div><pre className="py-code"><code>{points} &gt;= 80</code></pre></div>
      <div className="py-result" role="status"><h4>{points >= 80 ? 'True｜はい' : 'False｜いいえ'}</h4><p>{points}点は80点以上{points >= 80 ? 'です。条件が成り立ちます。' : 'ではありません。条件は成り立ちません。'}</p></div></div>
    </section>
    <ExpressionQuiz id="comparison-title" title="記号を入れて、条件を成り立たせる" questionText="□に入れると「はい」になる記号はどれ？" questions={comparison} comparisonMode />
  </>;
}

export function LogicQuiz() {
  return <ExpressionQuiz id="logic-title" title="条件をつなぐ｜and・or・not" questionText="左右の条件や括弧の中を先に調べよう。式全体の答えはTrueとFalseのどちら？" questions={logic} />;
}

const assignmentFrames = [
  { line: 0, area: '未代入', title: '実行前', expression: '—', text: '始めるを押して、右の式を計算するところから追いかけよう。' },
  { line: 1, area: '未代入', title: '1行目｜右辺を計算', expression: '5 × 4 = 20', text: 'まず、= の右側を計算します。5かける4は20です。' },
  { line: 1, area: '20', title: '1行目｜左の変数に入れる', expression: '5 × 4 → 20', text: '計算できた20を、左側のareaに入れます。', from: '計算結果', to: '変数 area', token: '20', direction: 'left' },
  { line: 2, area: '20', title: '2行目｜右のareaを読み取る', expression: 'area + 1 → 20 + 1', text: '右のareaには20が入っています。その20を取り出して、右側の式に使います。左のareaにはまだ20が入っています。', from: '変数 area', to: '右の式', token: '20' },
  { line: 2, area: '20', title: '2行目｜足し算', expression: '20 + 1 = 21', text: '取り出した20に1を足します。答えは21です。' },
  { line: 2, area: '21', title: '2行目｜areaを更新', expression: '20 → 21', text: '右で計算できた21を左側のareaに入れます。これでareaの値が21になります。', from: '計算結果', to: '変数 area', token: '21', direction: 'left' },
  { line: 3, area: '21', title: '3行目｜表示に使う値を読む', expression: 'print(area) → print(21)', text: 'printの括弧の中にあるareaが、今はどんな値かを読み取ります。', from: '変数 area', to: 'printの括弧', token: '21' },
  { line: 3, area: '21', title: '3行目｜出力欄に表示', expression: 'print(21)', text: '取り出した21が、実行結果に1行表示されました。', from: 'print', to: '実行結果', token: '21' },
] as const;

export function AssignmentLab() {
  const [step, setStep] = useState(0);
  const frame = assignmentFrames[step];
  return <section className="py-lab" aria-labelledby="assignment-title">
    <h3 id="assignment-title">右を計算し、左の変数に入れる</h3>
    <div className="py-lab-grid">
      <div className="py-controls"><CodeLines source={'area = 5 * 4\narea = area + 1\nprint(area)'} current={frame.line || undefined} />
        <ConsoleOutput value={step === 7 ? '21' : undefined} arrival={step === 7} />
      </div>
      <div className="py-result py-assignment-result" role="status">
        <h4>{frame.title}</h4>
        <div className="py-value-cards"><div data-updated={step === 2 || step === 5}><span>変数 area</span><b>{frame.area}</b></div>
          <div><span>右の式・表示する値</span><b>{frame.expression}</b></div></div>
        <div className="py-movement-slot">{'from' in frame && <ValueMove key={step} from={frame.from} to={frame.to} value={frame.token} direction={'direction' in frame ? frame.direction : undefined} />}</div>
        <p>{frame.text}</p>
      </div>
    </div>
    <StepControls step={step} last={assignmentFrames.length - 1} move={setStep} />
  </section>;
}
