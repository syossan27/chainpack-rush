// German: screens and messages. Key: Japanese source string → value: translation
// (keep {placeholders} and the meaning of any '|context' key)
import type { Dict } from '../types';

export const UI: Dict = {
  // src/core/challenge.ts
  アーティファクトは使えない: 'Keine Artefakte',
  '攻撃装備は {elements} だけ': 'Angriffsausrüstung: nur {elements}',
  '・|sep': ', ',
  防具は使えない: 'Keine Rüstung',
  'アーティファクト（{item}）は使えない': 'Artefakte nicht erlaubt ({item})',
  '{rarity}より上の装備（{item}）がある': 'Ausrüstung über {rarity} ({item})',
  '使えない属性の装備（{item}）がある': 'Ausrüstung mit verbotenem Element ({item})',
  '使えない種類の装備（{item}）がある': 'Ausrüstung verbotener Art ({item})',
  // src/core/cosmetics.ts
  蒼のマント: 'Blauer Umhang',
  白銀の鎧: 'Silberrüstung',
  黄金の鎧: 'Goldrüstung',
  ちびドラゴン: 'Babydrache',
  銅のメダル: 'Bronzemedaille',
  銀の王冠: 'Silberkrone',
  金の王冠: 'Goldkrone',
  若葉の印: 'Blattzeichen',
  コウモリの翼: 'Fledermausflügel',
  騎士の旗: 'Ritterbanner',
  炎の羽飾り: 'Flammenfeder',
  氷の結晶: 'Eiskristall',
  魔王の翼: 'Flügel des Dämonenkönigs',
  星の輪: 'Sternenring',

  // src/core/cosmeticRewards.ts
  '{region}で★{stars}（{loop}周目のボスを倒す）':
    '★{stars} in {region} (besiege den Boss der Runde {loop})',
  'エンドレスで{n}周目に着く': 'Erreiche Runde {n} in Endlos',

  // src/core/diagnose.ts

  // src/core/economy.ts
  見つかりません: 'Nicht gefunden',
  消耗品は合成できません: 'Verbrauchsitems kann man nicht verschmelzen',
  これ以上のレアリティはありません: 'Schon die höchste Seltenheit',
  '装備中は合成に使えません（外してから）':
    'Ausgerüstetes kann man nicht verschmelzen (erst entfernen)',
  ロック中は合成に使えません: 'Gesperrtes kann man nicht verschmelzen',
  '同じ装備があと{n}つ必要': 'Noch {n}× derselbe Gegenstand nötig',
  '{cost}G 必要': '{cost}G nötig',

  // src/core/presets.ts

  // src/core/ranking.ts
  '挑戦 第{n}回': 'Prüfung #{n}',
  'エンドレス {month}': 'Endlos {month}',
  '上位1%': 'Top 1%',
  '上位10%': 'Top 10%',
  '上位50%': 'Top 50%',
  参加: 'Teilnahme',
  '{season} {title}': '{season} {title}',

  // src/core/shareText.ts
  '挑戦「{name}」でスコア {score}！': '{score} Punkte in der Prüfung „{name}“!',
  'エンドレスで{loop}周目に到達！': 'Runde {loop} in Endlos erreicht!',
  '{region}で{loop}周目に到達！': '{region}: Runde {loop} erreicht!',
  // src/platform/monetization.ts
  '広告（テスト表示）': 'Werbung (Test)',
  本番ではここに動画広告が流れます: 'Im echten Spiel läuft hier ein Werbevideo',

  // src/scenes/BaseScene.ts
  基本: 'Grundlagen',
  ダメージの決まり方: 'So entsteht Schaden',
  必殺技: 'Spezialangriffe',
  地域と敵: 'Gebiete & Gegner',
  '・草原 → 洞窟 → 城壁の順に敵が一気に強くなり、そのぶんレアな装備が出やすくなります。3周目のボスを倒すと次の地域が開きます。':
    '• Von Grasland → Höhle → Burgwall werden die Gegner viel stärker, dafür gibt es auch öfter seltene Ausrüstung. Besiege den Boss in Runde 3, um das nächste Gebiet freizuschalten.',
  '・群れとボスは出撃ごとに変わります。精鋭（硬い・速い・金ぴか）が混ざることも。金ぴかは必ずレア以上を2個落とします。':
    '• Gruppen und Bosse wechseln mit jeder Expedition. Manchmal sind Elite-Gegner dabei (Zäh, Flink, Golden). Goldene lassen immer 2 Gegenstände ab Selten fallen.',
  '・アーティファクトはごくまれに出る特別な装備です。':
    '• Artefakte sind besondere Ausrüstung, die nur sehr selten auftaucht.',
  ご褒美とプレミアム: 'Belohnungen & Premium',
  '・プレミアム（{price}、買い切り）なら、広告を見なくても同じご褒美を受け取れます。設定から買えます。':
    '• Mit Premium ({price}, einmaliger Kauf) bekommst du dieselben Belohnungen ohne Werbung. Kaufen kannst du es in den „Optionen“.',
  '倉庫・鍛冶屋・合成': 'Lager, Schmiede & Verschmelzen',
  '・消耗品枠は、入れた消耗品を覚えています。ランで使い切ったら、倉庫に同じものがあれば自動で入れ直します（ないときは枠にうすく「自動」と出て、手に入ったら入ります）。手で外すと覚えるのをやめます。':
    '• Item-Slots merken sich, was du hineinlegst. Verbrauchst du ein Item in einer Expedition, wird es automatisch aus dem Lager nachgefüllt (hast du keins, zeigt der Slot blass „Auto“ und füllt sich, sobald du eins bekommst). Nimmst du es von Hand heraus, hört das auf.',
  '・倉庫の「自動売却」で、ラン後に戦利品から決まったレアリティ以下を自動で売れます。':
    '• Mit „Auto-Verkauf“ im Lager wird Beute bis zu einer gewählten Seltenheit nach jeder Expedition automatisch verkauft.',
  '・倉庫があふれると出撃できません。「一括売却」「まとめて売る」で整理しましょう。大事な装備は詳細カードでロックすると売れなくなります。':
    '• Ist das Lager voll, kannst du keine Expedition starten. Schaff Platz mit „Massenverkauf“ oder „Auswahl verkaufen“. Sperre wichtige Ausrüstung in ihrer Detailkarte, dann wird sie nicht verkauft.',
  設定: 'Optionen',
  ヘルプ: 'Hilfe',
  ランキング: 'Rangliste',
  挑戦: 'Prüfung',
  倉庫: 'Lager',
  鍛冶屋: 'Schmiede',
  図鑑: 'Kompendium',
  出撃: 'Los!',
  '倉庫があふれています。売却するまで出撃できません':
    'Das Lager ist voll. Verkaufe etwas, um loszuziehen.',
  冒険の記録: 'Abenteuerbuch',
  '出撃|stat': 'Expeditionen',
  '{n}回': '{n}',
  最大ダメージ: 'Höchster Schaden',
  開放した地域: 'Offene Gebiete',
  '{region} {n}周': '{region}: Runde {n}',
  '最高到達: {list}': 'Bestwerte: {list}',
  '　|sep': '  ·  ',
  まだありません: 'Noch keine',
  ロック中: 'Gesperrt',
  '売る {price}G': 'Verkaufen {price}G',
  売る: 'Verkaufen',
  アーティファクトを売る: 'Artefakt verkaufen',
  '{item}を{price}Gで売ります': '{item} für {price}G verkaufen?',
  ロック中の装備は売れません: 'Gesperrte Ausrüstung kann man nicht verkaufen',
  '売るものをタップで選ぶ（もう一度で外す・長押しで詳細）':
    'Tippe zum Auswählen (nochmal: abwählen, halten: Details)',
  '自動売却：オフ': 'Auto-Verkauf: Aus',
  '自動売却：{rarity}': 'Auto-Verkauf: {rarity}',
  '自動売却：{rarity}以下': 'Auto-Verkauf: bis {rarity}',
  '{n}個を売ります（+{gold}G）': 'Gegenstände verkaufen: {n} (+{gold}G)',
  '{n}個を売る +{gold}G': '×{n} verkaufen +{gold}G',
  選んで売る: 'Auswählen',
  やめる: 'Abbrechen',
  まとめて売る: 'Auswahl verkaufen',
  '{rarity}  {n}個 +{gold}G': '{rarity}  ×{n} +{gold}G',
  '{rarity}以下  {n}個 +{gold}G': 'Bis {rarity}  ×{n} +{gold}G',
  '{rarity}を一括売却': 'Massenverkauf: {rarity}',
  '{rarity}以下を一括売却': 'Massenverkauf: bis {rarity}',
  '消耗品  {n}個 +{gold}G': 'Verbrauchsitems  ×{n} +{gold}G',
  消耗品を一括売却: 'Massenverkauf: Verbrauchsitems',
  '✦付きは残す：オン': '✦ behalten: An',
  '✦付きは残す：オフ': '✦ behalten: Aus',
  一括売却: 'Massenverkauf',
  向きの付け直し: 'Umschmieden',
  合成: 'Verschmelzen',
  この装備は向きを付け直せません: 'Dieser Gegenstand kann nicht umgeschmiedet werden',
  装備中: 'Aktiv',
  付け直す装備を選んでください: 'Wähle einen Gegenstand zum Umschmieden',
  '付け直し {n}回（毎回 料金×1.5）': 'Umgeschmiedet: {n}× (Preis jedes Mal ×1.5)',
  '再抽選 {gold}G': 'Neu würfeln {gold}G',
  ゴールドが足りません: 'Nicht genug Gold',
  '無料で再抽選（今日あと{n}回）': 'Gratis neu würfeln (heute noch {n})',
  '▶ 広告を見て無料で再抽選（今日あと{n}回）': '▶ Werbung: Gratis neu würfeln (heute noch {n})',
  '指定: {n}方向を選ぶ': 'Gezielt: Richtungen ({n})',
  '指定 {gold}G': 'Gezielt {gold}G',
  '方向を{n}つ選んでください': 'Wähle die Richtungen ({n})',
  強化: 'Training',
  '最大HP {hp}': 'Max. HP {hp}',
  '攻撃倍率 ×{mult}': 'Angriffsmultiplikator ×{mult}',
  '出撃 {sec}秒（延長込みの上限 {max}秒）': 'Zeitlimit {sec}s (max. {max}s mit Bonuszeit)',
  '出撃 {sec}秒': 'Zeitlimit {sec}s',
  '{n}枠': 'Slots: {n}',
  '{n}個': 'Kapazität: {n}',
  最大: 'MAX',
  切替: 'Wechseln',
  音量: 'Lautstärke',
  ゲームスピード: 'Spieltempo',
  '検証用。×2 なら30秒のランが15秒で終わります':
    'Zum Testen. Bei ×2 endet eine 30-Sekunden-Expedition nach 15 Sekunden.',
  'プレミアム（購入済み）': 'Premium (gekauft)',
  'プレミアム {price}': 'Premium {price}',
  広告なしでご褒美を受け取れます: 'Belohnungen ohne Werbung',
  'プレミアムになりました！': 'Du hast jetzt Premium!',
  購入を復元: 'Wiederherstellen',
  購入を復元しました: 'Käufe wiederhergestellt',
  復元できる購入はありません: 'Keine Käufe zum Wiederherstellen',
  '遊び方・強くなるコツ': 'Anleitung & Tipps',
  案内をもう一度: 'Tutorial erneut',
  '各画面で、案内がもう一度出ます': 'Das Tutorial erscheint auf jedem Bildschirm erneut',
  振動: 'Vibration',
  '画面揺れ・光': 'Bildwackeln & Blitze',
  消耗品ボタンの位置: 'Seite der Item-Knöpfe',
  デバッグ機能: 'Debug-Modus',
  着せ替えの見た目をすべて試せます: 'Du kannst in der Garderobe alle Looks anprobieren',
  言語: 'Sprache',
  '{auto}（{lang}）': '{auto} ({lang})',
  自動: 'Auto',
  端末の言語: 'Gerätesprache',
  'オフ（売らない）': 'Aus (nicht verkaufen)',
  コモンを売る: 'Gewöhnliche verkaufen',
  レア以下を売る: 'Bis Selten verkaufen',
  エピック以下を売る: 'Bis Episch verkaufen',
  自動売却: 'Auto-Verkauf',
  'ラン後に戦利品から売ります。消耗品・アーティファクトは売りません':
    'Verkauft nach jeder Expedition aus deiner Beute. Verbrauchsitems und Artefakte nie.',
  'ようこそ！\n落ちてくる武器をなぞって、敵と戦うゲームだよ。\nまずは「出撃」を押してみよう！':
    'Willkommen!\nZeichne die fallenden Waffen nach und kämpfe gegen Gegner. Tippe zuerst auf „Los!“',
  '合成 {gold}G': 'Fusion {gold}G',
  '合成 {have}/3': 'Fusion {have}/3',
  '{item}（{rarity}）を3つ使って、{target}の{to}を狙います（{gold}G）。\n成功率は{rate}%。失敗すると{rarity}のランダムな装備が1つ手に入ります':
    'Setze 3× {item} ({rarity}) ein, um {target} ({to}) anzupeilen ({gold}G).\nErfolgschance: {rate}%. Bei Fehlschlag gibt es 1 zufälligen Gegenstand ({rarity}).',
  '{item}（{rarity}）を3つ使って、{to}を狙います（{gold}G）。\n成功率は{rate}%。失敗すると{rarity}のランダムな装備が1つ手に入ります':
    'Setze 3× {item} ({rarity}) ein, um die Seltenheit {to} anzupeilen ({gold}G).\nErfolgschance: {rate}%. Bei Fehlschlag gibt es 1 zufälligen Gegenstand ({rarity}).',
  合成する: 'Verschmelzen',
  ロック: 'Gesperrt',
  '{n}つ': '×{n}',
  合成する装備を選んでください: 'Wähle einen Gegenstand zum Verschmelzen',
  '同じ装備・同じレアリティを3つで、1つ上のレアリティに':
    '3× gleicher Gegenstand, gleiche Seltenheit → nächste Seltenheit',
  '「○つ」の印は、3つ以上揃っている装備です':
    'Die Markierung „×○“ heißt: Davon hast du 3 oder mehr',
  '{rarity} ×3 → {target}の{to} ×1': '{rarity} ×3 → {target} ({to}) ×1',
  '{rarity} ×3 → {to} ×1': '{rarity} ×3 → {to} ×1',
  '成功率 {rate}%': 'Erfolgschance {rate}%',
  '合成する {gold}G': 'Verschmelzen {gold}G',
  合成できません: 'Nicht möglich',
  '合成中…': 'Verschmelze…',
  タップで閉じる: 'Tippen zum Schließen',
  '合成成功！': 'Geschafft!',
  '失敗…': 'Fehlschlag…',
  実績: 'Erfolge',
  '2週替わりの挑戦': 'Prüfung (2 Wochen)',
  'エンドレス（月ごと）': 'Endlos (monatlich)',
  挑戦はまだ始まっていません: 'Die Prüfung hat noch nicht begonnen',
  '（初めて記録を送るときに決まります）': '(wird beim ersten Eintrag festgelegt)',
  'あなたの名前: {name}': 'Dein Name: {name}',
  変える: 'Ändern',
  つながりませんでした: 'Keine Verbindung',
  'シーズンの終わりに: 上位1% {top1}G＋称号 / 上位10% {top10}G＋称号 / 上位50% {top50}G＋称号 / 参加 {joined}G':
    'Am Saisonende: Top 1% {top1}G + Titel / Top 10% {top10}G + Titel / Top 50% {top50}G + Titel / Teilnahme {joined}G',
  'ランキングは、サーバーの準備ができたら開きます':
    'Die Rangliste öffnet, sobald der Server bereit ist',
  '挑戦が始まったら、ここに順位が出ます': 'Sobald die Prüfung beginnt, erscheinen hier die Ränge',
  '読み込み中…': 'Lädt…',
  'あなた: {rank}位 / {total}人（上位{pct}%）': 'Du: Platz {rank} von {total} (Top {pct}%)',
  'まだ記録がありません（参加 {total}人）': 'Noch kein Eintrag (Spieler: {total})',
  '{loop}周・{damage}': 'Runde {loop} · {damage}',
  まだ誰も記録していません: 'Noch keine Einträge',
  '{season}: {rank}位 / {total}人（{band}）  +{gold}G':
    '{season}: Platz {rank} von {total} ({band})  +{gold}G',
  '新しい装飾品: {list}': 'Neue Kosmetik: {list}',
  ランキングの報酬: 'Ranglisten-Belohnung',
  受け取る: 'Abholen',
  戻る: 'Zurück',
  冒険者: 'Abenteurer',
  いつもの色: 'Standard',
  ペット: 'Begleiter',
  なし: 'Keine',
  使用中: 'Aktiv',
  '{band}でもらえる': 'Belohnung für {band}',
  着せ替え: 'Garderobe',
  '冒険や挑戦でもらえる、見た目だけの装飾品':
    'Aussehen aus Abenteuern und Prüfungen – ändert nur das Aussehen.',
  勇者: 'Held',
  頭: 'Kopf',
  背中: 'Rücken',
  名前の飾り: 'Namensdeko',
  '舞台: {region}': 'Gebiet: {region}',
  '・{rule}': '• {rule}',
  'リリースから2週間後に開放！': 'Öffnet 2 Wochen nach Release!',
  '開放まで あと{n}日': 'Öffnet in {n} T.',
  '2週間ごとに、地域と制限が入れ替わります。': 'Alle 2 Wochen wechseln Gebiet und Regeln.',
  '全員が同じ敵の並びに、自分の装備で挑み、合計ダメージを競います。':
    'Alle treten mit eigener Ausrüstung gegen dieselben Gegner an und kämpfen um den höchsten Gesamtschaden.',
  '装備とゴールドは出ません。': 'Keine Ausrüstung, kein Gold.',
  '残り {days}日{hours}時間': 'Noch {days} T. {hours} Std.',
  '自己ベスト {score}': 'Bestwert: {score}',
  まだ挑戦していません: 'Noch nicht versucht',
  挑戦する: 'Antreten!',
  '達成 {done} / {total}': 'Erreicht {done} / {total}',
  達成: 'Erreicht',
  '見つけた必殺技 {found} / {total}': 'Entdeckte Spezialangriffe {found} / {total}',
  '発動：{hint}': 'Reihenfolge: {hint}',
  '？？？': '???',
  'ヒント：{teaser}': 'Hinweis: {teaser}',
  'プレミアム：広告なしでご褒美を受け取れます': 'Premium: Belohnungen ohne Werbung',
  'プレミアム {price}｜広告なしでご褒美がもらえる': 'Premium {price} | Belohnungen ohne Werbung',
  '詳しく ›': 'Mehr ›',
  'プレミアム {price}（買い切り）': 'Premium {price} (einmaliger Kauf)',
  '広告を見なくても、ご褒美をすぐ受け取れます。\n・結果画面「戦利品を2倍にする」\n・鍛冶屋「無料で再抽選」\n・力尽きたときの「再開」\n（回数はそのまま。強さは変わりません）':
    'Werbe-Belohnungen sofort, ganz ohne Werbung:\n• Ergebnis: „Doppelte Beute“\n• Schmiede: „Gratis neu würfeln“\n• Wenn du fällst: „Wiederbeleben“\n(Gleiche Tageslimits. Du wirst dadurch nicht stärker.)',
  購入する: 'Kaufen',

  // src/scenes/DummyScene.ts
  // src/scenes/LoadoutScene.ts
  全部: 'Alle',
  閉じる: 'Schließen',
  あふれた分を売る: 'Überschuss verkaufen',
  '安いものから{n}個を売って倉庫に収めます\n（+{gold}G）':
    'Verkauft die billigsten Gegenstände (×{n}), damit alles ins Lager passt.\n(+{gold}G)',

  // src/scenes/ResultScene.ts
  '力尽きた…': 'Besiegt…',
  '撤退！': 'Rückzug!',
  '時間切れ！': 'Zeit abgelaufen!',
  ランキングに記録しました: 'In der Rangliste eingetragen',
  シェア: 'Teilen',
  '画像を保存しました（文はコピー済み）': 'Bild gespeichert (Text kopiert)',
  画像を作れませんでした: 'Bild konnte nicht erstellt werden',
  '挑戦「{name}」・{region}': 'Prüfung „{name}“ · {region}',
  'スコア {score}': 'Punkte {score}',
  '到達 {loop}周目': 'Runde {loop} erreicht',
  ボス撃破: 'Bosse besiegt',
  '発火|stat': 'Zündungen',
  ゴールド: 'Gold',
  一網打尽: 'Gruppen-K.o.',
  '自己ベスト！': 'Neuer Rekord!',
  '★×{n}獲得！': '★×{n} erhalten!',
  '★獲得！': '★ erhalten!',
  '新しい地域「{region}」が開放された！': 'Neues Gebiet frei: {region}!',
  '戦利品 {n}': 'Beute: {n}',
  '自動売却 {n}個 +{gold}G': 'Auto-verkauft ×{n} +{gold}G',
  '消耗品を{n}個 補充': 'Verbrauchsitems aufgefüllt ×{n}',
  '挑戦「{name}」': 'Prüfung „{name}“',
  'スコア（合計ダメージ） {score}': 'Punkte (Gesamtschaden) {score}',
  '自己ベスト {best}（更新！）': 'Bestwert {best} (neu!)',
  '自己ベスト {best}': 'Bestwert {best}',
  エンドレスは装備が出ません: 'Endlos bringt keine Ausrüstung',
  '自己ベスト {loop}周目・ダメージ {damage}': 'Bestwert: Runde {loop} · Schaden {damage}',
  戦利品なし: 'Keine Beute',
  タップで能力を確認: 'Tippe auf einen Gegenstand für seine Werte',
  タップで早送り: 'Tippen zum Vorspulen',
  '戦利品を2倍にする（今日あと{n}回）': 'Doppelte Beute (heute noch {n})',
  '▶ 広告を見て戦利品を2倍にする（今日あと{n}回）': '▶ Werbung: Doppelte Beute (heute noch {n})',
  '戦利品 {n}（×2）': 'Beute: {n} (×2)',
  '広告のボーナス +{n}個（自動売却 {sold}個 +{gold}G）':
    'Werbebonus +{n} (auto-verkauft ×{sold} +{gold}G)',
  '広告のボーナス +{n}個': 'Werbebonus +{n}',
  拠点へ: 'Zur Basis',
  もう一度: 'Nochmal',
  倉庫があふれています: 'Lager voll',
  '宝箱から装備をゲット！\n開いたあとにタップすると、能力が見られるよ':
    'Ausrüstung aus Truhen erhalten!\nTippe nach dem Öffnen auf einen Gegenstand, um seine Werte zu sehen.',
  '敵を倒すと、宝箱から装備が手に入るよ。\n開いたあとにタップすると、能力が見られる':
    'Besiege Gegner, um Ausrüstung aus Truhen zu bekommen. Tippe nach dem Öffnen auf einen Gegenstand, um seine Werte zu sehen.',

  // src/scenes/RunScene.ts
  '{n}周目': 'Runde {n}',
  'ボス撃破！': 'Boss besiegt!',
  // src/scenes/StageSelectScene.ts
  地域を選ぶ: 'Gebiet wählen',
  '出撃！': 'Los!',
  '出撃する地域を選ぶよ。最初は「草原」。\n奥の地域ほど敵は強いけど、\nいい装備が出やすいよ':
    'Wähle, wohin es geht. Starte mit „Grasland“. In tieferen Gebieten sind die Gegner stärker, aber gute Ausrüstung gibt es öfter.',
  '準備ができたら「出撃！」': 'Bist du bereit, tippe auf „Los!“',
  '「出撃！」を押して、冒険に出よう！': 'Tippe auf „Los!“ und zieh ins Abenteuer!',
  '敵HP×{hp}〜 攻撃×{atk}〜\n装備・ゴールドは出ない':
    'Gegner-HP ×{hp}+  Angriff ×{atk}+\nKeine Ausrüstung, kein Gold',
  '敵HP×{hp} 攻撃×{atk}\nレア以上 {pct}%・最高 {top}':
    'Gegner-HP ×{hp}  Angriff ×{atk}\nAb Selten {pct}% · Bis {top}',
  '最高{n}周': 'Rekord: Runde {n}',
  記録なし: 'Kein Rekord',
  '最高{n}周 {stars}': 'Rekord: Runde {n} {stars}',
  '未到達 {stars}': 'Kein Rekord {stars}',
  '雑魚: {trend}': 'Gegner: {trend}',
  'ボス: 全地域から毎周ランダム\n最高ダメージ {damage}':
    'Bosse: jede Runde zufällig aus allen Gebieten\nHöchster Schaden: {damage}',
  '{n}周目〜': 'Runde {n}+',
  '装備とゴールドは出ない。到達周回と与えたダメージで自己ベストを目指す':
    'Keine Ausrüstung, kein Gold. Hol dir Bestwerte bei erreichten Runden und Schaden.',
  '{note}（ボスはアイコンをタップで特徴）': '{note} (tippe auf ein Boss-Symbol für Details)',
  'ボスは出撃ごとに候補から選ばれます（{n}種）。アイコンをタップで特徴':
    'Jede Expedition wählt ihre Bosse aus dieser Liste ({n}). Tippe auf ein Symbol für Details.',
  魔王城で魔王を倒すと開放: 'Frei, wenn du den Dämonenkönig in der Dämonenburg besiegst',
  前の地域の3周目のボスを倒すと開放:
    'Frei, wenn du den Boss in Runde 3 des vorigen Gebiets besiegst',

  // src/ui/achievementToast.ts
  '実績達成！': 'Erfolg erreicht!',
  '新しい見た目！': 'Neues Aussehen!',
  拠点で勇者をタップして着せ替え: 'Tippe in der Basis auf den Helden, um ihn einzukleiden',

  // src/ui/backpackView.ts
  // src/ui/chestReveal.ts
  '売却|sold': 'Verkauft',
  広告: 'Werbung',

  // src/ui/discovery.ts

  // src/ui/itemInfo.ts
  上: 'Oben',
  右: 'Rechts',
  下: 'Unten',
  左: 'Links',
  消耗品: 'Item',
  '{rarity}（能力 ×{x}）': '{rarity} (Werte ×{x})',
  'なし（末端）': 'Keine (Kettenende)',
  '付与: {status} → {element}で{combo}': 'Gibt Status {status} → {combo} mit {element}',
  '付与: {status}': 'Gibt Status {status}',
  '{status}を消費して{combo}（×{x}）': 'Verbraucht {status} für {combo} (×{x})',
  '付け直し {n}回': 'Umgeschmiedet: {n}×',
  '売却 {price}G': 'Verkaufswert {price}G',
  アーティファクト: 'Artefakt',
  防御: 'Rüstung',
  攻撃力: 'Angriff',
  '強化込み {n}': 'Mit Training {n}',
  付与: 'Gibt Status',
  '濡れ・油・凍結をまとめて': 'Nass, Öl und Gefroren auf einmal',
  '{s}秒': '{s}s',
  '{status}を付ける → {element}の攻撃で{combo}（×{x}）':
    'Gibt Status {status} → Angriff mit {element}: {combo} (×{x})',
  '{status}を付ける': 'Gibt Status {status}',
  '{status}の敵に当てると{combo}（×{x}）': 'Treffer bei Status {status}: {combo} (×{x})',
  ロックする: 'Sperren',

  // src/ui/itemList.ts
  攻撃: 'Angriff',
  倉庫は空です: 'Das Lager ist leer',
  '★全部': '★Alle',
  '★{rarity}': '★{rarity}',

  // src/ui/kit/chrome.ts
  '出撃 {n}回': 'Expeditionen: {n}',
  拠点: 'Basis',

  // src/ui/pools.ts
  // src/ui/shareCard.ts
  '{loop}周目に到達': 'Runde {loop} erreicht',
  '最大ダメージ {damage}': 'Höchster Schaden: {damage}',

  // src/ui/tutorial.ts
  '光っているところをタップ（{n}/{total}）': 'Tippe auf die leuchtende Stelle ({n}/{total})',
  'タップで次へ（{n}/{total}）': 'Tippen zum Fortfahren ({n}/{total})',
  'スキップ ›': 'Überspringen ›',
  // src/scenes/BaseScene.ts (guides for the storage / smith / upgrade tabs)
  '使わない装備は「まとめて売る」や\n「一括売却」で、ゴールドにできるよ':
    'Ungenutzte Ausrüstung machst du mit „Auswahl verkaufen“ oder „Massenverkauf“ zu Gold.',
  '装備をタップすると、能力と\n「売る」などのボタンが出るよ。\n押してみよう':
    'Tippe auf einen Gegenstand, um seine Werte und Knöpfe wie „Verkaufen“ zu sehen. Probier es aus!',
  '「{upgrade}」を強化してみよう！\n強化は、ずっと残るよ。\n押してみてね':
    'Trainiere „{upgrade}“!\nTraining bleibt für immer. Tippe auf den Knopf!',
  '拾った装備は「倉庫」に入るよ。\n使わない装備は、売ってゴールドにできる。\n「倉庫」を押してね':
    'Gefundene Ausrüstung kommt ins „Lager“. Ungenutzte Ausrüstung kannst du für Gold verkaufen. Tippe auf „Lager“!',
  'ゴールドが貯まったね！\n「強化」で、勇者をずっと強くできるよ。\n「強化」を押してね':
    'Du hast Gold gesammelt!\nMit „Training“ machst du deinen Helden dauerhaft stärker. Tippe auf „Training“!',
  'この装備をタップして、選んでみよう': 'Tippe auf diesen Gegenstand, um ihn auszuwählen.',
  レア順: 'Seltenheit',
  装備ごと: 'Nach Art',
  黄金ゴブリン: 'Goldkobold',
  売れません: 'Unverkäuflich',
  'アーティファクトは売れません（1種類につき1つ）':
    'Artefakte kann man nicht verkaufen (je eins pro Art)',
  '0から遊ぶ（今のセーブは残る）': 'Von null spielen (Spielstand bleibt)',
  元のセーブに戻る: 'Zurück zum Spielstand',
  '0からやり直す': 'Null neu starten',
  '0のセーブを消して、最初から始めます。元のセーブはそのままです。':
    'Löscht den Null-Spielstand und beginnt von vorn. Dein echter Spielstand bleibt erhalten.',
  やり直す: 'Neu starten',
  '攻撃力 +{v}%': 'Angriff +{v}%',
  '防御値 +{v}%': 'Verteidigung +{v}%',
  上乗せ: 'Bonus',
  // Trial 「役」 (debug only)
  '撃破！': 'Besiegt!',
  '覚醒 最大': 'Erwecken MAX',
  '覚醒 0/1': 'Erwecken 0/1',
  これ以上は覚醒できません: 'Mehr Erwecken geht nicht',
  同じ装備がありません: 'Kein gleiches Ausrüstungsteil',
  覚醒: 'Erwecken',
  '同じ{item}（{rarity}）を{n}つ使います。\n覚醒 +{from} → +{to}（強さ ×{x}）\n使った装備はなくなります':
    'Verbraucht {n}× {item} ({rarity}).\nErwecken +{from} → +{to} (Stärke ×{x})\nDie verbrauchte Ausrüstung ist weg',
  覚醒する: 'Erwecken',
  '覚醒 +{n}': 'Erwecken +{n}',
  まとめて覚醒: 'Alle erwecken',
  覚醒できる装備がありません: 'Keine Ausrüstung kann erweckt werden',
  '今の盤面の装備{g}つを、倉庫の同じ装備{n}つで覚醒させます。\n使った装備はなくなります':
    '{g} Ausrüstungsteile auf diesem Brett mit {n} gleichen Teilen aus dem Lager erwecken.\nDie verbrauchte Ausrüstung ist weg',
  '{g}つの装備が覚醒': '{g} Ausrüstungsteile erweckt',
  '+{n}（強さ ×{x}）': '+{n} (Stärke ×{x})',
  '覚醒 +{n}（強さ ×{x}）': 'Erwecken +{n} (Stärke ×{x})',
  覚醒した装備は合成に使えません: 'Erweckte Ausrüstung kann nicht verschmolzen werden',
  覚醒した装備を売る: 'Erweckte Ausrüstung verkaufen',
  セットを選ぶ: 'Set wählen',
  ガード: 'Abwehr',
  '落ちてくる武器を5つまで選ぶ。空きは×になって落ちてくる':
    'Wähle bis zu 5 Waffen, die fallen. Leere Plätze fallen als ×-Steine',
  '{n} / {max}': '{n} / {max}',
  '出せる必殺技: {list}': 'Spezialtechniken: {list}',
  このセットで出せる必殺技はない: 'Dieses Set hat keine Spezialtechnik',
  'この順番で3回なぞると、3回目が必殺技になる':
    'Dreimal in dieser Reihenfolge ziehen: das dritte Mal wird eine Spezialtechnik',
  セット: 'Set',
  '同じ武器をなぞって、指を離すと発火': 'Gleiche Waffe nachziehen und loslassen zum Auslösen',
  '敵 {n}体目': 'Gegner {n}',
  '盾 {n}': 'Schild {n}',
  なぞった順: 'Gezogen',
  'れんさ ×{n}': 'Kette ×{n}',
  '体験おわり！': 'Demo vorbei!',
  '借りた伝説の装備は、お返ししたよ\n（体験なので戦利品はなし）':
    'Die geliehene legendäre Ausrüstung ist zurückgegeben.\n(Es war eine Demo, also keine Beute.)',
  自分で出撃: 'Du bist dran!',
  'これが、いちばん強い姿の力！\n最大{step}個なぞって、{damage}ダメージ！':
    'Das ist die Kraft deiner stärksten Form!\nBis zu {step} Teile nachgezogen und {damage} Schaden!',
  'ここからは自分の装備で冒険しよう。\n装備とスキルを集めて、いつかこの姿に！\n「自分で出撃」を押してね':
    'Ab jetzt geht’s mit eigener Ausrüstung los. Sammle Ausrüstung und Fähigkeiten – eines Tages bist du auch so stark! Tippe auf „Du bist dran!“',
  '最初の出撃は、伝説の装備を借りた体験だよ。\nスキルも強化もぜんぶそろった、\nいちばん強い姿で戦ってみよう！':
    'Deine erste Expedition ist eine Demo mit geliehener legendärer Ausrüstung.\nKämpfe in deiner stärksten Form – mit allen Fähigkeiten und vollem Training!',
  '残り時間。0になるか、HPがなくなると終わり': 'Restzeit. Bei 0 oder ohne HP ist Schluss',
  '再開する（HP全回復・+{sec}秒）': 'Wiederbeleben (volle HP, +{sec}s)',
  '▶ 広告を見て再開（HP全回復・+{sec}秒）': '▶ Werbung: Wiederbeleben (volle HP, +{sec}s)',
  '復活！': 'Wiederbelebt!',
  あきらめる: 'Aufgeben',
  '1回のランで1回だけ再開できます': 'Du kannst dich einmal pro Expedition wiederbeleben',
  '敵を倒した余りのダメージは、×{x} になって後ろへ抜ける':
    'Überschüssiger Schaden nach einem Sieg geht mit ×{x} auf die Gegner dahinter über',
  前の2体に同じダメージ: 'Die 2 vordersten Gegner erleiden denselben Schaden',
  '後ろの1体にも{pct}%のダメージ': 'Der Gegner dahinter erleidet auch {pct}% Schaden',
  '群れの全員に{pct}%ずつのダメージ': 'Jeder Gegner der Gruppe erleidet {pct}% Schaden',
  'この駒は2個分に数え、倍率は1つ先から始まる':
    'Dieses Teil zählt als 2, der Multiplikator beginnt eine Stufe weiter',
  '{n}個以上の発火は ×{long}、それより短いと ×{short}':
    'Ab {n} ausgelösten Teilen ×{long}, bei weniger ×{short}',
  'なぞったあと、敵と時間が{s}秒止まる':
    'Nach dem Nachziehen stehen Gegner und Restzeit {s}s still',
  'ななめにつないだ駒は ×{x}': 'Diagonal verbundene Teile: ×{x}',
  '与えたダメージの{pct}%だけHPを回復': 'Heilt HP in Höhe von {pct}% des verursachten Schadens',
  'ボスへのダメージ ×{x}': 'Schaden an Bossen ×{x}',
  '受けたダメージをためて、発火すると前の敵へ返す':
    'Sammelt erlittenen Schaden und gibt ihn beim Auslösen an den vordersten Gegner zurück',
  'セットにあると、勝手に発火するたびにダメージ +{pct}%（最大 +{max}%）':
    'Im Set: bei jedem Selbstfeuern Schaden +{pct}% (max. +{max}%)',
  '発火から{s}秒、盾が攻撃を受けても減らない':
    'Nach dem Auslösen schrumpft der Schild {s}s lang nicht durch Angriffe',
  '最大なぞり {step}個・最大ダメージ {damage}': 'Längste Spur {step} · Höchster Schaden {damage}',
  '・同じ装備・同じレアリティを3つ集めると、鍛冶屋の「合成」（倉庫の詳細カードからも）で1つ上のレアリティを狙えます。成功率はコモン→レア80%（20G）、レア→エピック50%（100G）、エピック→レジェンド25%（500G）。失敗すると、材料と同じレアリティのランダムな装備が1つ手に入ります。矢印の向きは新しく決まります。':
    '• Sammle 3× denselben Gegenstand in gleicher Seltenheit und nutze „Verschmelzen“ in der Schmiede (oder „Fusion“ in der Detailkarte im Lager), um die nächste Seltenheit anzupeilen. Erfolgschance: Gewöhnlich→Selten 80% (20G), Selten→Episch 50% (100G), Episch→Legendär 25% (500G). Bei Fehlschlag bekommst du 1 zufälligen Gegenstand derselben Seltenheit. Die Pfeilrichtungen werden neu ausgewürfelt.',
  最大なぞり: 'Längste Spur',
  '装備中・ロック中・アーティファクトは売りません':
    'Ausgerüstetes, Gesperrtes und Artefakte werden nie verkauft',
  'ここは倉庫。セットに入れていない\n装備と消耗品が入っているよ':
    'Das ist dein Lager. Hier liegen Ausrüstung, die nicht im Set ist, und Verbrauchsitems.',
  '矢印の数は変わらず、方向だけが変わります':
    'Die Zahl der Pfeile bleibt, nur die Richtungen ändern sich',
  'ゴールドが貯まったね！\n「鍛冶屋」で、装備の矢印の向きを\n変えられるよ。「鍛冶屋」を押してね':
    'Du hast Gold gesammelt!\nIn der „Schmiede“ kannst du die Pfeile eines Gegenstands neu ausrichten. Tippe auf „Schmiede“!',
  '鍛冶屋では、装備の矢印の向きを変えたり、\n同じ装備を3つ集めて「合成」して\n上のレアリティを狙えるよ':
    'In der Schmiede kannst du die Pfeile eines Gegenstands neu ausrichten oder 3 gleiche Gegenstände „Verschmelzen“, um eine höhere Seltenheit anzupeilen.',
  '「再抽選」は、矢印の向きがランダムに。\n「指定」は、好きな向きを選べるよ':
    '„Neu würfeln“ dreht die Pfeile in zufällige Richtungen.\nMit „Gezielt“ wählst du die Richtungen selbst.',
  '使える数: {n}つ（装備中・ロック中は除く）': 'Nutzbar: ×{n} (ohne Ausgerüstetes und Gesperrtes)',
  '失敗すると{rarity}のランダムな装備が1つ（矢印の向きは新しく）':
    'Bei Fehlschlag: 1 zufälliger Gegenstand ({rarity}, neue Pfeilrichtungen)',
  '強化とスキルは使わず、勇者は最初の強さ。なぞり方の腕が勝負です。':
    'Kein Training, keine Fähigkeiten: Der Held hat seine Grundwerte. Es zählt nur, wie gut du ziehst.',
  '拾った装備は、拠点の「セット」に\n入れると盤面に落ちてくるよ':
    'Leg gefundene Ausrüstung in der Basis ins „Set“, dann fällt sie aufs Brett.',
  '装備を拾ったら、拠点の「セット」に\n入れると盤面に落ちてくるよ':
    'Findest du Ausrüstung, leg sie in der Basis ins „Set“, dann fällt sie aufs Brett.',
  'アーティファクト（能力 ×{x}・矢印の数は固定）': 'Artefakt (Werte ×{x}, feste Zahl an Pfeilen)',
  '矢印: {dirs}': 'Pfeile: {dirs}',
  '最大なぞり {step}個': 'Längste Spur: {step}',
  'レアリティは{rarity}まで': 'Seltenheit bis {rarity}',
  'セットは{n}種類まで': 'Set: höchstens {n} Arten',
  '強化・スキル・レリックは使わない（勇者は最初の強さ）':
    'Ohne Training, Fähigkeiten und Relikte (Held mit Anfangsstärke)',
  '・戦闘では、セットに入れた武器が盤面に落ちてきます。同じ武器を指でなぞってつなぎ、離すと発火します。となり同士なら、ななめにもつながります。':
    '• Im Kampf fallen die Waffen aus deinem Set aufs Brett. Zieh gleiche Waffen mit dem Finger nach, um sie zu verbinden, und lass los, um sie auszulösen. Benachbarte Teile lassen sich auch diagonal verbinden.',
  '・敵はこちらを待たずに、自分の間合いで攻撃してきます。発火の演出の間だけ、敵も残り時間も止まります。':
    '• Gegner warten nicht auf dich: Sie greifen in ihrem eigenen Takt an. Nur während ein Auslösen abläuft, stehen Gegner und Restzeit still.',
  '・発火した駒は消えて、上から新しい駒が落ちてきます。落ちた先で同じ武器が4つ以上かたまると、勝手に発火します。':
    '• Ausgelöste Teile verschwinden und von oben fallen neue nach. Liegen danach 4 oder mehr gleiche Waffen beisammen, lösen sie von selbst aus.',
  '・セットは5枠。同じ種類は1つだけ入れられます。空いた枠は×の駒になって落ちてきます（となりで発火すると消えます）。':
    '• Ein Set hat 5 Plätze. Jede Art passt nur einmal hinein. Leere Plätze fallen als ×-Teile (sie verschwinden, wenn daneben etwas ausgelöst wird).',
  '・駒1つのダメージは、その武器の攻撃力（レアリティ・覚醒・上乗せ込み）。なぞった順に1つごとに×1.2ずつ強くなるので、長くつなぐほど大きくなります。':
    '• Der Schaden eines Teils ist der Angriff seiner Waffe (inkl. Seltenheit, Erwecken und Bonus). In der gezogenen Reihenfolge wird jedes Teil ×1.2 stärker, also bringen lange Ketten mehr.',
  '・発火した駒の矢印の先にある駒は強化されます（属性の武器は追加ダメージ、物理と打撃は威力、防具は盾）。強化された駒をなぞると、そのぶん上乗せされます。':
    '• Ein ausgelöstes Teil verstärkt die Teile, auf die seine Pfeile zeigen (Elementwaffen: Zusatzschaden, Physisch und Wucht: Stärke, Rüstung: Schild). Ziehst du ein verstärktes Teil nach, kommt das obendrauf.',
  '・防具をなぞると盾になり、敵の攻撃を先に受け止めます。盾は最大HPの半分までためられます。':
    '• Ziehst du Rüstung nach, bekommst du Schild, der gegnerische Angriffe zuerst abfängt. Schild lässt sich bis zur Hälfte deiner max. HP ansammeln.',
  '・状態異常は1回の発火で1回。敵に残った状態に合う属性で発火するとコンボ（感電・爆発・粉砕・浄化・封印）になり、大きなダメージが出ます。':
    '• Ein Zustand wird pro Auslösen einmal verursacht. Löst du mit dem Element aus, das zum Zustand des Gegners passt, entsteht eine Kombo (Schock, Explosion, Zertrümmern, Reinigen, Versiegeln) mit großem Schaden.',
  '・群れを1回の発火でまとめて倒すと残り時間が+1.5秒、ボスを倒すと+8秒のびます。余ったダメージは、同じ群れの後ろの敵へ抜けます。':
    '• Besiegst du eine ganze Gruppe mit einem Auslösen, gibt es +1.5s Restzeit, für einen Boss +8s. Überschüssiger Schaden geht auf die Gegner dahinter in derselben Gruppe über.',
  '必殺技・レリック・スキル': 'Spezialtechniken, Relikte & Fähigkeiten',
  '・決まった武器を、決まった順番で3回なぞると、3回目が必殺技（ダメージ×2.5）になります。出せる必殺技は「セット」の画面と図鑑で確かめられます。':
    '• Ziehst du bestimmte Waffen dreimal in einer bestimmten Reihenfolge nach, wird das dritte Mal eine Spezialtechnik (Schaden ×2.5). Welche Spezialtechniken du hast, siehst du im Bildschirm „Set“ und im Kompendium.',
  '・ボスを倒すたびに、レリックを3つから1つ選べます。レリックは「こうなぞると効く」という条件つきで、その出撃の間だけ続きます。':
    '• Nach jedem besiegten Boss wählst du 1 von 3 Relikten. Ein Relikt hat eine Bedingung („wirkt, wenn du so ziehst“) und hält nur für diese Expedition.',
  '・ボスを倒すたびにスキルポイントが1つ手に入ります。地域選択の「スキル」で、中心から外へ広がる網の節を覚えられます。つながった節だけ覚えられ、振り直しは無料です。':
    '• Jeder besiegte Boss gibt 1 Fähigkeitspunkt. Unter „Fähigkeiten“ in der Gebietsauswahl lernst du Knoten eines Netzes, das sich von der Mitte nach außen ausbreitet. Nur verbundene Knoten sind lernbar, Zurücksetzen ist gratis.',
  '・広告を見ると、ご褒美がもらえます：結果画面で「戦利品を2倍にする」（1日3回、同じ数だけ抽選し直してもう1セット）、鍛冶屋で「無料で再抽選」（1日3回）。':
    '• Für Werbung gibt es Belohnungen: „Doppelte Beute“ im Ergebnis (3-mal pro Tag; gleich viele werden noch einmal ausgelost) und „Gratis neu würfeln“ in der Schmiede (3-mal pro Tag).',
  '・鍛冶屋では矢印の向きを付け直せます（数は変わりません）。レアリティが高いほど料金も上がります。':
    '• In der Schmiede kannst du die Richtungen der Pfeile neu festlegen (die Anzahl bleibt gleich). Je höher die Seltenheit, desto teurer.',
  '戦闘で落ちてくる武器は「セット」で選ぶよ。\n拾った装備もここで入れられる。\n「セット」を押してね':
    'Welche Waffen im Kampf fallen, wählst du im „Set“. Gefundene Ausrüstung kommt auch hier hinein. Tippe auf „Set“!',
  'セットは、制限に合う装備から自動で組まれます':
    'Das Set wird automatisch aus passender Ausrüstung zusammengestellt',
  '3回目のなぞりがダメージ×2.5': 'Die dritte Spur: Schaden ×2.5',
  'スキルポイント +{n}': 'Fähigkeitspunkte +{n}',
  '同じ武器を指でなぞって、離すと発火！\nとなり同士なら、ななめにもつながるよ。\n長くつなぐほど強い':
    'Gleiche Waffen nachziehen und loslassen zum Auslösen! Nachbarn verbinden sich auch diagonal. Je länger, desto stärker',
  '敵はこちらを待たずに攻撃してくる。\n盾の武器をなぞると、盾で受けられるよ':
    'Gegner greifen an, ohne zu warten.\nZieh Schildwaffen nach, um mit Schild abzuwehren',
  '残り時間。0になるか、HPがなくなると終わり。\n拾った装備は持ち帰れるよ':
    'Restzeit. Bei 0 oder ohne HP ist Schluss.\nGefundene Ausrüstung behältst du',
  '消耗品 {n} / {max}': 'Items {n} / {max}',
  'ここで「セット」を選ぶよ。\n選んだ武器が、戦闘で上から落ちてくる。\n空いた枠は×になるから、5つ選ぼう':
    'Hier wählst du dein „Set“.\nDie gewählten Waffen fallen im Kampf von oben.\nLeere Plätze werden zu ×, also wähle 5',
  '攻撃力 {atk}（{element}）': 'Angriff {atk} ({element})',
  'なぞると盾 +{n}': 'Nachziehen: Schild +{n}',
  矢印: 'Pfeile',
  なぞり: 'Spur',
  'つなげるほど1つごとに ×{x}': 'Je verbundenem Teil ×{x}',
  '{s}秒間、与えたダメージの{pct}%を毎秒':
    '{s}s lang jede Sekunde {pct}% des verursachten Schadens',
  盾: 'Schild',
  なぞった数だけ加算: 'Pro gezogenem Teil addiert',
  '発火すると、矢印の先の駒を強化する':
    'Beim Auslösen verstärkt es die Teile, auf die die Pfeile zeigen',
  撤退: 'Rückzug',
  決定: 'OK',
  '動かして見わたす。タップで中身を見る': 'Ziehen zum Umsehen. Tippen zum Lesen',
  覚えている: 'Gelernt',
  つながっていない: 'Nicht verbunden',
  スキル: 'Fähigkeiten',
  'スキルポイント {n}': 'Fähigkeitspunkte {n}',
  '覚える（{n}ポイント）': 'Lernen ({n} Pkt.)',
  'ボスを倒すたびに1ポイント。次の出撃から効く':
    '1 Punkt pro besiegtem Boss. Wirkt ab dem nächsten Einsatz',
  振り直す: 'Zurücksetzen',
  'あと{n}体': '+{n} weitere',
  '効かない！': 'Wirkungslos!',
  なぞりの最後の駒が2回発火する: 'Das letzte Teil einer Spur feuert zweimal',
  '{n}つ以上なぞるとダメージ ×{v}': 'Ab {n} Teilen: Schaden ×{v}',
  '斜めにつないだ駒のダメージ ×{v}': 'Diagonal verbundene Teile: Schaden ×{v}',
  '勝手に発火するたびに盾 +{v}': 'Bei jedem Selbstfeuern: Schild +{v}',
  '{n}つ以上なぞると、与えたダメージの{v}%を回復': 'Ab {n} Teilen: heilt {v}% des Schadens',
  レリックを選ぶ: 'Relikt wählen',
  レリック: 'Relikte',
  見送る: 'Auslassen',
};
