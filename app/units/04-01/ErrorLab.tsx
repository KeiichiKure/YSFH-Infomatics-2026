'use client';

import { useState } from 'react';
import { CodeLines, ConsoleOutput } from './TraceUi';

const cases = [
  { label: '表示の例1', source: 'print(Hello World!)', line: 1, output: '    print(Hello World!)\n          ^^^^^^^^^^^^\nSyntaxError: invalid syntax', explanation: 'SyntaxErrorは、Pythonが文の形を読み取れないという知らせです。このコードは、表示したい Hello World! を引用符で囲んでいません。', fix: 'print("Hello World!")' },
  { label: '表示の例2', source: 'Print("Hello World!")', line: 1, output: "NameError: name 'Print' is not defined", explanation: 'NameErrorは、その名前が見つからないという意味です。Pythonは大文字と小文字を区別します。ここでは、表示する関数の名前をすべて小文字にします。', fix: 'print("Hello World!")', link: { href: '#variables', text: '第3節で変数の名前を学ぶ' } },
  { label: '表示の例3', source: 'print（"Hello World!"）', line: 1, output: "    print（\"Hello World!\"）\n         ^\nSyntaxError: invalid character '（' (U+FF08)", explanation: 'invalid characterは、ここでは使えない文字があるという意味です。最初に示されたのは全角の開き括弧です。閉じ括弧も全角なので、左右とも半角に直します。', fix: 'print("Hello World!")' },
  { label: '判定の例1', source: 'if 80 >= 80:\nprint("合格")', line: 2, output: "IndentationError: expected an indented block after 'if' statement on line 1", explanation: '1行目のifに続く処理には字下げが必要です。2行目を半角スペース4個分右にずらし、ifの中の処理だと示します。', fix: 'if 80 >= 80:\n    print("合格")', link: { href: '#indent', text: 'インデントの位置を見る' } },
  { label: '判定の例2', source: 'score = 79\nif score <= 80:\n    print("合格")\nelse:\n    print("不合格")', line: 3, output: '合格', explanation: '「80点以上を合格」にしたい場面では、79点で「合格」になるのは論理エラーです。Pythonは書かれたとおりに処理できます。<= は「以下」を表すので、条件を >= に直します。', fix: 'if score >= 80:', link: { href: '#branch', text: '第5節で条件式の動きを追う' } },
];

export function ErrorLab() {
  const [index, setIndex] = useState(0);
  const [stage, setStage] = useState(0);
  const example = cases[index];
  return <section className="py-error-lab py-lab" aria-labelledby="error-lab-title">
    <h3 id="error-lab-title">エラーを出して、メッセージから原因を探る</h3>
    <p>ノートブックの例を選び、読み取り専用のコードを実行してみよう。表示はPythonで実行したときの例です。</p>
    <div className="py-actions" aria-label="試す例">{cases.map((item, number) => <button key={item.label} type="button" aria-pressed={index === number}
      onClick={() => { setIndex(number); setStage(0); }}>{item.label}</button>)}</div>
    <div className="py-lab-grid">
      <div className="py-controls"><CodeLines source={example.source} current={stage ? example.line : undefined} />
        <button className="py-primary" type="button" onClick={() => setStage(1)}>▶ 実行する</button></div>
      <div className="py-controls">
        <ConsoleOutput value={stage ? example.output : undefined} error={stage > 0 && index < 4} />
        {stage === 1 && <div className="py-error-prompt"><p>{index === 4 ? '80点以上を合格にしたいとき、この出力でよいかな？ コードの記号を見て考えよう。' : '最後の行を読んで、どこが間違っているか分かりますか？'}</p>
          <div className="py-actions"><button type="button" onClick={() => setStage(2)}>分かったので確認する</button><button type="button" onClick={() => setStage(2)}>解説を見る</button></div></div>}
      </div>
    </div>
    {stage === 2 && <div className="py-duo py-error-explanation" role="status">
      <div><h4>メッセージの読み方</h4><p>{example.explanation}</p>{example.link && <a className="py-text-link" href={example.link.href}>{example.link.text}</a>}</div>
      <div><h4>こう直す</h4><pre className="py-code"><code>{example.fix}</code></pre></div>
    </div>}
  </section>;
}
