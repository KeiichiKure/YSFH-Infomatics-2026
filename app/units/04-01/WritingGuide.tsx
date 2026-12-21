import Image from 'next/image';
import codeCell from '@/public/images/04-01/colab-code-cell.png';

const officialIntro = 'https://colab.research.google.com/notebooks/intro.ipynb?hl=ja';

export function ColabGuide() {
  return <div className="py-colab-guide">
    <div>
      <h3>Google Colaboratoryで何ができる？</h3>
      <p>Google Colaboratoryは、ブラウザーでPythonを書いて実行できるGoogleのサービスです。短く「Colab」と呼びます。実行はGoogle側のコンピュータで行われるので、この授業を始めるために自分の端末へPythonを入れる必要はありません。</p>
      <p>開くファイルは<span className="py-term">ノートブック</span>です。ページには、問題や説明を読む「テキストセル」と、書いたPythonを実行できる「コードセル」が並びます。セルは1つずつ実行でき、結果は入力欄の下に出ます。</p>
    </div>
    <figure className="py-colab-figure">
      <div className="py-colab-image">
        <Image src={codeCell} alt="Colabのコードセル。左に三角の実行ボタン、右にコード、下に86400という実行結果が表示されている。" />
        <span className="py-colab-outline" data-area="run" aria-hidden="true"><i>1</i></span>
        <span className="py-colab-outline" data-area="code" aria-hidden="true"><i>2</i></span>
        <span className="py-colab-outline" data-area="output" aria-hidden="true"><i>3</i></span>
      </div>
      <figcaption>
        <ol>
          <li><span aria-hidden="true">1</span><div><b>実行ボタン</b><p>左の「▶」で、このセルを実行します。</p></div></li>
          <li><span aria-hidden="true">2</span><div><b>コード欄</b><p>ここをクリックして、Pythonを書きます。</p></div></li>
          <li><span aria-hidden="true">3</span><div><b>出力欄</b><p>実行した結果やエラーが、ここに出ます。</p></div></li>
        </ol>
        <p className="py-note">画面例　<a href={officialIntro} target="_blank" rel="noreferrer">Google公式「Colabへようこそ」 ↗</a></p>
      </figcaption>
    </figure>
  </div>;
}

const rulePairs = [
  { heading: '名前は小文字', correct: 'print("こんにちは")', incorrect: 'Print("こんにちは")', explanation: '先頭がpかPかを比べよう。Pythonは大文字と小文字を区別します。' },
  { heading: '文字列は同じ引用符で囲む', correct: 'print("こんにちは")', incorrect: 'print("こんにちは\')', explanation: '文字をはさむ記号の形をそろえます。半角の " 同士か、半角の \' 同士です。' },
  { heading: '記号は半角で書く', correct: 'print("こんにちは")', incorrect: 'print（"こんにちは"）', explanation: '括弧の幅を比べよう。引用符の内側にある日本語はそのままで大丈夫です。' },
  { heading: '中で動く処理は字下げする', correct: 'if score >= 80:\n    print("合格")', incorrect: 'if score >= 80:\nprint("合格")', explanation: '2行目の開始位置を比べます。条件が成り立つときに行う処理を、半角スペース4個分ずらします。' },
];

export function RuleExamples() {
  return <div className="py-rule-examples">
    {rulePairs.map(rule => <section className="py-rule-example" key={rule.heading}>
      <h3>{rule.heading}</h3>
      <div className="py-duo">
        <div data-example="correct"><b>✓ 正しい例</b><pre><code>{rule.correct}</code></pre></div>
        <div data-example="incorrect"><b>× 間違った例</b><pre><code>{rule.incorrect}</code></pre></div>
      </div>
      <p>{rule.explanation}</p>
    </section>)}
  </div>;
}
