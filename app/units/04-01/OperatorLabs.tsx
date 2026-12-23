'use client';

import { useState } from 'react';
import { CodeLines, ConsoleOutput, StepControls, ValueMove } from './TraceUi';

type Question = {
  label: string;
  expression: string;
  choices: string[];
  answer: string;
  reason: string;
  context?: string;
  output?: string;
  comparisonResults?: Record<string, string>;
};

const arithmetic: Question[] = [
  { label: '足し算', expression: 'print(8 + 3)', choices: ['5', '11', '24'], answer: '11', reason: '+ は足し算。8に3を足すと11になります。' },
  { label: '引き算', expression: 'print(8 - 3)', choices: ['5', '11', '24'], answer: '5', reason: '- は引き算。8から3を引くと5です。' },
  { label: '掛け算', expression: 'print(8 * 3)', choices: ['11', '24', '83'], answer: '24', reason: '* は掛け算。8を3つ分足すと24です。' },
  { label: '割り算', expression: 'print(8 / 2)', choices: ['4', '4.0', '16'], answer: '4.0', reason: '/ は割り算。割り切れたときも、Pythonでは小数を扱えるfloat型で4.0と表示されます。' },
  { label: '切り捨て除算', expression: 'print(11 // 4)', choices: ['2', '3', '2.75'], answer: '2', reason: '11 ÷ 4 は2.75です。// はその結果以下の最大の整数を返すので2。3は余りです。' },
  { label: '余り', expression: 'print(11 % 4)', choices: ['2', '3', '2.75'], answer: '3', reason: '11 = 4 × 2 + 3。4が2組できて、3が残ります。% で求めるのは残った3です。' },
  { label: 'べき乗', expression: 'print(3 ** 4)', choices: ['7', '12', '81'], answer: '81', reason: '** はべき乗。3を4回掛け合わせるので、3 × 3 × 3 × 3 = 81です。' },
  { label: '計算の順番', expression: 'print(2 + 3 * 4)', choices: ['14', '20', '24'], answer: '14', reason: '先に 3 * 4 を計算して12、次に2を足して14。足し算を先にしたいときは (2 + 3) * 4 と書きます。' },
];

const conditionChoices = ['TRUE', 'FALSE', 'エラーとなる'];

const conditionResults: Question[] = [
  { label: 'score = 85', expression: 'score = 85\nprint(score >= 80)', choices: conditionChoices, answer: 'TRUE', output: 'True', reason: 'scoreは85。85 >= 80は成り立つので、Trueが表示されます。' },
  { label: 'score = 80', expression: 'score = 80\nprint(score >= 80)', choices: conditionChoices, answer: 'TRUE', output: 'True', reason: '「以上」には80点ちょうどを含みます。80 >= 80は成り立つので、Trueが表示されます。' },
  { label: 'score = 79', expression: 'score = 79\nprint(score >= 80)', choices: conditionChoices, answer: 'FALSE', output: 'False', reason: 'scoreは79。79は80未満なので、79 >= 80は成り立たず、Falseが表示されます。' },
  {
    label: '= を使った条件',
    expression: 'score = 80\nif score = 80:\n    print("80点です")',
    choices: conditionChoices,
    answer: 'エラーとなる',
    output: 'SyntaxError: invalid syntax',
    reason: '1行目の = は、scoreに80を入れる代入です。2行目で「scoreが80と等しい」を調べるには、if score == 80: と書きます。',
  },
];

const comparison: Question[] = [
  { label: '等しい', expression: '4 □ 4', choices: ['=', '==', '!='], answer: '==', reason: '4と4は同じなので == で True になります。= は代入、!= は「等しくない」です。' },
  { label: '等しくない', expression: '4 □ 7', choices: ['==', '!=', '>'], answer: '!=', reason: '左右の値が違うとき、!= は True になります。== は値が同じときに True です。' },
  { label: '不等号の向き', expression: '5 □ 8', choices: ['<', '>', '=='], answer: '<', reason: '< は「左が右より小さい」。不等号の開いている側に、大きい数が来ます。' },
  {
    label: '80以下（80も含む）',
    context: 'scoreが79と80のときはTRUE、81のときはFALSEになる記号を選ぼう。',
    expression: 'score □ 80',
    choices: ['<', '<=', '>='],
    answer: '<=',
    comparisonResults: {
      '<': '79点 → True\n80点 → False\n81点 → False',
      '<=': '79点 → True\n80点 → True\n81点 → False',
      '>=': '79点 → False\n80点 → True\n81点 → True',
    },
    reason: '<= は「以下」。80より小さい点数も、ちょうど80点も範囲に入ります。',
  },
  {
    label: '3以上（3も含む）',
    context: '個数を表すcountが3と4のときはTRUE、2のときはFALSEになる記号を選ぼう。',
    expression: 'count □ 3',
    choices: ['>', '>=', '<='],
    answer: '>=',
    comparisonResults: {
      '>': '2個 → False\n3個 → False\n4個 → True',
      '>=': '2個 → False\n3個 → True\n4個 → True',
      '<=': '2個 → True\n3個 → True\n4個 → False',
    },
    reason: '>= は「以上」。3より多い場合と、ちょうど3個の場合の両方が範囲に入ります。',
  },
];

