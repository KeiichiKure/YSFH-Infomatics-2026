type Finding = { line: number; message: string };

export function codeHints(lines: string[]): Finding[] {
  const findings: Finding[] = [];
  // Remove string literals and comments before looking at the surrounding code.
  const literals = /"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\[^\n]|[^"\\\n])*"|'(?:\\[^\n]|[^'\\\n])*'|#[^\n]*/g;
  const skeleton = lines.join('\n').replace(literals, token => token.replace(/[^\n]/g, token.startsWith('#') ? ' ' : '\u0001'));
  const code = skeleton.split('\n');
  const add = (index: number, message: string) => findings.push({ line: index + 1, message });

  code.forEach((line, index) => {
    if (line.includes('　')) add(index, '見えにくい全角スペースがあります。コードの区切りや字下げには半角スペースを使います。');
    if (/[！＂＃＇（）＊＋，－．／：＜＝＞［］｛｝“”‘’×÷]/u.test(line)) {
      add(index, '記号の形を確認しましょう。括弧や引用符は半角で書き、掛け算は *、割り算は / を使います。');
    }
    if (/^\s*(?:Print|PRINT|prnit|pritn|prin|pirnt)\s*[(（]/.test(line)) {
      add(index, '表示する関数の名前は小文字で print です。字の順番と大文字・小文字を見直します。');
    }
    if (/^[ \t]*\t/.test(line)) add(index, '行頭にTabがあります。この授業では字下げを半角スペース4個にそろえます。');
    if (/^\s*(if\b|elif\b|else\b|for\b|while\b)/.test(line) && !line.includes(':') && !/\\\s*$/.test(line)) {
      add(index, 'この条件や繰り返しが1行で終わるなら、行末に半角の : があるか確認します。');
    }
    if (/^\s*(if|elif|else|for|while)\b.*:\s*$/.test(line)) {
      const next = code.slice(index + 1).find(candidate => candidate.trim());
      if (!next || next.search(/\S/) <= line.search(/\S/)) {
        add(index, '次の処理行を、この行より右へ字下げします。授業では半角スペース4個分ずつ下げます。');
      }
    }
  });
  return findings;
}

export function checkFirstPrint(source: string) {
  const nextLine = (source.match(/^\s*/)?.[0].match(/\n/g)?.length ?? 0) + 1;
  const hint = codeHints(source.split('\n'))[0];
  if (hint) return { kind: 'error', message: `${hint.line}行目を確認。${hint.message}` } as const;

  // Accept a single print call with a plain, quoted string. Python runs in Colab.
  const code = source.trimEnd().replace(/^(?:[ \t]*\n)+/, '');
  if (!code.trim()) return { kind: 'error', message: '入力欄に、表示するための1行を書いてみよう。' } as const;
  if (/^[ \t]/.test(code)) return { kind: 'error', message: `${nextLine}行目の先頭に空白があります。この行は左端から書きます。` } as const;
  const match = /^print[ \t]*\([ \t]*(?:"([^"\\\n]*)"|'([^'\\\n]*)')[ \t]*\)[ \t]*(?:#[^\n]*)?$/.exec(code);
  if (match) {
    const value = match[1] ?? match[2];
    return { kind: value === 'こんにちは' ? 'correct' : 'output', value } as const;
  }
  if (!/^print\s*\(/.test(code) || !/\)\s*(?:#[^\n]*)?$/.test(code)) {
    return { kind: 'error', message: `${nextLine}行目の print と、その後ろの開き括弧 ( と閉じ括弧 ) を確認しましょう。` } as const;
  }
  return { kind: 'error', message: 'この練習では文字列1つを表示します。「こんにちは」の両側を、同じ種類の半角引用符で囲みましょう。' } as const;
}

export type CodeRow = { student?: number; sample?: number; same: boolean };

export function compareLines(student: string[], sample: string[]): CodeRow[] {
  const lengths = Array.from({ length: student.length + 1 }, () => Array<number>(sample.length + 1).fill(0));
  for (let i = student.length - 1; i >= 0; i--) {
    for (let j = sample.length - 1; j >= 0; j--) {
      lengths[i][j] = student[i] === sample[j] ? lengths[i + 1][j + 1] + 1 : Math.max(lengths[i + 1][j], lengths[i][j + 1]);
    }
  }

  const rows: CodeRow[] = [];
  let i = 0;
  let j = 0;
  while (i < student.length || j < sample.length) {
    if (i < student.length && j < sample.length && student[i] === sample[j]) {
      rows.push({ student: i++, sample: j++, same: true });
    } else if (i < student.length && j < sample.length && lengths[i][j] === lengths[i + 1][j + 1]) {
      rows.push({ student: i++, sample: j++, same: false });
    } else if (i < student.length && (j === sample.length || lengths[i + 1][j] >= lengths[i][j + 1])) {
      rows.push({ student: i++, same: false });
    } else {
      rows.push({ sample: j++, same: false });
    }
  }
  return rows;
}
