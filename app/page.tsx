import Image from 'next/image';
import Link from 'next/link';
import mangaCast from '@/public/images/manga-teaser/episode-0-cast.webp';

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="理数情報ホーム">
          <span className="brand-mark" aria-hidden="true">01</span>
          <span>理数情報ラボ</span>
        </Link>
        <span className="privacy-pill">ログイン不要</span>
      </header>

      <section className="home-hero">
        <div className="home-hero-copy">
          <p className="eyebrow">RISU JOHO · INTERACTIVE LEARNING</p>
          <h1><span>触って、比べて、</span><span>しくみを見つけよう。</span></h1>
          <p className="hero-lead">
            答えを覚える前に、まず動かしてみる。理数情報の学びを、自分のペースで深めるウェブ教材です。
          </p>
          <div className="hero-actions">
            <a
              className="primary-button"
              href="https://script.google.com/a/macros/edu.city.yokohama.jp/s/AKfycbyknHkVo9fkchJtL2k9TvRNWLwXJ3DdkMD_RineCUfytH7H8TOpxzdntVKK7Rcu3KT5/exec"
              target="_blank"
              rel="noopener noreferrer"
              aria-describedby="quiz-access-note"
            >
              <span>理数情報2026テスト対策アプリ</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p className="hero-note" id="quiz-access-note">
            ※ テスト対策アプリは関係者のみ利用可能です。リンクは別のタブで開きます。
          </p>
        </div>
        <div className="hero-visual" aria-label="連続的な波が0と1のデジタルデータへ変わるイメージ">
          <div className="signal-card signal-card-analog">
            <span>ANALOG</span>
            <div className="signal-wave" aria-hidden="true" />
            <b>連続する量</b>
          </div>
          <div className="signal-arrow" aria-hidden="true">→</div>
          <div className="signal-card signal-card-digital">
            <span>DIGITAL</span>
            <div className="bit-preview" aria-hidden="true"><i>1</i><i>0</i><i>1</i><i>1</i></div>
            <b>区切った値</b>
          </div>
        </div>
      </section>

      <section className="unit-list" aria-labelledby="units-title">
        <div className="section-heading">
          <p className="eyebrow">UNIT 02</p>
          <h2 id="units-title">コミュニケーションと情報デザイン</h2>
        </div>
        <Link className="unit-card unit-card-active" href="/units/02-01/">
          <span className="unit-number">02-01</span>
          <div>
            <h3>アナログとデジタル</h3>
            <span className="textbook-page">教科書 pp.54–56</span>
            <p>波形、ビット、進数、文字コードを体験でつなぐ</p>
          </div>
          <span className="unit-status">学習する →</span>
        </Link>
        <Link className="unit-card unit-card-active" href="/units/02-02/">
          <span className="unit-number">02-02</span>
          <div>
            <h3>情報のデジタル化</h3>
            <span className="textbook-page">教科書 pp.57–61</span>
            <p>標本化、画像、動画、立体表現を操作でつなぐ</p>
          </div>
          <span className="unit-status">学習する →</span>
        </Link>
        <Link className="unit-card unit-card-active" href="/units/02-03/">
          <span className="unit-number">02-03</span>
          <div>
            <h3>データの圧縮</h3>
            <span className="textbook-page">教科書 pp.62–65</span>
            <p>圧縮率、圧縮・復元のしくみ、画像形式を操作で比べる</p>
          </div>
          <span className="unit-status">学習する →</span>
        </Link>
        <Link className="unit-card unit-card-active" href="/units/02-04/">
          <span className="unit-number">02-04</span>
          <div>
            <h3>コミュニケーションとメディア</h3>
            <span className="textbook-page">教科書 pp.38–41</span>
            <p>伝え方の投票、通信の歴史、実データ分析、メールの宛先を体験する</p>
          </div>
          <span className="unit-status">学習する →</span>
        </Link>
        <Link className="unit-card unit-card-active" href="/units/02-05/">
          <span className="unit-number">02-05</span>
          <div>
            <h3>情報デザイン</h3>
            <span className="textbook-page">教科書 pp.42–47</span>
            <p>ポスター・グラフ・案内の例から、可視化・構造化・抽象化を学ぶ</p>
          </div>
          <span className="unit-status">学習する →</span>
        </Link>
        <div className="section-heading unit-group-heading">
          <p className="eyebrow">SPECIAL PRACTICE</p>
          <h2>情報デザイン実習</h2>
        </div>
        <Link className="unit-card unit-card-active" href="/units/sp-01/">
          <span className="unit-number">SP-01</span>
          <div>
            <h3>忘れ物防止ポスター制作実習</h3>
            <span className="textbook-page">教科書 pp.42–47</span>
            <p>問題の構造化、ペルソナ、抽象化、視覚階層を使って、行動を促すポスターを設計する</p>
          </div>
          <span className="unit-status">実習する →</span>
        </Link>
        <div className="section-heading unit-group-heading">
          <p className="eyebrow">UNIT 03</p>
          <h2>コンピュータのしくみ</h2>
        </div>
        <Link className="unit-card unit-card-active" href="/units/03-01/">
          <span className="unit-number">03-01</span>
          <div>
            <h3>ハードウェアとソフトウェア</h3>
            <span className="textbook-page">教科書 pp.68–71</span>
            <p>5大装置、接続、OS、拡張子、IoTをキャラクターと模擬実験で学ぶ</p>
          </div>
          <span className="unit-status">学習する →</span>
        </Link>
        <Link className="unit-card unit-card-active" href="/units/03-02/">
          <span className="unit-number">03-02</span>
          <div>
            <h3>2進数の計算</h3>
            <span className="textbook-page">教科書 pp.72–75</span>
            <p>2進数の加減算、補数、実数の表現、演算誤差を操作しながら確かめる</p>
          </div>
          <span className="unit-status">学習する →</span>
        </Link>
        <Link className="unit-card unit-card-active" href="/units/03-03/">
          <span className="unit-number">03-03</span>
          <div>
            <h3>論理回路と論理演算</h3>
            <span className="textbook-page">教科書 pp.76–79</span>
            <p>論理回路、加算回路、ビットマスクを動かして計算のしくみをつなぐ</p>
          </div>
          <span className="unit-status">学習する →</span>
        </Link>
        <div className="section-heading unit-group-heading">
          <p className="eyebrow">UNIT 04</p>
          <h2>プログラミングとシミュレーション</h2>
        </div>
        <Link className="unit-card unit-card-active" href="/units/04-01/">
          <span className="unit-number">04-01</span>
          <div>
            <h3>プログラミングの基本</h3>
            <span className="textbook-page">教科書 pp.90–99</span>
            <p>Pythonの書き方を試し、変数・条件分岐・繰り返しの動きを1行ずつ追う</p>
          </div>
          <span className="unit-status">学習する →</span>
        </Link>
        <div className="section-heading unit-group-heading">
          <p className="eyebrow">UNIT 05</p>
          <h2>情報通信ネットワーク</h2>
        </div>
        <Link className="unit-card unit-card-active" href="/units/05-01/">
          <span className="unit-number">05-01</span>
          <div>
            <h3>ネットワークとプロトコル</h3>
            <span className="textbook-page">教科書 pp.124–129</span>
            <p>機器とサーバをつなぎ、TCP/IPでデータが届くしくみを体験する</p>
          </div>
          <span className="unit-status">学習する →</span>
        </Link>
        <Link className="unit-card unit-card-active" href="/units/05-02/">
          <span className="unit-number">05-02</span>
          <div>
            <h3>インターネットの仕組み</h3>
            <span className="textbook-page">教科書 pp.130–135</span>
            <p>IPアドレス、DNS、回線共有を動かして、Webページが届く道をたどる</p>
          </div>
          <span className="unit-status">学習する →</span>
        </Link>
        <Link className="unit-card unit-card-active" href="/units/05-03/">
          <span className="unit-number">05-03</span>
          <div>
            <h3>Webページとネットワークセキュリティ</h3>
            <span className="textbook-page">教科書 pp.136–141</span>
            <p>Webとメールが届く道をたどり、脅威の見分け方と守り方を学ぶ</p>
          </div>
          <span className="unit-status">学習する →</span>
        </Link>
      </section>

      <section className="home-manga" aria-labelledby="home-manga-title">
        <a
          className="home-manga-banner"
          href="https://bemyselfkt.github.io/DennoWorks/"
          aria-labelledby="home-manga-title home-manga-action"
          aria-describedby="home-manga-summary"
        >
          <div className="home-manga-copy">
            <p className="home-manga-episode">学習漫画 <span aria-hidden="true">/</span> Episode 0</p>
            <h2 id="home-manga-title">こちら、<wbr />電脳ワークス！</h2>
            <p className="home-manga-summary" id="home-manga-summary">
              文化祭の朝、ハルがパソコンの電源を入れると、中の仲間たちも動き出す。コンピュータが情報を処理するしくみを、物語を通して学べます。
            </p>
            <span className="home-manga-action" id="home-manga-action">
              作品ページへ <span aria-hidden="true">→</span>
            </span>
          </div>
          <div className="home-manga-art">
            <Image src={mangaCast} alt="" sizes="(max-width: 640px) 90vw, 360px" />
          </div>
        </a>
      </section>
    </main>
  );
}