const logic: Question[] = [
  {
    label: 'and｜両方',
    context: '数学も英語も70点以上なら合格です。math_scoreは数学、english_scoreは英語の点数です。',
    expression: 'math_score = 75\nenglish_score = 65\n\nprint(math_score >= 70 and english_score >= 70)',
    choices: ['TRUE', 'FALSE'],
    answer: 'FALSE',
    reason: '数学は75点で70点以上なのでTrue。英語は65点で70点に届かないのでFalse。andは両方がTrueのときだけTrueです。',
  },
  {
    label: 'or｜少なくとも一方',
    context: '本試験か再試験のいずれかで80点以上なら合格です。retake_scoreは再試験の点数です。',
    expression: 'score = 75\nretake_score = 85\n\nprint(score >= 80 or retake_score >= 80)',
    choices: ['TRUE', 'FALSE'],
    answer: 'TRUE',
    reason: '本試験の75点は条件を満たさずFalse。再試験の85点は条件を満たすのでTrue。orは少なくとも一方がTrueならTrueです。',
  },
  {
    label: 'not｜反対',
    context: '80点以上なら合格です。補習が必要なのは、合格の条件が成り立たないときです。',
    expression: 'score = 75\n\nprint(not (score >= 80))',
    choices: ['TRUE', 'FALSE'],
    answer: 'TRUE',
    reason: '75点は80点以上ではないので、括弧の中はFalse。notで反対のTrueになり、補習が必要です。',
  },
];

function ExpressionQuiz({ id, title, questionText, questions, comparisonQuestions }: {
  id: string; title: string; questionText: string; questions: Question[]; comparisonQuestions?: Question[];
}) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const allQuestions = comparisonQuestions ? [...questions, ...comparisonQuestions] : questions;
  const question = allQuestions[index];
  const comparisonMode = index >= questions.length;
  const choice = answers[index];
  const correct = choice === question.answer;
  const correctCount = allQuestions.filter((item, number) => answers[number] === item.answer).length;

  function questionButtons(items: Question[], offset = 0) {
    return <div className="py-actions py-question-nav" aria-label="問題を選ぶ">
      {items.map((item, number) => <button key={item.label} type="button" aria-pressed={number + offset === index}
        onClick={() => setIndex(number + offset)}>{item.label}</button>)}
    </div>;
  }

  return <section className="py-lab" aria-labelledby={id}>
    <h3 id={id}>{title}</h3>
    {comparisonQuestions ? <>
      <p><code>score &gt;= 80</code>のように、成り立つかどうかを調べる式を<span className="py-term">条件式</span>といいます。成り立てば<code>True</code>、成り立たなければ<code>False</code>です。<code>print()</code>で判定結果を表示できます。</p>
      <div className="py-lab-grid">
        <div className="py-controls"><h4>条件式の結果を予想する</h4>{questionButtons(questions)}</div>
        <div className="py-controls"><h4 id="comparison-title">記号を入れて、条件を成り立たせる</h4>{questionButtons(comparisonQuestions, questions.length)}</div>
      </div>
    </> : questionButtons(questions)}
    <div className="py-lab-grid">
      <div className="py-controls">
        {question.context && <p>{question.context}</p>}
        {comparisonMode ? (!question.context && <p>□に入れるとTRUEになる記号はどれ？</p>) : <p>{questionText}</p>}
        <pre className="py-code"><code>{question.expression}</code></pre>
        <div className="py-actions py-answer-options" aria-label="答えの選択肢">
          {question.choices.map(option => <button type="button" key={option} aria-pressed={choice === option}
            onClick={() => setAnswers(previous => ({ ...previous, [index]: option }))}><code>{option}</code></button>)}
        </div>
      </div>
      <div className="py-result" role="status" data-kind={choice ? (correct ? 'correct' : 'error') : undefined}>
        <h4>答えと理由</h4>
        {choice ? <><p>{correct ? `✓ 正解。${question.answer}` : `× ${choice}を選びました。答えは${question.answer}です。`}</p>
          {question.output && <ConsoleOutput value={question.output} error={question.answer === 'エラーとなる'} />}
          {comparisonMode && <pre><code>{question.expression.replace('□', choice)}{question.comparisonResults
            ? '\n' + question.comparisonResults[choice]
            : ' → ' + (choice === '=' ? 'SyntaxError' : correct ? 'True' : 'False')}</code></pre>}
          <p>{question.reason}</p></> : <p>左の式を読んで、予想した答えを選ぼう。</p>}
      </div>
    </div>
    <p className="py-note" aria-live="polite">{correctCount === allQuestions.length ? '✓ 全ての問題で答えを確かめました。' : `正解 ${correctCount} / ${allQuestions.length}`}</p>
    {comparisonQuestions && <p><code>True</code>になったときに処理するのが <code>if</code> です。<a className="py-text-link" href="#branch">第5節で、選んだ条件式と実行行を確かめる</a></p>}
  </section>;
}

export function ArithmeticQuiz() {
  return <ExpressionQuiz id="arithmetic-title" title="計算の結果を予想する" questionText="printは何を表示する？" questions={arithmetic} />;
}

export function ComparisonQuiz() {
  return <ExpressionQuiz id="truth-title" title="条件が「成り立つ」とは？"
    questionText="このプログラムの実行結果はどれ？" questions={conditionResults} comparisonQuestions={comparison} />;
}

export function LogicQuiz() {
  return <ExpressionQuiz id="logic-title" title="条件をつなぐ｜and・or・not" questionText="左右の条件や括弧の中を先に調べよう。式全体の答えはTRUEとFALSEのどちら？" questions={logic} />;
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
