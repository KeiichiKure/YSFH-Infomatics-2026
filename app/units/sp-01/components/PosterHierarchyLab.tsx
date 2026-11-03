'use client';

import { useState, type CSSProperties } from 'react';
import {
  calculateJumpRate,
  contrastRatio,
  emphasisElements,
  getEmphasisFeedback,
  jumpRateLabel,
  type EmphasisElementId,
} from './designModels';
import { PrintBadge, SectionHeading } from './LessonParts';

const headlineSizes = [36, 54, 72] as const;
const palettes = [
  { id: 'teal', label: '青緑', accent: '#2f7c7a', ink: '#203553', paper: '#fffdf6' },
  { id: 'coral', label: 'コーラル', accent: '#c9563c', ink: '#203553', paper: '#fffaf2' },
  { id: 'navy', label: '濃紺', accent: '#203553', ink: '#203553', paper: '#ffffff' },
] as const;

function ForgottenItemIllustration() {
  return <svg className="poster-item-illustration" viewBox="0 0 72 72" role="img" aria-label="忘れ物の水筒のイラスト">
    <path className="poster-item-fill" d="M23 20h26l5 12v27c0 5-4 9-9 9H27c-5 0-9-4-9-9V32z" />
    <path d="M26 9h20v12H26zM49 31c14-2 15 18 4 21" />
    <path className="poster-item-accent" d="M25 43h22" />
  </svg>;
}

export function PosterHierarchyLab() {
  const [headlineSize, setHeadlineSize] = useState<(typeof headlineSizes)[number]>(36);
  const [paletteIndex, setPaletteIndex] = useState(0);
  const [safeArea, setSafeArea] = useState(true);
  const [selectedEmphasis, setSelectedEmphasis] = useState<EmphasisElementId[]>([]);
  const bodySize = 18;
  const rate = calculateJumpRate(headlineSize, bodySize);
  const palette = palettes[paletteIndex];
  const contrast = contrastRatio(palette.ink, palette.paper);
  const emphasisFeedback = getEmphasisFeedback(selectedEmphasis);
  const hasEmphasis = (id: EmphasisElementId) => selectedEmphasis.includes(id);
  const toggleEmphasis = (id: EmphasisElementId) => {
    setSelectedEmphasis((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };
  const posterStyle = { '--poster-accent': palette.accent, '--poster-ink': palette.ink, '--poster-paper': palette.paper, '--poster-headline': `${headlineSize}px` } as CSSProperties;

  return <section className="design-learning-section" id="hierarchy">
    <SectionHeading number="04" label="色彩計画と視覚階層" title="最初の3秒で、どこへ目が向く？" question="文字の大きさ、色、余白、整列を変え、気づく・理解する・行動するの順を設計しよう。" />
    <div className="design-panel hierarchy-lab">
      <div className="design-panel-heading"><div><p className="design-step-label">VISUAL HIERARCHY LAB</p><h3>ジャンプ率と強調要素を比べる</h3></div><PrintBadge number="3-3">色彩・ジャンプ率・強調要素</PrintBadge></div>
      <div className="hierarchy-layout">
        <div className="poster-stage">
          <div className={`a4-poster ${safeArea ? 'show-safe-area' : ''} ${hasEmphasis('burst') ? 'has-burst' : ''} ${hasEmphasis('illustration') ? 'has-illustration' : ''} ${hasEmphasis('action-frame') ? 'has-action-frame' : ''}`} style={posterStyle} data-headline-size={headlineSize}>
            <div className="poster-safe-label">端から約5mm</div>
            <div className="poster-inner">
              <span className="poster-kicker">帰る前に</span>
              <div className="poster-headline-wrap">
                {hasEmphasis('burst') && <span className="poster-burst" aria-hidden="true">{Array.from({ length: 8 }, (_, index) => <i key={index} />)}</span>}
                <h3>3秒<br />チェック</h3>
              </div>
              <div className="poster-lead-row">{hasEmphasis('illustration') && <ForgottenItemIllustration />}<p className="poster-lead">机・ロッカー・床</p></div>
              <ol><li><b>1</b><span>机のまわり</span></li><li><b>2</b><span>ロッカーの中</span></li><li><b>3</b><span>足元・床</span></li></ol>
              <strong className="poster-action">見たら、出口へ →</strong>
            </div>
          </div>
        </div>
        <div className="hierarchy-controls">
          <fieldset><legend>見出しの大きさ</legend><div className="size-options">{headlineSizes.map((size) => <button key={size} type="button" className={headlineSize === size ? 'is-active' : ''} aria-pressed={headlineSize === size} onClick={() => setHeadlineSize(size)}><b>{size}</b><small>pt</small></button>)}</div></fieldset>
          <div className="hierarchy-compact-settings">
            <fieldset><legend>アクセントカラー</legend><div className="palette-options">{palettes.map((item, index) => <button key={item.id} type="button" className={paletteIndex === index ? 'is-active' : ''} aria-pressed={paletteIndex === index} onClick={() => setPaletteIndex(index)}><i style={{ background: item.accent }} />{item.label}</button>)}</div></fieldset>
            <label className="safe-toggle"><input type="checkbox" checked={safeArea} onChange={(event) => setSafeArea(event.target.checked)} /><span>約5mmの安全領域</span></label>
          </div>
          <fieldset className="emphasis-fieldset"><legend>強調要素（複数選択可）</legend><div className="emphasis-options">{emphasisElements.map((item) => <button key={item.id} type="button" className={hasEmphasis(item.id) ? 'is-active' : ''} aria-pressed={hasEmphasis(item.id)} onClick={() => toggleEmphasis(item.id)}><span aria-hidden="true">{item.symbol}</span><b>{item.label}</b><small>{item.role}</small></button>)}</div></fieldset>
          <div className="attention-result" role="status" aria-live="polite"><span>視線の誘導予想</span><strong>{emphasisFeedback.title}</strong><p>{emphasisFeedback.detail}</p><small>{emphasisFeedback.path}</small></div>
          <div className="hierarchy-metrics">
            <div className="jump-result" aria-live="polite"><span>ジャンプ率</span><strong>{headlineSize} ÷ {bodySize} = {rate.toFixed(1)}</strong><p>{jumpRateLabel(rate)}</p></div>
            <div className="contrast-result"><span>参考コントラスト</span><b>{contrast.toFixed(2)} : 1</b><small>画面上の参考値。印刷結果を保証する値ではありません。</small></div>
          </div>
        </div>
      </div>
    </div>
    <div className="gaze-order"><span>視線の順序</span><b className={hasEmphasis('burst') ? 'is-active' : ''}>1　気づく</b><i>→</i><b className={hasEmphasis('illustration') ? 'is-active' : ''}>2　内容を理解</b><i>→</i><b className={hasEmphasis('action-frame') ? 'is-active' : ''}>3　行動する</b></div>
    <div className="jump-examples"><article><span>2.0</span><b>36 ÷ 18</b><p>落ち着くが、遠くからは優先順位が弱い。</p></article><article><span>3.0</span><b>54 ÷ 18</b><p>見出しと本文の差が明確。</p></article><article><span>4.0</span><b>72 ÷ 18</b><p>強い注意喚起。要素を増やしすぎない。</p></article></div>
    <aside className="design-caution"><b>ジャンプ率や強調要素だけで正解は決まりません</b><p>掲示距離、文字量、最重要情報、余白との組み合わせで判断します。強調は多いほどよいのではなく、集中線・イラスト・枠に異なる役割を持たせることが大切です。</p></aside>
  </section>;
}

