// English: screens and messages. Key: Japanese source string → value: translation
// (keep {placeholders} and the meaning of any '|context' key)
import type { Dict } from '../types';

export const UI: Dict = {
  // src/core/challenge.ts
  アーティファクトは使えない: 'No Artifacts',
  '攻撃装備は {elements} だけ': 'Attack gear: {elements} only',
  '・|sep': ', ',
  防具は使えない: 'No armor',
  'アーティファクト（{item}）は使えない': 'Artifacts not allowed ({item})',
  '{rarity}より上の装備（{item}）がある': 'Gear above {rarity} ({item})',
  '使えない属性の装備（{item}）がある': 'Gear with a banned element ({item})',
  '使えない種類の装備（{item}）がある': 'Gear of a banned type ({item})',
  // src/core/cosmetics.ts
  蒼のマント: 'Blue Cape',
  白銀の鎧: 'Silver Armor',
  黄金の鎧: 'Golden Armor',
  ちびドラゴン: 'Baby Dragon',
  銅のメダル: 'Bronze Medal',
  銀の王冠: 'Silver Crown',
  金の王冠: 'Gold Crown',
  若葉の印: 'Leaf Mark',
  コウモリの翼: 'Bat Wings',
  騎士の旗: "Knight's Banner",
  炎の羽飾り: 'Flame Plume',
  氷の結晶: 'Ice Crystal',
  魔王の翼: "Demon Lord's Wings",
  星の輪: 'Star Halo',

  // src/core/cosmeticRewards.ts
  '{region}で★{stars}（{loop}周目のボスを倒す）':
    '★{stars} in {region} (defeat the Loop {loop} Boss)',
  'エンドレスで{n}周目に着く': 'Reach loop {n} in Endless',

  // src/core/diagnose.ts

  // src/core/economy.ts
  見つかりません: 'Not found',
  消耗品は合成できません: "Consumables can't be fused",
  これ以上のレアリティはありません: 'Already at the highest rarity',
  '装備中は合成に使えません（外してから）': "Equipped items can't be fused (remove it first)",
  ロック中は合成に使えません: "Locked items can't be fused",
  '同じ装備があと{n}つ必要': 'Need {n} more of the same item',
  '{cost}G 必要': 'Need {cost}G',

  // src/core/presets.ts

  // src/core/ranking.ts
  '挑戦 第{n}回': 'Challenge #{n}',
  'エンドレス {month}': 'Endless {month}',
  '上位1%': 'Top 1%',
  '上位10%': 'Top 10%',
  '上位50%': 'Top 50%',
  参加: 'Joined',
  '{season} {title}': '{season} {title}',

  // src/core/shareText.ts
  '挑戦「{name}」でスコア {score}！': 'Scored {score} in the "{name}" Challenge!',
  'エンドレスで{loop}周目に到達！': 'Reached Loop {loop} in Endless!',
  '{region}で{loop}周目に到達！': 'Reached Loop {loop} in {region}!',
  // src/platform/monetization.ts
  '広告（テスト表示）': 'Ad (test)',
  本番ではここに動画広告が流れます: 'A video ad plays here in the real game',

  // src/scenes/BaseScene.ts
  基本: 'Basics',
  ダメージの決まり方: 'How Damage Works',
  必殺技: 'Special Moves',
  地域と敵: 'Regions & Enemies',
  '・草原 → 洞窟 → 城壁の順に敵が一気に強くなり、そのぶんレアな装備が出やすくなります。3周目のボスを倒すと次の地域が開きます。':
    '• Enemies get much tougher from Grassland → Cave → Ramparts, but rarer gear drops more often too. Defeat the loop 3 boss to unlock the next region.',
  '・群れとボスは出撃ごとに変わります。精鋭（硬い・速い・金ぴか）が混ざることも。金ぴかは必ずレア以上を2個落とします。':
    '• Packs and bosses change every run. Elites (Tough, Swift, Golden) may show up. Golden elites always drop 2 items of Rare or better.',
  '・アーティファクトはごくまれに出る特別な装備です。':
    '• Artifacts are special gear that drops very rarely.',
  ご褒美とプレミアム: 'Rewards & Premium',
  '・プレミアム（{price}、買い切り）なら、広告を見なくても同じご褒美を受け取れます。設定から買えます。':
    '• With Premium ({price}, one-time purchase), you get the same rewards without watching ads. Buy it in Settings.',
  '倉庫・鍛冶屋・合成': 'Storage, Smith & Fusing',
  '・消耗品枠は、入れた消耗品を覚えています。ランで使い切ったら、倉庫に同じものがあれば自動で入れ直します（ないときは枠にうすく「自動」と出て、手に入ったら入ります）。手で外すと覚えるのをやめます。':
    '• Consumable slots remember what you put in them. When you use one up in a run, the same item is refilled from Storage automatically (if you have none, the slot shows a faint "Auto" and fills once you get one). Remove it by hand to stop this.',
  '・倉庫の「自動売却」で、ラン後に戦利品から決まったレアリティ以下を自動で売れます。':
    '• With "Auto-Sell" in Storage, loot at or below a chosen rarity is sold automatically after each run.',
  '・倉庫があふれると出撃できません。「一括売却」「まとめて売る」で整理しましょう。大事な装備は詳細カードでロックすると売れなくなります。':
    '• You can\'t start a run while Storage is overflowing. Clear space with "Bulk Sell" or "Select & Sell". Lock important gear on its details card so it can\'t be sold.',
  設定: 'Settings',
  ヘルプ: 'Help',
  ランキング: 'Ranking',
  挑戦: 'Challenge',
  倉庫: 'Storage',
  鍛冶屋: 'Smith',
  図鑑: 'Codex',
  出撃: 'Go!',
  '倉庫があふれています。売却するまで出撃できません':
    'Storage is full. Sell some items to start a run.',
  冒険の記録: 'Adventure Log',
  '出撃|stat': 'Runs',
  '{n}回': '{n}',
  最大ダメージ: 'Max Damage',
  開放した地域: 'Regions Unlocked',
  '{region} {n}周': '{region} Loop {n}',
  '最高到達: {list}': 'Best: {list}',
  '　|sep': '  ·  ',
  まだありません: 'None yet',
  ロック中: 'Locked',
  '売る {price}G': 'Sell {price}G',
  売る: 'Sell',
  アーティファクトを売る: 'Sell Artifact',
  '{item}を{price}Gで売ります': 'Sell {item} for {price}G?',
  ロック中の装備は売れません: "Locked gear can't be sold",
  '売るものをタップで選ぶ（もう一度で外す・長押しで詳細）':
    'Tap items to select them (tap again to unselect, hold for details)',
  '自動売却：オフ': 'Auto-Sell: Off',
  '自動売却：{rarity}': 'Auto-Sell: {rarity}',
  '自動売却：{rarity}以下': 'Auto-Sell: {rarity} or lower',
  '{n}個を売ります（+{gold}G）': 'Items to sell: {n} (+{gold}G)',
  '{n}個を売る +{gold}G': 'Sell ×{n} +{gold}G',
  選んで売る: 'Select Items',
  やめる: 'Cancel',
  まとめて売る: 'Select & Sell',
  '{rarity}  {n}個 +{gold}G': '{rarity}  ×{n} +{gold}G',
  '{rarity}以下  {n}個 +{gold}G': '{rarity} or lower  ×{n} +{gold}G',
  '{rarity}を一括売却': 'Bulk Sell: {rarity}',
  '{rarity}以下を一括売却': 'Bulk Sell: {rarity} or lower',
  '消耗品  {n}個 +{gold}G': 'Consumables  ×{n} +{gold}G',
  消耗品を一括売却: 'Bulk Sell: Consumables',
  '✦付きは残す：オン': 'Keep ✦ Gear: On',
  '✦付きは残す：オフ': 'Keep ✦ Gear: Off',
  一括売却: 'Bulk Sell',
  向きの付け直し: 'Reforge',
  合成: 'Fuse',
  この装備は向きを付け直せません: "This item can't be reforged",
  装備中: 'Equipped',
  付け直す装備を選んでください: 'Choose an item to reforge',
  '付け直し {n}回（毎回 料金×1.5）': 'Reforged ×{n} (cost ×1.5 each time)',
  '再抽選 {gold}G': 'Reroll {gold}G',
  ゴールドが足りません: 'Not enough gold',
  '無料で再抽選（今日あと{n}回）': 'Free Reroll ({n} left today)',
  '▶ 広告を見て無料で再抽選（今日あと{n}回）': '▶ Watch Ad: Free Reroll ({n} left today)',
  '指定: {n}方向を選ぶ': 'Custom: pick exits ({n})',
  '指定 {gold}G': 'Custom {gold}G',
  '方向を{n}つ選んでください': 'Pick the exit directions ({n})',
  強化: 'Upgrade',
  '最大HP {hp}': 'Max HP {hp}',
  '攻撃倍率 ×{mult}': 'Attack Multiplier ×{mult}',
  '出撃 {sec}秒（延長込みの上限 {max}秒）': 'Run Time {sec}s (max {max}s with extensions)',
  '出撃 {sec}秒': 'Run Time {sec}s',
  '{n}枠': '{n} slots',
  '{n}個': 'Capacity {n}',
  最大: 'MAX',
  切替: 'Toggle',
  音量: 'Volume',
  ゲームスピード: 'Game Speed',
  '検証用。×2 なら30秒のランが15秒で終わります':
    'For testing. At ×2, a 30-second run ends in 15 seconds.',
  'プレミアム（購入済み）': 'Premium (Owned)',
  'プレミアム {price}': 'Premium {price}',
  広告なしでご褒美を受け取れます: 'You get rewards without ads',
  'プレミアムになりました！': "You're now Premium!",
  購入を復元: 'Restore Purchases',
  購入を復元しました: 'Purchases restored',
  復元できる購入はありません: 'No purchases to restore',
  '遊び方・強くなるコツ': 'How to Play & Tips',
  案内をもう一度: 'Replay Tutorial',
  '各画面で、案内がもう一度出ます': "Each screen's tutorial will show again",
  振動: 'Vibration',
  '画面揺れ・光': 'Screen Shake & Flash',
  消耗品ボタンの位置: 'Item Buttons Side',
  デバッグ機能: 'Debug Mode',
  着せ替えの見た目をすべて試せます: 'You can try on every look in the Wardrobe',
  言語: 'Language',
  '{auto}（{lang}）': '{auto} ({lang})',
  自動: 'Auto',
  端末の言語: 'device language',
  'オフ（売らない）': "Off (don't sell)",
  コモンを売る: 'Sell Common',
  レア以下を売る: 'Sell Rare or lower',
  エピック以下を売る: 'Sell Epic or lower',
  自動売却: 'Auto-Sell',
  'ラン後に戦利品から売ります。消耗品・アーティファクトは売りません':
    'Sells from your loot after each run. Consumables and Artifacts are never sold.',
  'ようこそ！\n落ちてくる武器をなぞって、敵と戦うゲームだよ。\nまずは「出撃」を押してみよう！':
    'Welcome!\nTrace the falling weapons to fight enemies. First, try tapping "Go!"',
  '合成 {gold}G': 'Fuse {gold}G',
  '合成 {have}/3': 'Fuse {have}/3',
  '{item}（{rarity}）を3つ使って、{target}の{to}を狙います（{gold}G）。\n成功率は{rate}%。失敗すると{rarity}のランダムな装備が1つ手に入ります':
    'Use 3 × {item} ({rarity}) to aim for {to} {target} ({gold}G).\nSuccess rate: {rate}%. If it fails, you get 1 random {rarity} item.',
  '{item}（{rarity}）を3つ使って、{to}を狙います（{gold}G）。\n成功率は{rate}%。失敗すると{rarity}のランダムな装備が1つ手に入ります':
    'Use 3 × {item} ({rarity}) to aim for {to} ({gold}G).\nSuccess rate: {rate}%. If it fails, you get 1 random {rarity} item.',
  合成する: 'Fuse',
  ロック: 'Locked',
  '{n}つ': '×{n}',
  合成する装備を選んでください: 'Choose an item to fuse',
  '同じ装備・同じレアリティを3つで、1つ上のレアリティに':
    '3 of the same item and rarity → the next rarity up',
  '「○つ」の印は、3つ以上揃っている装備です': 'A "×○" mark means you have 3 or more of that item',
  '{rarity} ×3 → {target}の{to} ×1': '{rarity} ×3 → {to} {target} ×1',
  '{rarity} ×3 → {to} ×1': '{rarity} ×3 → {to} ×1',
  '成功率 {rate}%': 'Success rate {rate}%',
  '合成する {gold}G': 'Fuse {gold}G',
  合成できません: "Can't Fuse",
  '合成中…': 'Fusing…',
  タップで閉じる: 'Tap to close',
  '合成成功！': 'Success!',
  '失敗…': 'Failed…',
  実績: 'Achievements',
  '2週替わりの挑戦': 'Biweekly Challenge',
  'エンドレス（月ごと）': 'Endless (Monthly)',
  挑戦はまだ始まっていません: "The Challenge hasn't started yet",
  '（初めて記録を送るときに決まります）': '(set when you first submit a score)',
  'あなたの名前: {name}': 'Your name: {name}',
  変える: 'Change',
  つながりませんでした: "Couldn't connect",
  'シーズンの終わりに: 上位1% {top1}G＋称号 / 上位10% {top10}G＋称号 / 上位50% {top50}G＋称号 / 参加 {joined}G':
    'At season end: Top 1% {top1}G + title / Top 10% {top10}G + title / Top 50% {top50}G + title / Joined {joined}G',
  'ランキングは、サーバーの準備ができたら開きます': 'Rankings open once the server is ready',
  '挑戦が始まったら、ここに順位が出ます': 'Ranks will appear here once the Challenge starts',
  '読み込み中…': 'Loading…',
  'あなた: {rank}位 / {total}人（上位{pct}%）': 'You: #{rank} of {total} (top {pct}%)',
  'まだ記録がありません（参加 {total}人）': 'No score yet (players: {total})',
  '{loop}周・{damage}': 'Loop {loop} · {damage}',
  まだ誰も記録していません: 'No scores yet',
  '{season}: {rank}位 / {total}人（{band}）  +{gold}G':
    '{season}: #{rank} of {total} ({band})  +{gold}G',
  '新しい装飾品: {list}': 'New cosmetics: {list}',
  ランキングの報酬: 'Ranking Rewards',
  受け取る: 'Claim',
  戻る: 'Back',
  冒険者: 'Adventurer',
  いつもの色: 'Default',
  ペット: 'Pet',
  なし: 'None',
  使用中: 'In Use',
  '{band}でもらえる': '{band} reward',
  着せ替え: 'Wardrobe',
  '冒険や挑戦でもらえる、見た目だけの装飾品':
    'Looks earned on adventures and in Challenges. They only change your look.',
  勇者: 'Hero',
  頭: 'Head',
  背中: 'Back',
  名前の飾り: 'Name Badge',
  '舞台: {region}': 'Stage: {region}',
  '・{rule}': '• {rule}',
  'リリースから2週間後に開放！': 'Opens 2 weeks after launch!',
  '開放まで あと{n}日': 'Opens in {n}d',
  '2週間ごとに、地域と制限が入れ替わります。': 'Every 2 weeks, the region and rules change.',
  '全員が同じ敵の並びに、自分の装備で挑み、合計ダメージを競います。':
    'Everyone faces the same enemies with their own gear and competes for total damage.',
  '装備とゴールドは出ません。': 'No gear or gold drops.',
  '残り {days}日{hours}時間': '{days}d {hours}h left',
  '自己ベスト {score}': 'Best: {score}',
  まだ挑戦していません: 'Not tried yet',
  挑戦する: 'Start!',
  '達成 {done} / {total}': 'Completed {done} / {total}',
  達成: 'Done',
  '見つけた必殺技 {found} / {total}': 'Special Moves found {found} / {total}',
  '発動：{hint}': 'Order: {hint}',
  '？？？': '???',
  'ヒント：{teaser}': 'Hint: {teaser}',
  'プレミアム：広告なしでご褒美を受け取れます': 'Premium: you get rewards without ads',
  'プレミアム {price}｜広告なしでご褒美がもらえる': 'Premium {price} | Rewards without ads',
  '詳しく ›': 'More ›',
  'プレミアム {price}（買い切り）': 'Premium {price} (one-time purchase)',
  '広告を見なくても、ご褒美をすぐ受け取れます。\n・結果画面「戦利品を2倍にする」\n・鍛冶屋「無料で再抽選」\n・力尽きたときの「再開」\n（回数はそのまま。強さは変わりません）':
    'Get ad rewards right away, no ads needed:\n• Results: "Double Loot"\n• Smith: "Free Reroll"\n• When you fall: "Revive"\n(Same daily limits. It doesn\'t make you stronger.)',
  購入する: 'Buy',

  // src/scenes/DummyScene.ts
  // src/scenes/LoadoutScene.ts
  全部: 'All',
  閉じる: 'Close',
  あふれた分を売る: 'Sell Overflow',
  '安いものから{n}個を売って倉庫に収めます\n（+{gold}G）':
    'Sell the cheapest items (×{n}) to fit your Storage.\n(+{gold}G)',

  // src/scenes/ResultScene.ts
  '力尽きた…': 'Defeated…',
  '撤退！': 'Retreated!',
  '時間切れ！': "Time's up!",
  ランキングに記録しました: 'Score saved to the Ranking',
  シェア: 'Share',
  '画像を保存しました（文はコピー済み）': 'Image saved (text copied)',
  画像を作れませんでした: "Couldn't create the image",
  '挑戦「{name}」・{region}': 'Challenge "{name}" · {region}',
  'スコア {score}': 'Score {score}',
  '到達 {loop}周目': 'Reached Loop {loop}',
  ボス撃破: 'Bosses Beaten',
  '発火|stat': 'Chains Fired',
  ゴールド: 'Gold',
  一網打尽: 'Wipeouts',
  '自己ベスト！': 'New Best!',
  '★×{n}獲得！': '★×{n} earned!',
  '★獲得！': '★ earned!',
  '新しい地域「{region}」が開放された！': 'New region unlocked: {region}!',
  '戦利品 {n}': 'Loot: {n}',
  '自動売却 {n}個 +{gold}G': 'Auto-sold ×{n} +{gold}G',
  '消耗品を{n}個 補充': 'Consumables refilled ×{n}',
  '挑戦「{name}」': 'Challenge "{name}"',
  'スコア（合計ダメージ） {score}': 'Score (total damage) {score}',
  '自己ベスト {best}（更新！）': 'Best {best} (new!)',
  '自己ベスト {best}': 'Best {best}',
  エンドレスは装備が出ません: 'Endless drops no gear',
  '自己ベスト {loop}周目・ダメージ {damage}': 'Best: Loop {loop} · Damage {damage}',
  戦利品なし: 'No loot',
  タップで能力を確認: 'Tap an item to see its stats',
  タップで早送り: 'Tap to speed up',
  '戦利品を2倍にする（今日あと{n}回）': 'Double Loot ({n} left today)',
  '▶ 広告を見て戦利品を2倍にする（今日あと{n}回）': '▶ Watch Ad: Double Loot ({n} left today)',
  '戦利品 {n}（×2）': 'Loot: {n} (×2)',
  '広告のボーナス +{n}個（自動売却 {sold}個 +{gold}G）':
    'Ad bonus +{n} (auto-sold ×{sold} +{gold}G)',
  '広告のボーナス +{n}個': 'Ad bonus +{n}',
  拠点へ: 'To Base',
  もう一度: 'Play Again',
  倉庫があふれています: 'Storage is full',
  '宝箱から装備をゲット！\n開いたあとにタップすると、能力が見られるよ':
    'You got gear from chests!\nTap an item after it opens to see its stats.',
  '敵を倒すと、宝箱から装備が手に入るよ。\n開いたあとにタップすると、能力が見られる':
    'Defeat enemies to get gear from chests. Tap an item after it opens to see its stats.',

  // src/scenes/RunScene.ts
  '{n}周目': 'Loop {n}',
  'ボス撃破！': 'Boss Down!',
  // src/scenes/StageSelectScene.ts
  地域を選ぶ: 'Choose a Region',
  '出撃！': 'Go!',
  '出撃する地域を選ぶよ。最初は「草原」。\n奥の地域ほど敵は強いけど、\nいい装備が出やすいよ':
    'Choose where to go. Start with "Grassland". Deeper regions have tougher enemies, but better gear drops more often.',
  '準備ができたら「出撃！」': 'When you\'re ready, tap "Go!"',
  '「出撃！」を押して、冒険に出よう！': 'Tap "Go!" to set out on your adventure!',
  '敵HP×{hp}〜 攻撃×{atk}〜\n装備・ゴールドは出ない':
    'Enemy HP ×{hp}+  Atk ×{atk}+\nNo gear or gold',
  '敵HP×{hp} 攻撃×{atk}\nレア以上 {pct}%・最高 {top}':
    'Enemy HP ×{hp}  Atk ×{atk}\nRare or better {pct}% · Up to {top}',
  '最高{n}周': 'Best: Loop {n}',
  記録なし: 'No record',
  '最高{n}周 {stars}': 'Best: Loop {n} {stars}',
  '未到達 {stars}': 'No record {stars}',
  '雑魚: {trend}': 'Enemies: {trend}',
  'ボス: 全地域から毎周ランダム\n最高ダメージ {damage}':
    'Bosses: random from every region each loop\nBest damage: {damage}',
  '{n}周目〜': 'Loop {n}+',
  '装備とゴールドは出ない。到達周回と与えたダメージで自己ベストを目指す':
    'No gear or gold. Aim for a personal best in loops reached and damage dealt.',
  '{note}（ボスはアイコンをタップで特徴）': '{note} (tap a boss icon to see its traits)',
  'ボスは出撃ごとに候補から選ばれます（{n}種）。アイコンをタップで特徴':
    'Each run picks its bosses from this list ({n}). Tap an icon to see its traits.',
  魔王城で魔王を倒すと開放: 'Unlocks when you defeat the Demon Lord in the Demon Castle',
  前の地域の3周目のボスを倒すと開放:
    'Unlocks when you defeat the loop 3 boss of the previous region',

  // src/ui/achievementToast.ts
  '実績達成！': 'Achievement Unlocked!',
  '新しい見た目！': 'New Look!',
  拠点で勇者をタップして着せ替え: 'Tap the hero at the Base to dress up',

  // src/ui/backpackView.ts
  // src/ui/chestReveal.ts
  '売却|sold': 'Sold',
  広告: 'Ad',

  // src/ui/discovery.ts

  // src/ui/itemInfo.ts
  上: 'Up',
  右: 'Right',
  下: 'Down',
  左: 'Left',
  消耗品: 'Consumable',
  '{rarity}（能力 ×{x}）': '{rarity} (stats ×{x})',
  'なし（末端）': 'None (end of chain)',
  '付与: {status} → {element}で{combo}': 'Applies: {status} → {combo} with {element}',
  '付与: {status}': 'Applies: {status}',
  '{status}を消費して{combo}（×{x}）': 'Uses up {status} for {combo} (×{x})',
  '付け直し {n}回': 'Reforged ×{n}',
  '売却 {price}G': 'Sells for {price}G',
  アーティファクト: 'Artifact',
  防御: 'Defense',
  攻撃力: 'Attack',
  '強化込み {n}': 'With upgrades {n}',
  付与: 'Applies',
  '濡れ・油・凍結をまとめて': 'Wet, Oil and Frozen at once',
  '{s}秒': '{s}s',
  '{status}を付ける → {element}の攻撃で{combo}（×{x}）':
    'Applies {status} → {element} attacks trigger {combo} (×{x})',
  '{status}を付ける': 'Applies {status}',
  '{status}の敵に当てると{combo}（×{x}）': 'Hits on {status} enemies trigger {combo} (×{x})',
  ロックする: 'Lock',

  // src/ui/itemList.ts
  攻撃: 'Attack',
  倉庫は空です: 'Storage is empty',
  '★全部': '★All',
  '★{rarity}': '★{rarity}',

  // src/ui/kit/chrome.ts
  '出撃 {n}回': 'Runs: {n}',
  拠点: 'Base',

  // src/ui/pools.ts
  // src/ui/shareCard.ts
  '{loop}周目に到達': 'Reached Loop {loop}',
  '最大ダメージ {damage}': 'Max Damage {damage}',

  // src/ui/tutorial.ts
  '光っているところをタップ（{n}/{total}）': 'Tap the glowing spot ({n}/{total})',
  'タップで次へ（{n}/{total}）': 'Tap to continue ({n}/{total})',
  'スキップ ›': 'Skip ›',
  // src/scenes/BaseScene.ts (guides for the storage / smith / upgrade tabs)
  '使わない装備は「まとめて売る」や\n「一括売却」で、ゴールドにできるよ':
    'Turn unused gear into gold with "Select & Sell" or "Bulk Sell".',
  '装備をタップすると、能力と\n「売る」などのボタンが出るよ。\n押してみよう':
    'Tap an item to see its stats and buttons like "Sell". Give it a try!',
  '「{upgrade}」を強化してみよう！\n強化は、ずっと残るよ。\n押してみてね':
    'Try upgrading "{upgrade}"!\nUpgrades last forever. Tap it!',
  '拾った装備は「倉庫」に入るよ。\n使わない装備は、売ってゴールドにできる。\n「倉庫」を押してね':
    'Gear you pick up goes into "Storage". You can sell unused gear for gold. Tap "Storage"!',
  'ゴールドが貯まったね！\n「強化」で、勇者をずっと強くできるよ。\n「強化」を押してね':
    'You\'ve saved up some gold!\nUse "Upgrade" to make your hero stronger for good. Tap "Upgrade"!',
  'この装備をタップして、選んでみよう': 'Tap this item to select it.',
  レア順: 'By rarity',
  装備ごと: 'By gear',
  黄金ゴブリン: 'Golden Goblin',
  売れません: "Can't Sell",
  'アーティファクトは売れません（1種類につき1つ）': "Artifacts can't be sold (one of each)",
  '0から遊ぶ（今のセーブは残る）': 'Play from zero (your save stays)',
  元のセーブに戻る: 'Back to your save',
  '0からやり直す': 'Start zero over',
  '0のセーブを消して、最初から始めます。元のセーブはそのままです。':
    'Delete the zero save and start from the beginning. Your real save stays as it is.',
  やり直す: 'Start over',
  '攻撃力 +{v}%': 'Attack +{v}%',
  '防御値 +{v}%': 'Defense +{v}%',
  上乗せ: 'Bonus',
  // Trial 「役」 (debug only)
  '撃破！': 'Defeated!',
  '覚醒 最大': 'Awaken MAX',
  '覚醒 0/1': 'Awaken 0/1',
  これ以上は覚醒できません: 'It cannot be awakened any further',
  同じ装備がありません: 'No copy of this gear',
  覚醒: 'Awaken',
  '同じ{item}（{rarity}）を{n}つ使います。\n覚醒 +{from} → +{to}（強さ ×{x}）\n使った装備はなくなります':
    'Uses {n} more {item} ({rarity}).\nAwaken +{from} → +{to} (power ×{x})\nThe gear used is gone',
  覚醒する: 'Awaken',
  '覚醒 +{n}': 'Awaken +{n}',
  まとめて覚醒: 'Awaken all',
  覚醒できる装備がありません: 'No gear can be awakened',
  '今の盤面の装備{g}つを、倉庫の同じ装備{n}つで覚醒させます。\n使った装備はなくなります':
    'Awaken {g} gear on this board with {n} copies from the warehouse.\nThe gear used is gone',
  '{g}つの装備が覚醒': '{g} gear awakened',
  '+{n}（強さ ×{x}）': '+{n} (power ×{x})',
  '覚醒 +{n}（強さ ×{x}）': 'Awaken +{n} (power ×{x})',
  覚醒した装備は合成に使えません: 'Awakened gear cannot be fused',
  覚醒した装備を売る: 'Sell awakened gear',
  セットを選ぶ: 'Pick set',
  ガード: 'Guard',
  '落ちてくる武器を5つまで選ぶ。空きは×になって落ちてくる':
    'Pick up to 5 weapons to fall. Empty slots fall as × pieces',
  '{n} / {max}': '{n} / {max}',
  '出せる必殺技: {list}': 'Special moves: {list}',
  このセットで出せる必殺技はない: 'This set has no special move',
  'この順番で3回なぞると、3回目が必殺技になる':
    'Trace in this order three times: the third is a special move',
  セット: 'Set',
  '同じ武器をなぞって、指を離すと発火': 'Trace the same weapon and let go to fire',
  '敵 {n}体目': 'Enemy {n}',
  '盾 {n}': 'Shield {n}',
  なぞった順: 'Traced',
  'れんさ ×{n}': 'Chain ×{n}',
  '体験おわり！': 'Demo Complete!',
  '借りた伝説の装備は、お返ししたよ\n（体験なので戦利品はなし）':
    'The borrowed legendary gear has been returned.\n(It was a demo, so no loot.)',
  自分で出撃: 'Your Turn!',
  'これが、いちばん強い姿の力！\n最大{step}個なぞって、{damage}ダメージ！':
    "That's the power of your strongest form!\nTraced up to {step} pieces for {damage} damage!",
  'ここからは自分の装備で冒険しよう。\n装備とスキルを集めて、いつかこの姿に！\n「自分で出撃」を押してね':
    'From here on, adventure with your own gear. Collect gear and skills, and someday you\'ll be this strong! Tap "Your Turn!"',
  '最初の出撃は、伝説の装備を借りた体験だよ。\nスキルも強化もぜんぶそろった、\nいちばん強い姿で戦ってみよう！':
    'Your first run is a demo with borrowed legendary gear.\nFight in your strongest form, with every skill and upgrade!',
  '残り時間。0になるか、HPがなくなると終わり': 'Time left. It ends at 0 or when your HP runs out',
  '再開する（HP全回復・+{sec}秒）': 'Revive (full HP, +{sec}s)',
  '▶ 広告を見て再開（HP全回復・+{sec}秒）': '▶ Watch Ad to Revive (full HP, +{sec}s)',
  '復活！': 'Revived!',
  あきらめる: 'Give Up',
  '1回のランで1回だけ再開できます': 'You can revive once per run',
  '敵を倒した余りのダメージは、×{x} になって後ろへ抜ける':
    'Leftover damage from a kill carries on to the enemies behind at ×{x}',
  前の2体に同じダメージ: 'The 2 enemies in front take the same damage',
  '後ろの1体にも{pct}%のダメージ': 'The enemy behind also takes {pct}% damage',
  '群れの全員に{pct}%ずつのダメージ': 'Every enemy in the pack takes {pct}% damage',
  'この駒は2個分に数え、倍率は1つ先から始まる':
    'This piece counts as 2, and its multiplier starts one step ahead',
  '{n}個以上の発火は ×{long}、それより短いと ×{short}':
    'Firing {n} or more: ×{long}; fewer: ×{short}',
  'なぞったあと、敵と時間が{s}秒止まる': 'After you trace it, enemies and the timer stop for {s}s',
  'ななめにつないだ駒は ×{x}': 'Pieces joined diagonally: ×{x}',
  '与えたダメージの{pct}%だけHPを回復': 'Heals HP equal to {pct}% of damage dealt',
  'ボスへのダメージ ×{x}': 'Damage to bosses ×{x}',
  '受けたダメージをためて、発火すると前の敵へ返す':
    'Stores the damage you take and returns it to the front enemy when fired',
  'セットにあると、勝手に発火するたびにダメージ +{pct}%（最大 +{max}%）':
    'While in your set: damage +{pct}% each time pieces fire on their own (max +{max}%)',
  '発火から{s}秒、盾が攻撃を受けても減らない':
    "For {s}s after firing, your shield doesn't shrink when hit",
  '最大なぞり {step}個・最大ダメージ {damage}': 'Longest trace {step} · Max damage {damage}',
  '・同じ装備・同じレアリティを3つ集めると、鍛冶屋の「合成」（倉庫の詳細カードからも）で1つ上のレアリティを狙えます。成功率はコモン→レア80%（20G）、レア→エピック50%（100G）、エピック→レジェンド25%（500G）。失敗すると、材料と同じレアリティのランダムな装備が1つ手に入ります。矢印の向きは新しく決まります。':
    '• Collect 3 of the same item at the same rarity and use "Fuse" at the Smith (or on a details card in Storage) to aim for the next rarity. Success rates: Common→Rare 80% (20G), Rare→Epic 50% (100G), Epic→Legendary 25% (500G). If it fails, you get 1 random item of the same rarity. The arrow directions are rolled anew.',
  最大なぞり: 'Longest Trace',
  '装備中・ロック中・アーティファクトは売りません':
    'Equipped and locked gear and Artifacts are never sold',
  'ここは倉庫。セットに入れていない\n装備と消耗品が入っているよ':
    "This is your Storage. Gear that isn't in your set and consumables are kept here.",
  '矢印の数は変わらず、方向だけが変わります':
    'The number of arrows stays the same; only their directions change',
  'ゴールドが貯まったね！\n「鍛冶屋」で、装備の矢印の向きを\n変えられるよ。「鍛冶屋」を押してね':
    'You\'ve saved up some gold!\nAt the "Smith", you can change the directions of an item\'s arrows. Tap "Smith"!',
  '鍛冶屋では、装備の矢印の向きを変えたり、\n同じ装備を3つ集めて「合成」して\n上のレアリティを狙えるよ':
    'At the Smith, you can change the directions of an item\'s arrows, or "Fuse" 3 of the same item to aim for a higher rarity.',
  '「再抽選」は、矢印の向きがランダムに。\n「指定」は、好きな向きを選べるよ':
    '"Reroll" turns the arrows in random directions.\n"Custom" lets you pick the directions.',
  '使える数: {n}つ（装備中・ロック中は除く）': 'Usable: ×{n} (not counting equipped or locked)',
  '失敗すると{rarity}のランダムな装備が1つ（矢印の向きは新しく）':
    'If it fails: 1 random {rarity} item (new arrow directions)',
  '強化とスキルは使わず、勇者は最初の強さ。なぞり方の腕が勝負です。':
    "No upgrades or skills: the hero is at base strength. It's all about how well you trace.",
  '拾った装備は、拠点の「セット」に\n入れると盤面に落ちてくるよ':
    'Put the gear you found into your "Set" at Base and it will fall onto the board.',
  '装備を拾ったら、拠点の「セット」に\n入れると盤面に落ちてくるよ':
    'When you find gear, put it into your "Set" at Base and it will fall onto the board.',
  'アーティファクト（能力 ×{x}・矢印の数は固定）': 'Artifact (stats ×{x}, fixed number of arrows)',
  '矢印: {dirs}': 'Arrows: {dirs}',
  '最大なぞり {step}個': 'Longest Trace {step}',
  'レアリティは{rarity}まで': 'Rarity up to {rarity}',
  'セットは{n}種類まで': 'Set: up to {n} kinds',
  '強化・スキル・レリックは使わない（勇者は最初の強さ）':
    'No upgrades, skills or relics (hero at starting strength)',
  '・戦闘では、セットに入れた武器が盤面に落ちてきます。同じ武器を指でなぞってつなぎ、離すと発火します。となり同士なら、ななめにもつながります。':
    '• In battle, the weapons in your set fall onto the board. Trace the same weapon with your finger to join the pieces, then let go to fire. Pieces next to each other join diagonally too.',
  '・敵はこちらを待たずに、自分の間合いで攻撃してきます。発火の演出の間だけ、敵も残り時間も止まります。':
    "• Enemies don't wait for you: they attack at their own pace. The enemies and the timer stop only while a firing plays out.",
  '・発火した駒は消えて、上から新しい駒が落ちてきます。落ちた先で同じ武器が4つ以上かたまると、勝手に発火します。':
    '• Fired pieces vanish and new pieces fall from above. If 4 or more of the same weapon end up together after falling, they fire on their own.',
  '・セットは5枠。同じ種類は1つだけ入れられます。空いた枠は×の駒になって落ちてきます（となりで発火すると消えます）。':
    '• A set has 5 slots. You can put in only one of each kind. Empty slots fall as × pieces (they vanish when a piece next to them fires).',
  '・駒1つのダメージは、その武器の攻撃力（レアリティ・覚醒・上乗せ込み）。なぞった順に1つごとに×1.2ずつ強くなるので、長くつなぐほど大きくなります。':
    "• A piece's damage is its weapon's Attack (including rarity, awakening and bonus). Each piece in the traced order is ×1.2 stronger than the last, so longer chains hit harder.",
  '・発火した駒の矢印の先にある駒は強化されます（属性の武器は追加ダメージ、物理と打撃は威力、防具は盾）。強化された駒をなぞると、そのぶん上乗せされます。':
    '• A fired piece boosts the pieces its arrows point at (elemental weapons gain extra damage, Physical and Blunt gain power, armor gains shield). Trace a boosted piece to get that much more.',
  '・防具をなぞると盾になり、敵の攻撃を先に受け止めます。盾は最大HPの半分までためられます。':
    '• Tracing armor gives you shield, which takes enemy attacks first. You can store shield up to half your max HP.',
  '・状態異常は1回の発火で1回。敵に残った状態に合う属性で発火するとコンボ（感電・爆発・粉砕・浄化・封印）になり、大きなダメージが出ます。':
    '• A status is applied once per firing. Fire with the element that matches a status left on the enemy to trigger a combo (Shock, Explosion, Shatter, Purify, Seal) for big damage.',
  '・群れを1回の発火でまとめて倒すと残り時間が+1.5秒、ボスを倒すと+8秒のびます。余ったダメージは、同じ群れの後ろの敵へ抜けます。':
    '• Defeat a whole pack with one firing to gain +1.5s of time; defeat a boss to gain +8s. Leftover damage carries over to the enemies behind in the same pack.',
  '必殺技・レリック・スキル': 'Special Moves, Relics & Skills',
  '・決まった武器を、決まった順番で3回なぞると、3回目が必殺技（ダメージ×2.5）になります。出せる必殺技は「セット」の画面と図鑑で確かめられます。':
    '• Trace certain weapons in a certain order three times and the third becomes a special move (damage ×2.5). Check which special moves you can use on the "Set" screen and in the Codex.',
  '・ボスを倒すたびに、レリックを3つから1つ選べます。レリックは「こうなぞると効く」という条件つきで、その出撃の間だけ続きます。':
    '• Each time you beat a boss, you choose 1 of 3 relics. A relic comes with a condition ("trace like this and it works") and lasts only for that run.',
  '・ボスを倒すたびにスキルポイントが1つ手に入ります。地域選択の「スキル」で、中心から外へ広がる網の節を覚えられます。つながった節だけ覚えられ、振り直しは無料です。':
    '• Each boss you beat gives 1 skill point. Under "Skills" on the region screen, you can learn nodes of a web that spreads out from the center. Only connected nodes can be learned, and resetting is free.',
  '・広告を見ると、ご褒美がもらえます：結果画面で「戦利品を2倍にする」（1日3回、同じ数だけ抽選し直してもう1セット）、鍛冶屋で「無料で再抽選」（1日3回）。':
    '• Watch an ad to get a reward: "Double Loot" on the results screen (3 per day; the same number is drawn again as a second batch) and "Free Reroll" at the Smith (3 per day).',
  '・鍛冶屋では矢印の向きを付け直せます（数は変わりません）。レアリティが高いほど料金も上がります。':
    '• At the Smith you can redo the directions of the arrows (their number stays the same). The higher the rarity, the higher the price.',
  '戦闘で落ちてくる武器は「セット」で選ぶよ。\n拾った装備もここで入れられる。\n「セット」を押してね':
    'Pick the weapons that fall in battle under "Set". Gear you find goes in here too.\nTap "Set"!',
  'セットは、制限に合う装備から自動で組まれます':
    'The set is built automatically from gear that fits the rules',
  '3回目のなぞりがダメージ×2.5': 'The third trace deals damage ×2.5',
  'スキルポイント +{n}': 'Skill points +{n}',
  '同じ武器を指でなぞって、離すと発火！\nとなり同士なら、ななめにもつながるよ。\n長くつなぐほど強い':
    'Trace the same weapon and let go to fire!\nNeighbors join diagonally too.\nThe longer the chain, the stronger',
  '敵はこちらを待たずに攻撃してくる。\n盾の武器をなぞると、盾で受けられるよ':
    'Enemies attack without waiting for you.\nTrace shield weapons to block with a shield',
  '残り時間。0になるか、HPがなくなると終わり。\n拾った装備は持ち帰れるよ':
    'Time left. It ends at 0 or when your HP runs out.\nYou keep the gear you found',
  '消耗品 {n} / {max}': 'Consumables {n} / {max}',
  'ここで「セット」を選ぶよ。\n選んだ武器が、戦闘で上から落ちてくる。\n空いた枠は×になるから、5つ選ぼう':
    'Pick your "Set" here.\nThe weapons you pick fall from above in battle.\nEmpty slots become ×, so pick 5',
  '攻撃力 {atk}（{element}）': 'Attack {atk} ({element})',
  'なぞると盾 +{n}': 'Trace for shield +{n}',
  矢印: 'Arrows',
  なぞり: 'Trace',
  'つなげるほど1つごとに ×{x}': 'Each piece joined: ×{x}',
  '{s}秒間、与えたダメージの{pct}%を毎秒': 'For {s}s: {pct}% of the damage dealt, every second',
  盾: 'Shield',
  なぞった数だけ加算: 'Added per piece traced',
  '発火すると、矢印の先の駒を強化する': 'When fired, boosts the pieces its arrows point at',
  撤退: 'Retreat',
  決定: 'OK',
  '動かして見わたす。タップで中身を見る': 'Drag to look around. Tap a node to read it',
  覚えている: 'Learned',
  つながっていない: 'Not connected',
  スキル: 'Skills',
  'スキルポイント {n}': 'Skill points {n}',
  '覚える（{n}ポイント）': 'Learn ({n} pt)',
  'ボスを倒すたびに1ポイント。次の出撃から効く':
    '1 point per boss beaten. Takes effect from the next run',
  振り直す: 'Reset',
  'あと{n}体': '+{n} more',
  '効かない！': 'No effect!',
  なぞりの最後の駒が2回発火する: 'The last piece of a trace fires twice',
  '{n}つ以上なぞるとダメージ ×{v}': 'Trace {n}+ pieces: damage ×{v}',
  '斜めにつないだ駒のダメージ ×{v}': 'Pieces joined diagonally: damage ×{v}',
  '勝手に発火するたびに盾 +{v}': 'Each self-firing: shield +{v}',
  '{n}つ以上なぞると、与えたダメージの{v}%を回復':
    'Trace {n}+ pieces: heal {v}% of the damage dealt',
  レリックを選ぶ: 'Choose a relic',
  レリック: 'Relics',
  見送る: 'Pass',
};
