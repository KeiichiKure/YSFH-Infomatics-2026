import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import thinkingMascot from '@/public/mascots/student-thinking.png';
import { CodeComparison, PrintWorkshop } from './CodeWorkshop';
import { BranchLab, LoopLab, SequenceLab, TypeLab } from './PracticeLabs';
import { UnitFrame } from './UnitFrame';
import { ColabGuide, RuleExamples } from './WritingGuide';
import { ArithmeticQuiz, AssignmentLab, ComparisonQuiz, LogicQuiz } from './OperatorLabs';
import { ErrorLab } from './ErrorLab';
import { ForPrimer, JumpLab, WhilePrimer } from './RepeatLabs';
import { colabEntry, sections } from './lesson-data';
import './programming.css';

const title = '04-01 プログラミングの基本｜理数情報ラボ';
const description = 'Pythonの最初の1行から、演算・変数・順次・分岐・反復まで。例を試して、Colabで書いたコードの見直しに使える教材。';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images: [] },
  twitter: { title, description, images: [] },
};

function LessonSection({ index, children }: { index: number; children: ReactNode }) {
  const { id, title, pages } = sections[index];
  return <section className="py-section" id={id} aria-labelledby={`${id}-title`}>
    <div className="py-section-heading"><span className="py-section-number">{index + 1}</span>
      <h2 id={`${id}-title`}>{title}</h2><span className="py-textbook">教科書 {pages}</span></div>
    {children}
  </section>;
}

function Terms({ items }: { items: [string, string][] }) {
  return <aside className="py-terms"><h3>この節の重要語</h3>
    <dl>{items.map(([term, definition]) => <div key={term}><dt>{term}</dt><dd>{definition}</dd></div>)}</dl>
  </aside>;
}

function Details({ title, children }: { title: string; children: ReactNode }) {
  return <details className="py-details"><summary>{title}</summary><div>{children}</div></details>;
}

function ColabTask({ label, children }: { label: string; children: ReactNode }) {
  return <div className="py-colab-task"><h3>{label}</h3>{children}</div>;
}

