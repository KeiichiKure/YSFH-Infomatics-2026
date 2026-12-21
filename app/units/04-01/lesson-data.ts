export const sections = [
  { id: 'start', title: 'Colabで最初の1行', pages: 'P90〜94' },
  { id: 'rules', title: '書き方のルールとエラー', pages: 'P93〜94' },
  { id: 'values', title: '演算子・変数・データの型', pages: 'P95〜97' },
  { id: 'sequence', title: '順次構造｜上から順に処理する', pages: 'P96' },
  { id: 'branch', title: '分岐構造｜条件で処理を選ぶ', pages: 'P96〜97' },
  { id: 'loop', title: '反復構造｜同じ処理を繰り返す', pages: 'P98〜99' },
];

export const samples = [
  { label: '文字を表示する', code: 'print("こんにちは")' },
  { label: '数を入力して計算する', code: 'count = int(input("個数："))\nprint(count + 1)' },
  { label: '名前を入力して挨拶する', code: 'name = input("名前は？")\nmessage = "こんにちは、" + name + "さん"\nprint(message)' },
  { label: '80点以上なら合格', code: 'score = int(input("点数は？"))\nif score >= 80:\n    print("合格")\nelse:\n    print("不合格")' },
  { label: 'forで1〜3を表示する', code: 'for day in range(1, 4):\n    print(day)' },
  { label: 'whileで1〜3を表示する', code: 'day = 1\nwhile day <= 3:\n    print(day)\n    day = day + 1' },
];

export const printCases = [
  { label: '見本を見て1行書く', code: '', task: '右の見本を見ながら、左の欄に1行を書いてみよう。最後に「書いた1行を確認」を押します。' },
  { label: '引用符を足す', code: 'print(こんにちは)', task: '文字の部分を囲む記号がありません。表示したい文字の前後に1個ずつ足そう。' },
  { label: '大文字を直す', code: 'Print("こんにちは")', task: '先頭のPに注目。表示する関数の名前を小文字にそろえよう。' },
  { label: '括弧を半角にする', code: 'print（"こんにちは"）', task: '括弧の幅を比べよう。文字を囲んでいる引用符はそのままで、左右の括弧だけを直します。' },
  { label: '全角スペースを探す', code: 'print(　"こんにちは")', task: '開き括弧のすぐ後ろに、幅の広い空白が1文字あります。その空白を消そう。' },
  { label: '閉じ括弧を補う', code: 'print("こんにちは"', task: '左の括弧はあります。1行のいちばん最後に、対応する記号を足そう。' },
];

export const colabEntry = 'https://colab.research.google.com/';
