'use client';

import Image from 'next/image';
import { useRef, useState, type ReactNode } from 'react';
import celebratingMascot from '@/public/mascots/student-celebrating.png';
import { CodeLines, ConsoleOutput, StepControls, ValueMove } from './TraceUi';

type Question = {
  label: string;
  expression: string;
  choices: string[];
  answer: string;
  reason: string;
  context?: string;
  output?: string;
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
  { label: '第1問', expression: 'score = 85\nprint(score == 80)', choices: conditionChoices, answer: 'FALSE', output: 'False', reason: '== は左右の値が等しいかを調べます。85と80は等しくないので、Falseです。' },
  { label: '第2問', expression: 'score = 60\nprint(score != 80)', choices: conditionChoices, answer: 'TRUE', output: 'True', reason: '!= は左右の値が異なるかを調べます。60と80は異なるので、Trueです。' },
  {
    label: '第3問',
    expression: 'score = 100\nprint(score = 80)',
    choices: conditionChoices,
    answer: 'エラーとなる',
    output: "TypeError: 'score' is an invalid keyword argument for print()",
    reason: 'printの括弧内の score = 80 は、scoreという名前を付けて値を渡す書き方です。printはその名前を受け付けないのでエラーになります。等しいかを調べるときは print(score == 80) と書きます。',
  },
  { label: '第4問', expression: 'score = 79\nprint(score < 80)', choices: conditionChoices, answer: 'TRUE', output: 'True', reason: '< は左の値が右より小さいかを調べます。79は80未満なので、Trueです。' },
  { label: '第5問', expression: 'score = 80\nprint(score > 80)', choices: conditionChoices, answer: 'FALSE', output: 'False', reason: '> は左の値が右より大きいかを調べます。80ちょうどは80より大きくないので、Falseです。' },
  { label: '第6問', expression: 'score = 80\nprint(score <= 80)', choices: conditionChoices, answer: 'TRUE', output: 'True', reason: '<= は「以下」を表します。80以下には80ちょうども含まれるので、Trueです。' },
  { label: '第7問', expression: 'score = 79\nprint(score >= 80)', choices: conditionChoices, answer: 'FALSE', output: 'False', reason: '>= は「以上」を表します。79は80に届かないので、Falseです。' },
  {
    label: '第8問',
    context: '数学も英語も70点以上なら合格です。math_scoreは数学、english_scoreは英語の点数です。',
    expression: 'math_score = 75\nenglish_score = 65\n\nprint(math_score >= 70 and english_score >= 70)',
    choices: conditionChoices,
    answer: 'FALSE',
    output: 'False',
    reason: '数学は75点で70点以上なのでTrue。英語は65点で70点に届かないのでFalse。andは両方がTrueのときだけTrueです。',
  },
  {
    label: '第9問',
    context: '本試験か再試験のいずれかで80点以上なら合格です。retake_scoreは再試験の点数です。',
    expression: 'score = 75\nretake_score = 85\n\nprint(score >= 80 or retake_score >= 80)',
    choices: conditionChoices,
    answer: 'TRUE',
    output: 'True',
    reason: '本試験の75点は条件を満たさずFalse。再試験の85点は条件を満たすのでTrue。orは少なくとも一方がTrueならTrueです。',
  },
  {
    label: '第10問',
    context: '80点以上なら合格です。補習が必要なのは、合格の条件が成り立たないときです。',
    expression: 'score = 75\n\nprint(not (score >= 80))',
    choices: conditionChoices,
    answer: 'TRUE',
    output: 'True',
    reason: '75点は80点以上ではないので、括弧の中はFalse。notで反対のTrueになり、補習が必要です。',
  },
];

function ExpressionQuiz({ id, title, questionText, questions, introduction }: {
  id: string; title: string; questionText: string; questions: Question[]; introduction?: ReactNode;
}) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const prompt = useRef<HTMLParagraphElement>(null);
  const question = questions[index];
  const choice = answers[index];
  const correct = choice === question.answer;
  const answered = Object.keys(answers).length;
  const correctCount = questions.filter((item, number) => answers[number] === item.answer).length;
  const accuracy = answered ? Math.round(100 * correctCount / answered) + '%' : '—';
  const complete = correctCount === questions.length;

  function nextQuestion() {
    setIndex(index + 1);
    requestAnimationFrame(() => prompt.current?.focus());
  }

  return <section className="py-lab" aria-labelledby={id}>
    <h3 id={id}>{title}</h3>
    {introduction}
    <div className="py-actions py-question-nav" aria-label="問題を選ぶ">
      {questions.map((item, number) => <button key={item.label} type="button" aria-pressed={number === index}
        onClick={() => setIndex(number)}>{item.label}</button>)}
    </div>
    <div className="py-lab-grid">
      <div className="py-controls">
        {question.context && <p>{question.context}</p>}
        <p ref={prompt} tabIndex={-1} className="py-quiz-prompt">{questionText}</p>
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
          <p>{question.reason}</p></> : <p>左の式を読んで、予想した答えを選ぼう。</p>}
      </div>
    </div>
    <div className="py-quiz-footer">
      <dl className="py-quiz-progress" aria-label="クイズの進み具合" aria-live="polite">
        <div><dt>回答済み</dt><dd>{answered} / {questions.length}</dd></div>
        <div><dt>正解</dt><dd>{correctCount} / {questions.length}</dd></div>
        <div><dt>残り</dt><dd>{questions.length - answered}</dd></div>
        <div><dt>正答率</dt><dd key={accuracy} className={answered ? 'py-quiz-rate' : undefined}>{accuracy}</dd></div>
      </dl>
      <div className="py-actions py-quiz-next">
        <span>第{index + 1}問 / 全{questions.length}問</span>
        <button className="py-primary" type="button" disabled={choice === undefined || index === questions.length - 1} onClick={nextQuestion}>次の問題へ →</button>
      </div>
      {complete && <div className="py-quiz-celebration" role="status">
        <span aria-hidden="true">✦</span><strong>全問正解！</strong>
        <Image src={celebratingMascot} width={50} height={50} alt="" />
      </div>}
    </div>
  </section>;
}

export function ArithmeticQuiz() {
  return <ExpressionQuiz id="arithmetic-title" title="計算の結果を予想する" questionText="printは何を表示する？" questions={arithmetic} />;
}

export function ComparisonQuiz() {
  return <ExpressionQuiz id="truth-title" title="条件式の結果を予想する"
    introduction={<p>条件式は、条件が成り立つかどうかを調べる式です。成り立つと<code>True</code>、成り立たないと<code>False</code>になります。<code>print()</code>の括弧内にある記号を読み、何が表示されるか予想しよう。</p>}
    questionText="このプログラムの実行結果はどれ？" questions={conditionResults} />;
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