export default function ProgrammingUnit() {
  return <UnitFrame header={<header className="site-header py-header">
    <Link className="brand" href="/"><span className="brand-mark" aria-hidden="true">01</span><span>理数情報ラボ</span></Link>
    <span className="lesson-progress">04-01 · プログラミングの基本</span>
  </header>} navigation={<nav aria-label="単元内メニュー">
    <ol>{sections.map((section, index) => <li key={section.id}><a href={`#${section.id}`}><span>{index + 1}</span>{section.title}</a></li>)}</ol>
    <a className="py-menu-compare" href="#compare">コードの比較へ</a>
    <Link href="/">← 単元一覧</Link>
  </nav>}>
    <section className="py-hero" aria-labelledby="unit-title">
      <div>
        <p className="py-unit-meta"><span>04-01</span><span>2026年度</span><span>教科書 P90〜99</span></p>
        <h1 id="unit-title">プログラミングの基本</h1>
        <p>短いPythonのコードを書いて、結果を予想し、確かめよう。Colabで止まったときは、困ったところに戻って練習できます。</p>
        <div className="py-actions py-hero-actions">
          <a className="py-primary" href="#start">最初の1行から</a>
          <a href="#compare">コードの比較へ</a>
          <a href={colabEntry} target="_blank" rel="noreferrer">Colabを開く <span aria-label="新しいタブ">↗</span></a>
        </div>
      </div>
      <aside className="py-mission">
        <h2>今日のミッション</h2>
        <p>1か所変えると、結果はどう変わる？ コードのその行を指して説明しよう。</p>
        <div><Image src={thinkingMascot} alt="" priority /><p>困ったら、エラーメッセージの最終行を手がかりに、直す場所を1つ選ぼう。</p></div>
      </aside>
      <ol className="py-paths" aria-label="取り組み方">
        <li><a href="#start"><span>初めてなら</span><b>Colabで実行してみる →</b></a></li>
        <li><a href="#rules"><span>赤いエラーが出たら</span><b>記号や字下げを見直す →</b></a></li>
        <li><a href="#branch"><span>動くのに結果が違ったら</span><b>分岐の境目を試す →</b></a></li>
      </ol>
    </section>

    <LessonSection index={0}>
      <ColabGuide />
      <p>問題を解くための手順を<span className="py-term">アルゴリズム</span>といいます。その手順をコンピュータが実行できるようPythonで書いたものが<span className="py-term">プログラム</span>です。</p>
      <div className="py-flow" aria-label="入力、処理、出力の順に進む">
        <div><b>入力</b><span>個数を受け取る</span></div><span aria-hidden="true">→</span>
        <div><b>処理</b><span>単価 × 個数を計算する</span></div><span aria-hidden="true">→</span>
        <div><b>出力</b><span>合計金額を表示する</span></div>
      </div>
      <ColabTask label="配布されたノートブックで試そう">
        <ol>
          <li>Colabで「20_プログラミングの基本」を開き、最初の「入力してみよう」のコードセルをクリックします。</li>
          <li>コメントの下の行に <code>{'print("Hello World!")'}</code> と入力します。<code>print</code>はすべて小文字です。</li>
          <li>セルの左にある「▶」を押します。<kbd>Ctrl</kbd>＋<kbd>Enter</kbd>でも、このセルを実行できます。セルの下に <code>Hello World!</code> と出たら、引用符の内側だけを変えて再実行しましょう。</li>
        </ol>
      </ColabTask>
      <Details title="セルの場所や、実行後に見る場所がわからないとき">
        <p>ノートブックには、説明を読むセルと、Pythonを書くコードセルがあります。「▶」がある欄に入力します。実行結果はコードセルのすぐ下に出ます。最初の実行では接続に少し時間がかかることがあります。</p>
      </Details>
      <Details title="「# 入力してみよう」と書いてある行は何？">
        <p>この行は<span className="py-term">コメント</span>です。コメントには「ここに入力する」「この行で何をしている」など、人が読み返すためのメモを書きます。Pythonは引用符の外にある<code>#</code>から行末までを読み飛ばします。</p>
        <div className="py-duo py-comment-example">
          <div><b>Colabのコード欄</b><pre className="py-code"><code><span className="py-code-comment"># 入力してみよう</span>{'\nprint("Hello World!")'}</code></pre></div>
          <div><b>実行したときの出力</b><pre className="py-code"><code>Hello World!</code></pre></div>
        </div>
        <p><code># 入力してみよう</code>は残して、その下にコードを書こう。コメントの文字を変えても、表示は同じです。<code>{'print("# 入力してみよう")'}</code>と書くと、<code>#</code>は引用符の内側にあるので画面に表示されます。</p>
      </Details>
      <Details title="手順を図にする｜教科書P90〜92">
        <p>処理の順番を図にしたものの一つが<span className="py-term">フローチャート</span>です。矢印に沿って読みます。「もし雨が降ったら中止する」のように次の行き先を決める箇所は、ひし形の判断で表します。</p>
      </Details>
      <Terms items={[
        ['アルゴリズム', '問題を解くために、何をどの順で行うかを表した手順。'],
        ['プログラム', 'コンピュータが実行できるよう、処理を言語のルールに沿って記述したもの。'],
      ]} />
    </LessonSection>

    <LessonSection index={1}>
      <p>エラーが出たら、メッセージの末尾でエラーの種類を確認し、その上の行番号や <code>^</code> を手がかりに探します。示された場所と、その直前の閉じ括弧や引用符も見直しましょう。</p>
      <RuleExamples />
      <PrintWorkshop />
      <Details title="どの種類のエラーかを見分ける">
        <ErrorLab />
        <p className="py-note">英語のメッセージは表示例です。Pythonのバージョンによって細部が変わることがあります。</p>
      </Details>
      <aside className="py-colab-task" id="indent"><h3>インデントは、行頭の空白で処理のまとまりを示す</h3>
        <p>行の先頭を右へずらすことを「字下げ」または「インデント」と呼びます。<code>:</code>の次の行は、この授業では半角スペース4個分だけ右から始めます。</p>
        <div className="py-duo"><pre className="py-code"><code>{'if score >= 80:\n····print("合格")\nelse:\n····print("不合格")'}</code></pre><p>点1個は半角スペース1個です。Colabでは実際の空白を入れます。<code>else</code>は<code>if</code>と同じ左端です。このコードの動きは<a className="py-text-link" href="#branch">第5節の分岐</a>で追えます。</p></div>
      </aside>
      <CodeComparison />
      <Terms items={[
        ['インデント', '行頭の字下げ。Pythonでは、同じ処理のまとまりを表す。'],
        ['コメント', 'コードの意味などを書き添えたもの。文字列の外の#から行末までは実行されない。'],
        ['構文エラー', 'プログラムの文が言語の書き方のルールに合わないときに起きるエラー。'],
        ['論理エラー', '実行はできるが、処理の手順や条件が誤っていて意図した結果にならないこと。'],
      ]} />
    </LessonSection>

    <LessonSection index={2}>
      <p>Pythonで計算するときは、例えば掛け算の<code>×</code>を<code>*</code>と書きます。まず短い式で、記号を変えると答えがどう変わるか予想しよう。</p>
      <ArithmeticQuiz />
      <ComparisonQuiz />
      <LogicQuiz />
      <p id="variables"><span className="py-term">変数</span>は、値を取り出すための名前です。<code>area = 5 * 4</code>では右を計算し、その結果の20を<code>area</code>という名前で使えるようにします。これが<span className="py-term">代入</span>です。</p>
      <AssignmentLab />
      <Details title="= と == の違い、x = x + 1 の読み方">
        <p><code>=</code>は右の値を左の変数に入れる記号。<code>==</code>は左右が等しいかを調べる記号です。</p>
        <p><code>x</code>に5が入っているとき、<code>x = x + 1</code>は右で <code>5 + 1</code> を計算してから、<code>x</code>の値を6に更新します。</p>
      </Details>
      <Details title="算術・比較・論理演算子の早見表">
        <table className="py-table"><thead><tr><th scope="col">Pythonの記号</th><th scope="col">使い方</th></tr></thead><tbody>
          <tr><td><code>+ - * /</code></td><td>足す、引く、掛ける、割る</td></tr>
          <tr><td><code>{'// % **'}</code></td><td>割った結果を下の整数へ丸める、余り、べき乗。<code>7 // 3</code>は2、<code>7 % 3</code>は1、<code>2 ** 3</code>は8。</td></tr>
          <tr><td><code>== !=</code><br /><code>&lt; &gt; &lt;= &gt;=</code></td><td>等しい、等しくない。未満、より大きい、以下、以上。</td></tr>
          <tr><td><code>and or not</code></td><td>両方が真、少なくとも一方が真、真偽を反転。</td></tr>
        </tbody></table>
        <p>算術では、例えば <code>2 + 3 * 4</code> は掛け算を先に行って14です。<code>(2 + 3) * 4</code> と書くと、括弧を先に計算して20になります。</p>
      </Details>
      <section className="py-lab" aria-labelledby="input-types-title">
        <h3 id="input-types-title">inputで受け取った値は、まず文字列になる</h3>
        <p><code>{'input("点数は？")'}</code>を実行すると、Colabに「点数は？」と表示され、入力を待ちます。<code>12</code>と打ってEnterを押すと、入力した文字が<code>{'"12"'}</code>という文字列として返ります。名前を受け取るなら、そのまま使えます。点数を計算するなら、数値に変換します。</p>
        <table className="py-table">
          <thead><tr><th scope="col" style={{ width: '28%' }}>値の型</th><th scope="col" style={{ width: '19%' }}>例</th><th scope="col">使い方</th></tr></thead>
          <tbody>
            <tr><th scope="row"><code>str</code><br />文字列</th><td><code>{'"12"'}</code><br /><code>{'"横浜"'}</code></td><td>名前、文章、先頭の0を残したい番号に使います。<code>{'"12" + "1"'}</code>は文字がつながって<code>{'"121"'}</code>です。</td></tr>
            <tr><th scope="row"><code>int</code><br />整数</th><td><code>12</code><br /><code>-3</code></td><td>個数や整数の点数に使います。<code>{'int("12")'}</code>で文字列を整数の12に変換すると、1を足して13になります。</td></tr>
            <tr><th scope="row"><code>float</code><br />浮動小数点数</th><td><code>12.5</code><br /><code>12.0</code></td><td>気温や半径など、小数を含む計算に使います。<code>{'float("12.5")'}</code>で12.5に変換すると、1を足して13.5になります。</td></tr>
          </tbody>
        </table>
        <p><code>{'int("12.5")'}</code>はエラーになります。<code>int()</code>に文字列を渡すときは、<code>{'"12"'}</code>のように整数の形で書かれている必要があります。</p>
      </section>
      <TypeLab />
      <div className="py-colab-task">
        <h3><code>int(input())</code>で入力と変換を1行に書く</h3>
        <p>下の2通りは、どちらも点数を入力して整数に変換し、<code>score</code>に入れます。1行に書いたときも、まず内側の<code>input()</code>で入力を待ち、その結果を外側の<code>int()</code>に渡します。</p>
        <div className="py-duo py-elif-example">
          <div><h4>2行で書く</h4><pre className="py-code"><code>{'raw = input("点数は？")\nscore = int(raw)'}</code></pre></div>
          <div><h4>1行で書く</h4><pre className="py-code"><code>{'score = int(input("点数は？"))'}</code></pre></div>
        </div>
        <p>小数があり得る半径なら、<code>{'radius = float(input("半径は？"))'}</code>と書けます。</p>
      </div>
      <ColabTask label="ノートブックの円の面積を試す">
        <p>半径に<code>2</code>と<code>2.5</code>を入れて比べます。<code>float(input(...))</code>の内側から、入力、変換、代入の順に読んでみよう。</p>
      </ColabTask>
      <Terms items={[
        ['演算子', '計算や比較など、どの処理を行うかを表す記号や語。'],
        ['変数', '値に付けた名前。名前を使って、今の値を取り出せる。'],
        ['代入', '右側で求めた値を、左側の変数に入れること。'],
        ['データの型', '値の種類。Pythonではintが整数、floatが浮動小数点数、strが文字列を表す。'],
      ]} />
    </LessonSection>

    <LessonSection index={3}>
      <p><span className="py-term">順次構造</span>では、文を上から下へ順番に実行します。入力した名前を変数に入れ、挨拶を作り、最後に表示します。</p>
      <SequenceLab />
      <Details title="名前や挨拶が表示されないとき">
        <p><code>input()</code>のある行では、Colabが入力を待ちます。表示された入力欄に値を入れてEnterを押します。<code>print(message)</code>まで進んだか確かめましょう。</p>
        <p><code>{'print("message")'}</code>は引用符の内側の文字をそのまま表示します。変数に入った値を表示したいときは <code>print(message)</code> と書きます。</p>
      </Details>
      <ColabTask label="Colabで教科書P96の例題1・演習1〜3へ">
        <p>演習2の買い物は、リンゴの小計、みかんの小計、合計、表示の順に考えます。合計が820円になったら、演習3では価格と個数を入力に置き換え、同じ条件で820円になるか試しましょう。</p>
      </ColabTask>
      <Terms items={[
        ['順次構造', '書いた文を上から下へ順番に実行する構造。'],
        ['入力・出力', '処理に使う値を受け取ることが入力。処理結果を画面などに渡すことが出力。'],
      ]} />
    </LessonSection>

    <LessonSection index={4}>
      <p><span className="py-term">分岐構造</span>は、ノートブックでいう選択構造です。<code>if</code>の条件が真なら、その下の字下げした処理を実行します。偽なら、<code>else</code>側へ進みます。</p>
      <BranchLab />
      <Details title="elifがあるとき、条件を調べる順番｜教科書P97">
        <p><code>elif</code>は、それまでの条件がすべて<code>False</code>だったときに調べます。最初に<code>True</code>になったところだけを実行します。最高気温に<code>32.6</code>を入れたとき、順番の違いで何が起きるか比べよう。</p>
        <div className="py-duo py-elif-example">
          <div><h4>35℃から調べる</h4><pre className="py-code"><code>{'if temp >= 35:\n    print("猛暑日")\nelif temp >= 30:\n    print("真夏日")\nelif temp >= 25:\n    print("夏日")'}</code></pre><p>35℃以上は<code>False</code>。次の30℃以上が<code>True</code>なので「真夏日」。25℃以上は調べません。</p></div>
          <div><h4>25℃から調べる</h4><pre className="py-code"><code>{'if temp >= 25:\n    print("夏日")\nelif temp >= 30:\n    print("真夏日")\nelif temp >= 35:\n    print("猛暑日")'}</code></pre><p>最初の25℃以上が<code>True</code>なので「夏日」。30℃以上の枝には進みません。</p></div>
        </div>
        <p>Colabでは、境目の25.0℃・30.0℃・35.0℃も試そう。「以上」は境目の値も含みます。</p>
      </Details>
      <ColabTask label="Colabで教科書P97の例題2・演習4〜5へ">
        <p>偶数かどうかは、2で割った余り <code>n % 2</code> が0かを調べます。乱数の演習では、先に8と9を直接入れてそれぞれの枝を確かめてから、<code>import random</code>と<code>random.randint(1, 100)</code>を使うと検証しやすくなります。</p>
        <p>合計点でA・B・Cを分ける演習5では、199、200、279、280点を試してみよう。</p>
      </ColabTask>
      <Terms items={[
        ['分岐構造', '条件が成り立つかに応じて、実行する処理を選ぶ構造。'],
        ['条件式', '値を比較するなどして、真か偽かが決まる式。'],
        ['論理演算子', 'andやor、notなど、条件の真偽を組み合わせたり反転したりする語。'],
      ]} />
    </LessonSection>

    <LessonSection index={5}>
      <p><span className="py-term">反復構造</span>は、字下げしたまとまりを繰り返す処理です。教科書P98〜99の入金例に進む前に、<code>for</code>で何回進むかと、<code>while</code>でいつ止まるかを試そう。</p>
      <ForPrimer />
      <WhilePrimer />
      <Details title="Colabでwhileが止まらないとき｜教科書P99">
        <p>実行中のセル左にある停止ボタンを押します。次に、条件に使う変数を探し、繰り返すたびに値が変わるかを調べます。<code>while day &lt;= 3:</code>の例では、<code>day = day + 1</code>が字下げしたまとまりの中にあるかを確かめよう。</p>
      </Details>
      <p>入金例は1日目から3日目までの3回です。<code>for</code>では終了値に4を指定し、<code>while</code>では3以下の間だけ進めます。</p>
      <LoopLab />
      <Details title="発展｜breakとcontinueで、どの行へ進む？">
        <p><code>break</code>は教科書P98で登場し、P106の線形探索やP108の二分探索で、探している値が見つかった時点でループを抜けるために使います。<code>continue</code>はP98の反復構造に関連する発展で、配布ノートブックの「continue」のセルで扱います。</p>
        <JumpLab />
        <p>配布ノートブックのcontinueの例で <code>print(i)s = 0</code> と続いていたら、2つの例が1行につながっています。continueだけを試すときは、上のコードを別のセルに書いて確かめましょう。</p>
      </Details>
      <Details title="この先に学ぶ内容｜配列と関数">
        <p>教科書P99〜101では、複数の値を1つの名前でまとめて扱う配列を学びます。ノートブックのfor文3〜5では、<code>range</code>の代わりに、リストの値を1個ずつ取り出しています。P102〜103では、自分で関数を作ります。<code>print()</code>や<code>input()</code>のように、名前を使って処理を呼び出す仕組みに注目しよう。</p>
      </Details>
      <ColabTask label="Colabで教科書P98〜99の例題3・演習6〜7へ">
        <p>例題3をforとwhileで書いて、3日目までの入金が60円になるかを比べます。偶数・3の倍数の演習では、まず10以下で試してから100まで広げ、最初と最後に表示される値を確かめましょう。</p>
      </ColabTask>
      <Terms items={[
        ['反復構造', '同じまとまりの処理を繰り返す構造。ループとも呼ぶ。'],
        ['range', '整数を開始値から終了値の手前まで、指定した間隔で順に取り出せる仕組み。'],
      ]} />
    </LessonSection>

    <footer className="lesson-footer py-footer"><div><b>理数情報ラボ</b><span>2026年度 · 高校 情報Ⅰ</span></div>
      <p>参照資料　教科書『高校情報Ⅰ』P90〜103、P106・108、配布ノートブック「20_プログラミングの基本」</p>
      <div><Link href="/">単元一覧へ戻る ↑</Link></div></footer>
  </UnitFrame>;
}
