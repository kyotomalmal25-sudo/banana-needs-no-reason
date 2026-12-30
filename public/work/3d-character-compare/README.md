# 3つのAIが、自分のキャラをコードだけで3Dにするまで

**見る:** https://kyotomalmal25-sudo.github.io/banana-needs-no-reason/work/3d-character-compare/

- 司書 原作版（Claude）7版: https://kyotomalmal25-sudo.github.io/banana-needs-no-reason/work/3d-character-compare/#og
- 龍エルフ（GPT）21版: https://kyotomalmal25-sudo.github.io/banana-needs-no-reason/work/3d-character-compare/#gp
- 司書（Claude）30版: https://kyotomalmal25-sudo.github.io/banana-needs-no-reason/work/3d-character-compare/#cl
- 猫耳（Geminiが始めてClaudeが仕上げた）25版: https://kyotomalmal25-sudo.github.io/banana-needs-no-reason/work/3d-character-compare/#ne

3体の全部の版を、同じ角度で撮り直して見比べられるようにした。各版の本物の3Dも、ページの中で動く。キャラの違う版どうしも並べられる。

## 条件（司書）

- 1つのHTMLファイルとthree.jsだけ。3D生成アプリ、Blender、外部の3Dモデルは使っていない。
- 参照画像（設定画と追加資料）は、GPTとGeminiが描いたものを見ながら作った。
- 指示を書くClaude、コードを直すClaude Code、画面を見て判断する人の3者で進めた。
- 大きく動かす: [原作版](https://kyotomalmal25-sudo.github.io/banana-needs-no-reason/work/3d-character-r2a/claude-original/) / [前の完成版](https://kyotomalmal25-sudo.github.io/banana-needs-no-reason/work/3d-character-r2a/claude-trial/) / [2体を並べて同時に回す](https://kyotomalmal25-sudo.github.io/banana-needs-no-reason/work/3d-character-r2a/claude-duo/)
- 猫耳の完成版を動かす: https://kyotomalmal25-sudo.github.io/banana-needs-no-reason/work/3d-character-r2a/nekomimi/
- 1〜3周目はOpus 5.5、4周目からOpus 5.6。
- 5周目から、GPTが作った別キャラ（龍エルフ）のコードを手本として読んでいる。

## 分かったこと

- 急に良くなったのは4〜6周目。ただし、モデルの切り替え、手本のコードを読んだこと、自分で画面を見て確かめるようになったことが重なっているので、どれか1つの効果とは言えない。
- 指示する側が古い画面を見ていると、正しく作業しても悪くなる（3周目の「直毛」）。
- 作った本人は、見慣れた角度しか見なくなる。後ろ髪の粗、首の傾き・横顔・髪飾りのずれは、どれも作ったAIが自分では気づかなかった。
- 見本の絵が角度ごとに別人だと、直すほど顔がずれる。17周目からは、1枚の正面絵を元に描き直した45度と横の絵で合わせた。
- 仕上げの段階では、直した場所の近くに別の崩れが出ることがある（26周目の横髪の影など）。毎回、同じ角度で前の版と並べると見つけやすい。
- 見本を8方向と分解図までそろえてから始めた原作版は、少ない回数で大きく変わった。一方で、指示の言葉や色の数字を間違えると、間違えたとおりに仕上がる（2回目のタコ足、5回目の紺色の黒、6回目のくすんだ髪）。
- 歩くモーションは、測って直しても機械的に見えるため、採用しなかった。版の中には残っている。

## 注意

- 点数はClaudeとGPTが見て付けた感想で、正式なベンチマークではない。Claudeの点は自分の作品への自己採点。26周目から後の数回は、途中の版を載せていない。
- 3つのAIのキャラは、かけた回数が違うので勝敗の比較ではない（司書は30周ほど、原作版でさらに10回ほど、龍エルフは公開更新19回＋多数の内部修正、猫耳は25版）。龍エルフの内部修正は、正確な回数の記録がない。
- 3体とも、ネットで広まったAI擬人化を元にした非公式のキャラクターで、OpenAI、Anthropic、Googleとは関係がない。

## 龍エルフ V6.3（2026-12-30）

- [最新版を動かす](https://kyotomalmal25-sudo.github.io/banana-needs-no-reason/work/3d-character-r2a/gpt/index.html)
- [V6.2とV6.3の角まわりを比較](https://kyotomalmal25-sudo.github.io/banana-needs-no-reason/work/3d-character-r2a/gpt/compare.html)

V5では、閉じた翼の位置、衣装の白さ、薄い布のひだを調整した。V6では、見本の両瞳の位置を基準に、目頭と目尻、まつ毛、二重、眉の輪郭を調整した。V6.1では目元を保ち、頭頂の丸みと前髪の分け目、額の見え方、顎先を微調整した。12月30日のV6.2では、顔と分け目を保ちながら、前髪と頬にかかる毛束を薄くした。後ろ髪は重なる部分の影を淡くし、毛先の長さと揺れ方に差をつけた。V6.3では、左右の角の下から耳の後ろへ流れる毛束を加え、こめかみの下地を周囲の髪になじませた。比較画面は角の根元から始まる。「角」を押すと左右が切り替わり、中央の角度表示を押すと正面と背面が切り替わる。「髪」「目元」「顔」「全身」にも切り替えられる。V5からV6.3までの5版も、制作記録に入れた。当時の採点は、V5より前の版に付けたもの。
