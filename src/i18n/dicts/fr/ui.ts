// French: screens and messages. Key: Japanese source string → value: translation
// (keep {placeholders} and the meaning of any '|context' key)
import type { Dict } from '../types';

export const UI: Dict = {
  // src/core/challenge.ts
  アーティファクトは使えない: 'Artefacts interdits',
  '攻撃装備は {elements} だけ': "Équipement d'attaque : {elements} uniquement",
  '・|sep': ', ',
  防具は使えない: 'Armures interdites',
  'アーティファクト（{item}）は使えない': 'Artefact interdit ({item})',
  '{rarity}より上の装備（{item}）がある': 'Objet au-dessus de {rarity} ({item})',
  '使えない属性の装備（{item}）がある': "Objet d'un élément interdit ({item})",
  '使えない種類の装備（{item}）がある': "Objet d'un type interdit ({item})",
  // src/core/cosmetics.ts
  蒼のマント: 'Cape azur',
  白銀の鎧: "Armure d'argent",
  黄金の鎧: "Armure d'or",
  ちびドラゴン: 'Bébé dragon',
  銅のメダル: 'Médaille de bronze',
  銀の王冠: "Couronne d'argent",
  金の王冠: "Couronne d'or",
  若葉の印: 'Marque de feuille',
  コウモリの翼: 'Ailes de chauve-souris',
  騎士の旗: 'Bannière du chevalier',
  炎の羽飾り: 'Plumet de flammes',
  氷の結晶: 'Cristal de glace',
  魔王の翼: 'Ailes du Roi démon',
  星の輪: 'Halo étoilé',

  // src/core/cosmeticRewards.ts
  '{region}で★{stars}（{loop}周目のボスを倒す）':
    '{region} : ★{stars} (bats le boss du tour {loop})',
  'エンドレスで{n}周目に着く': 'Atteins le tour {n} en mode Infini',

  // src/core/diagnose.ts

  // src/core/economy.ts
  見つかりません: 'Introuvable',
  消耗品は合成できません: 'Impossible de fusionner un consommable',
  これ以上のレアリティはありません: 'Déjà à la rareté maximale',
  '装備中は合成に使えません（外してから）':
    "Un objet équipé ne peut pas être fusionné (retire-le d'abord)",
  ロック中は合成に使えません: 'Un objet verrouillé ne peut pas être fusionné',
  '同じ装備があと{n}つ必要': 'Exemplaires manquants : {n}',
  '{cost}G 必要': 'Il te faut {cost}G',

  // src/core/presets.ts

  // src/core/ranking.ts
  '挑戦 第{n}回': 'Défi n°{n}',
  'エンドレス {month}': 'Infini {month}',
  '上位1%': 'Top 1%',
  '上位10%': 'Top 10%',
  '上位50%': 'Top 50%',
  参加: 'Participation',
  '{season} {title}': '{season} · {title}',

  // src/core/shareText.ts
  '挑戦「{name}」でスコア {score}！': 'Score de {score} au Défi « {name} » !',
  'エンドレスで{loop}周目に到達！': 'Tour {loop} atteint en mode Infini !',
  '{region}で{loop}周目に到達！': '{region} : tour {loop} atteint !',
  // src/platform/monetization.ts
  '広告（テスト表示）': 'Pub (test)',
  本番ではここに動画広告が流れます: 'Une pub vidéo passe ici dans le vrai jeu',

  // src/scenes/BaseScene.ts
  基本: 'Les bases',
  ダメージの決まり方: 'Calcul des dégâts',
  必殺技: 'Coups spéciaux',
  地域と敵: 'Régions et ennemis',
  '・草原 → 洞窟 → 城壁の順に敵が一気に強くなり、そのぶんレアな装備が出やすくなります。3周目のボスを倒すと次の地域が開きます。':
    "• Prairie → Grotte → Remparts : les ennemis deviennent bien plus coriaces, mais l'équipement rare tombe aussi plus souvent. Vaincs le boss du tour 3 pour débloquer la région suivante.",
  '・群れとボスは出撃ごとに変わります。精鋭（硬い・速い・金ぴか）が混ざることも。金ぴかは必ずレア以上を2個落とします。':
    '• Les groupes et les boss changent à chaque expédition. Des élites (Coriace, Rapide, Doré) peuvent apparaître. Les élites « Doré » lâchent toujours 2 objets Rare ou mieux.',
  '・アーティファクトはごくまれに出る特別な装備です。':
    '• Les Artefacts sont des objets spéciaux qui tombent très rarement.',
  ご褒美とプレミアム: 'Récompenses et Premium',
  '・プレミアム（{price}、買い切り）なら、広告を見なくても同じご褒美を受け取れます。設定から買えます。':
    '• Avec Premium ({price}, achat unique), tu reçois les mêmes récompenses sans regarder de pub. Achète-le dans les Réglages.',
  '倉庫・鍛冶屋・合成': 'Réserve, Forge et Fusion',
  '・消耗品枠は、入れた消耗品を覚えています。ランで使い切ったら、倉庫に同じものがあれば自動で入れ直します（ないときは枠にうすく「自動」と出て、手に入ったら入ります）。手で外すと覚えるのをやめます。':
    "• Les places de consommables retiennent ce que tu y mets. Quand tu en épuises un pendant une expédition, le même objet est repris automatiquement dans la Réserve (si tu n'en as plus, la place affiche un « Auto » pâle et se remplit dès que tu en obtiens un). Retire-le à la main pour arrêter.",
  '・倉庫の「自動売却」で、ラン後に戦利品から決まったレアリティ以下を自動で売れます。':
    "• Avec la « Vente auto » de la Réserve, le butin d'une rareté choisie ou inférieure est vendu automatiquement après chaque expédition.",
  '・倉庫があふれると出撃できません。「一括売却」「まとめて売る」で整理しましょう。大事な装備は詳細カードでロックすると売れなくなります。':
    "• Impossible de partir en expédition si la Réserve déborde. Fais de la place avec « Vente groupée » ou « Vente au choix ». Verrouille l'équipement important sur sa fiche pour qu'il ne puisse pas être vendu.",
  設定: 'Réglages',
  ヘルプ: 'Aide',
  ランキング: 'Classement',
  挑戦: 'Défi',
  倉庫: 'Réserve',
  鍛冶屋: 'Forge',
  図鑑: 'Codex',
  出撃: 'Partir !',
  '倉庫があふれています。売却するまで出撃できません':
    'La Réserve est pleine. Vends des objets pour pouvoir partir.',
  冒険の記録: "Journal d'aventure",
  '出撃|stat': 'Expéditions',
  '{n}回': '{n}',
  最大ダメージ: 'Dégâts max',
  開放した地域: 'Régions débloquées',
  '{region} {n}周': '{region} (tour {n})',
  '最高到達: {list}': 'Record : {list}',
  '　|sep': '  ·  ',
  まだありません: 'Rien pour le moment',
  ロック中: 'Verrouillé',
  '売る {price}G': 'Vendre {price}G',
  売る: 'Vendre',
  アーティファクトを売る: "Vendre l'Artefact",
  '{item}を{price}Gで売ります': 'Vendre {item} pour {price}G ?',
  ロック中の装備は売れません: 'Impossible de vendre un objet verrouillé',
  '売るものをタップで選ぶ（もう一度で外す・長押しで詳細）':
    'Touche les objets à vendre (touche encore pour annuler, maintiens pour les détails)',
  '自動売却：オフ': 'Vente auto : désactivée',
  '自動売却：{rarity}': 'Vente auto : {rarity}',
  '自動売却：{rarity}以下': 'Vente auto : {rarity} ou moins',
  '{n}個を売ります（+{gold}G）': 'Objets à vendre : {n} (+{gold}G)',
  '{n}個を売る +{gold}G': 'Vendre ×{n} +{gold}G',
  選んで売る: 'Choisir',
  やめる: 'Annuler',
  まとめて売る: 'Vente au choix',
  '{rarity}  {n}個 +{gold}G': '{rarity}  ×{n} +{gold}G',
  '{rarity}以下  {n}個 +{gold}G': '{rarity} ou moins  ×{n} +{gold}G',
  '{rarity}を一括売却': 'Vente groupée : {rarity}',
  '{rarity}以下を一括売却': 'Vente groupée : {rarity} ou moins',
  '消耗品  {n}個 +{gold}G': 'Consommables  ×{n} +{gold}G',
  消耗品を一括売却: 'Vente groupée : consommables',
  '✦付きは残す：オン': 'Garder les ✦ : oui',
  '✦付きは残す：オフ': 'Garder les ✦ : non',
  一括売却: 'Vente groupée',
  向きの付け直し: 'Reforger',
  合成: 'Fusionner',
  この装備は向きを付け直せません: 'Cet objet ne peut pas être reforgé',
  装備中: 'Équipé',
  付け直す装備を選んでください: 'Choisis un objet à reforger',
  '付け直し {n}回（毎回 料金×1.5）': 'Reforgé ×{n} (coût ×1.5 à chaque fois)',
  '再抽選 {gold}G': 'Relancer {gold}G',
  ゴールドが足りません: "Pas assez d'or",
  '無料で再抽選（今日あと{n}回）': "Relance gratuite (encore {n} aujourd'hui)",
  '▶ 広告を見て無料で再抽選（今日あと{n}回）': "▶ Pub : relance gratuite (encore {n} aujourd'hui)",
  '指定: {n}方向を選ぶ': 'Au choix : sorties ({n})',
  '指定 {gold}G': 'Au choix {gold}G',
  '方向を{n}つ選んでください': 'Choisis le sens des sorties ({n})',
  強化: 'Améliorer',
  '最大HP {hp}': 'HP max {hp}',
  '攻撃倍率 ×{mult}': "Multiplicateur d'attaque ×{mult}",
  '出撃 {sec}秒（延長込みの上限 {max}秒）':
    "Durée d'expédition {sec} s (max {max} s avec les bonus)",
  '出撃 {sec}秒': "Durée d'expédition {sec} s",
  '{n}枠': 'Places : {n}',
  '{n}個': 'Capacité : {n}',
  最大: 'MAX',
  切替: 'Changer',
  音量: 'Volume',
  ゲームスピード: 'Vitesse du jeu',
  '検証用。×2 なら30秒のランが15秒で終わります':
    'Pour les tests. À ×2, une expédition de 30 secondes dure 15 secondes.',
  'プレミアム（購入済み）': 'Premium (acheté)',
  'プレミアム {price}': 'Premium {price}',
  広告なしでご褒美を受け取れます: 'Tu reçois les récompenses sans pub',
  'プレミアムになりました！': 'Tu es maintenant Premium !',
  購入を復元: 'Restaurer les achats',
  購入を復元しました: 'Achats restaurés',
  復元できる購入はありません: 'Aucun achat à restaurer',
  '遊び方・強くなるコツ': 'Comment jouer et astuces',
  案内をもう一度: 'Revoir le tutoriel',
  '各画面で、案内がもう一度出ます': 'Le tutoriel de chaque écran va réapparaître',
  振動: 'Vibrations',
  '画面揺れ・光': 'Tremblements et flashs',
  消耗品ボタンの位置: 'Côté des boutons d’objets',
  デバッグ機能: 'Mode débogage',
  着せ替えの見た目をすべて試せます: 'Vous pouvez essayer toutes les apparences de la Garde-robe',
  言語: 'Langue',
  '{auto}（{lang}）': '{auto} ({lang})',
  自動: 'Auto',
  端末の言語: "langue de l'appareil",
  'オフ（売らない）': 'Désactivée (ne rien vendre)',
  コモンを売る: 'Vendre Commun',
  レア以下を売る: 'Vendre Rare ou moins',
  エピック以下を売る: 'Vendre Épique ou moins',
  自動売却: 'Vente auto',
  'ラン後に戦利品から売ります。消耗品・アーティファクトは売りません':
    'Vend une partie du butin après chaque expédition. Consommables et Artefacts ne sont jamais vendus.',
  'ようこそ！\n落ちてくる武器をなぞって、敵と戦うゲームだよ。\nまずは「出撃」を押してみよう！':
    'Bienvenue !\nTrace les armes qui tombent pour combattre les ennemis. Pour commencer, touche « Partir ! »',
  '合成 {gold}G': 'Fusionner {gold}G',
  '合成 {have}/3': 'Fusionner {have}/3',
  '{item}（{rarity}）を3つ使って、{target}の{to}を狙います（{gold}G）。\n成功率は{rate}%。失敗すると{rarity}のランダムな装備が1つ手に入ります':
    "Utilise 3 × {item} ({rarity}) pour viser {target} {to} ({gold}G).\nTaux de réussite : {rate}%. En cas d'échec, tu obtiens 1 objet {rarity} aléatoire.",
  '{item}（{rarity}）を3つ使って、{to}を狙います（{gold}G）。\n成功率は{rate}%。失敗すると{rarity}のランダムな装備が1つ手に入ります':
    "Utilise 3 × {item} ({rarity}) pour viser la rareté {to} ({gold}G).\nTaux de réussite : {rate}%. En cas d'échec, tu obtiens 1 objet {rarity} aléatoire.",
  合成する: 'Fusionner',
  ロック: 'Verrouillé',
  '{n}つ': '×{n}',
  合成する装備を選んでください: 'Choisis un objet à fusionner',
  '同じ装備・同じレアリティを3つで、1つ上のレアリティに':
    '3 fois le même objet de même rareté → rareté supérieure',
  '「○つ」の印は、3つ以上揃っている装備です':
    'La marque « ×○ » signale un objet que tu as en 3 exemplaires ou plus',
  '{rarity} ×3 → {target}の{to} ×1': '{rarity} ×3 → {target} {to} ×1',
  '{rarity} ×3 → {to} ×1': '{rarity} ×3 → {to} ×1',
  '成功率 {rate}%': 'Réussite {rate}%',
  '合成する {gold}G': 'Fusionner {gold}G',
  合成できません: 'Fusion impossible',
  '合成中…': 'Fusion…',
  タップで閉じる: 'Touche pour fermer',
  '合成成功！': 'Réussite !',
  '失敗…': 'Échec…',
  実績: 'Succès',
  '2週替わりの挑戦': 'Défi de la quinzaine',
  'エンドレス（月ごと）': 'Infini (mensuel)',
  挑戦はまだ始まっていません: "Le Défi n'a pas encore commencé",
  '（初めて記録を送るときに決まります）': '(choisi quand tu envoies ton premier score)',
  'あなたの名前: {name}': 'Ton nom : {name}',
  変える: 'Changer',
  つながりませんでした: 'Connexion impossible',
  'シーズンの終わりに: 上位1% {top1}G＋称号 / 上位10% {top10}G＋称号 / 上位50% {top50}G＋称号 / 参加 {joined}G':
    'En fin de saison : Top 1% {top1}G + titre / Top 10% {top10}G + titre / Top 50% {top50}G + titre / Participation {joined}G',
  'ランキングは、サーバーの準備ができたら開きます':
    'Le classement ouvrira quand le serveur sera prêt',
  '挑戦が始まったら、ここに順位が出ます': 'Les rangs apparaîtront ici quand le Défi commencera',
  '読み込み中…': 'Chargement…',
  'あなた: {rank}位 / {total}人（上位{pct}%）': 'Toi : rang {rank} / {total} (top {pct}%)',
  'まだ記録がありません（参加 {total}人）': 'Pas encore de score (joueurs : {total})',
  '{loop}周・{damage}': 'Tour {loop} · {damage}',
  まだ誰も記録していません: 'Aucun score pour le moment',
  '{season}: {rank}位 / {total}人（{band}）  +{gold}G':
    '{season} : rang {rank} / {total} ({band})  +{gold}G',
  '新しい装飾品: {list}': 'Nouveaux cosmétiques : {list}',
  ランキングの報酬: 'Récompenses du classement',
  受け取る: 'Récupérer',
  戻る: 'Retour',
  冒険者: 'Aventurier',
  いつもの色: 'Par défaut',
  ペット: 'Compagnon',
  なし: 'Aucun',
  使用中: 'Utilisé',
  '{band}でもらえる': 'Récompense : {band}',
  着せ替え: 'Garde-robe',
  '冒険や挑戦でもらえる、見た目だけの装飾品':
    'Apparences gagnées en aventure et aux Défis. Elles ne changent que le look.',
  勇者: 'Héros',
  頭: 'Tête',
  背中: 'Dos',
  名前の飾り: 'Badge de nom',
  '舞台: {region}': 'Lieu : {region}',
  '・{rule}': '• {rule}',
  'リリースから2週間後に開放！': 'Ouvre 2 semaines après la sortie !',
  '開放まで あと{n}日': 'Ouverture dans {n} j',
  '2週間ごとに、地域と制限が入れ替わります。':
    'Toutes les 2 semaines, la région et les règles changent.',
  '全員が同じ敵の並びに、自分の装備で挑み、合計ダメージを競います。':
    'Tout le monde affronte les mêmes ennemis avec son propre équipement, et le total de dégâts fait le classement.',
  '装備とゴールドは出ません。': 'Ni équipement ni or à gagner.',
  '残り {days}日{hours}時間': 'Encore {days} j {hours} h',
  '自己ベスト {score}': 'Record : {score}',
  まだ挑戦していません: 'Pas encore tenté',
  挑戦する: "C'est parti !",
  '達成 {done} / {total}': 'Réussis {done} / {total}',
  達成: 'Réussi',
  '見つけた必殺技 {found} / {total}': 'Coups spéciaux trouvés {found} / {total}',
  '発動：{hint}': 'Ordre : {hint}',
  '？？？': '???',
  'ヒント：{teaser}': 'Indice : {teaser}',
  'プレミアム：広告なしでご褒美を受け取れます': 'Premium : reçois les récompenses sans pub',
  'プレミアム {price}｜広告なしでご褒美がもらえる': 'Premium {price} | Récompenses sans pub',
  '詳しく ›': 'Détails ›',
  'プレミアム {price}（買い切り）': 'Premium {price} (achat unique)',
  '広告を見なくても、ご褒美をすぐ受け取れます。\n・結果画面「戦利品を2倍にする」\n・鍛冶屋「無料で再抽選」\n・力尽きたときの「再開」\n（回数はそのまま。強さは変わりません）':
    'Reçois les récompenses tout de suite, sans pub :\n• Résultats : « Doubler le butin »\n• Forge : « Relance gratuite »\n• Quand tu tombes : « Ressusciter »\n(Mêmes limites par jour. Ça ne te rend pas plus fort.)',
  購入する: 'Acheter',

  // src/scenes/DummyScene.ts
  // src/scenes/LoadoutScene.ts
  全部: 'Tout',
  閉じる: 'Fermer',
  あふれた分を売る: 'Vendre le surplus',
  '安いものから{n}個を売って倉庫に収めます\n（+{gold}G）':
    'Vend les objets les moins chers (×{n}) pour faire de la place dans la Réserve.\n(+{gold}G)',

  // src/scenes/ResultScene.ts
  '力尽きた…': 'Vaincu…',
  '撤退！': 'Retraite !',
  '時間切れ！': 'Temps écoulé !',
  ランキングに記録しました: 'Score enregistré au classement',
  シェア: 'Partager',
  '画像を保存しました（文はコピー済み）': 'Image enregistrée (texte copié)',
  画像を作れませんでした: "Impossible de créer l'image",
  '挑戦「{name}」・{region}': 'Défi « {name} » · {region}',
  'スコア {score}': 'Score {score}',
  '到達 {loop}周目': 'Tour atteint : {loop}',
  ボス撃破: 'Boss vaincus',
  '発火|stat': 'Chaînes lancées',
  ゴールド: 'Or',
  一網打尽: 'Coups de filet',
  '自己ベスト！': 'Nouveau record !',
  '★×{n}獲得！': 'Gain : ★×{n} !',
  '★獲得！': '★ obtenue !',
  '新しい地域「{region}」が開放された！': 'Nouvelle région débloquée : {region} !',
  '戦利品 {n}': 'Butin : {n}',
  '自動売却 {n}個 +{gold}G': 'Vente auto ×{n} +{gold}G',
  '消耗品を{n}個 補充': 'Consommables rechargés ×{n}',
  '挑戦「{name}」': 'Défi « {name} »',
  'スコア（合計ダメージ） {score}': 'Score (dégâts totaux) {score}',
  '自己ベスト {best}（更新！）': 'Record {best} (nouveau !)',
  '自己ベスト {best}': 'Record {best}',
  エンドレスは装備が出ません: "Pas d'équipement en mode Infini",
  '自己ベスト {loop}周目・ダメージ {damage}': 'Record : tour {loop} · dégâts {damage}',
  戦利品なし: 'Pas de butin',
  タップで能力を確認: 'Touche un objet pour voir ses stats',
  タップで早送り: 'Touche pour accélérer',
  '戦利品を2倍にする（今日あと{n}回）': "Doubler le butin (encore {n} aujourd'hui)",
  '▶ 広告を見て戦利品を2倍にする（今日あと{n}回）':
    "▶ Pub : doubler le butin (encore {n} aujourd'hui)",
  '戦利品 {n}（×2）': 'Butin : {n} (×2)',
  '広告のボーナス +{n}個（自動売却 {sold}個 +{gold}G）':
    'Bonus pub +{n} (vente auto ×{sold} +{gold}G)',
  '広告のボーナス +{n}個': 'Bonus pub +{n}',
  拠点へ: 'Vers la Base',
  もう一度: 'Rejouer',
  倉庫があふれています: 'Réserve pleine',
  '宝箱から装備をゲット！\n開いたあとにタップすると、能力が見られるよ':
    "Tu as trouvé de l'équipement dans des coffres !\nTouche un objet une fois ouvert pour voir ses stats.",
  '敵を倒すと、宝箱から装備が手に入るよ。\n開いたあとにタップすると、能力が見られる':
    "Vaincs des ennemis pour obtenir de l'équipement dans des coffres. Touche un objet une fois ouvert pour voir ses stats.",

  // src/scenes/RunScene.ts
  '{n}周目': 'Tour {n}',
  'ボス撃破！': 'Boss vaincu !',
  // src/scenes/StageSelectScene.ts
  地域を選ぶ: 'Choisis une région',
  '出撃！': 'Partir !',
  '出撃する地域を選ぶよ。最初は「草原」。\n奥の地域ほど敵は強いけど、\nいい装備が出やすいよ':
    'Choisis ta destination. Commence par « Prairie ». Les régions lointaines ont des ennemis plus coriaces, mais le bon équipement y tombe plus souvent.',
  '準備ができたら「出撃！」': 'Quand tu es prêt, touche « Partir ! »',
  '「出撃！」を押して、冒険に出よう！': "Touche « Partir ! » pour te lancer dans l'aventure !",
  '敵HP×{hp}〜 攻撃×{atk}〜\n装備・ゴールドは出ない':
    'HP ennemis ×{hp}+  Atq ×{atk}+\nNi équipement ni or',
  '敵HP×{hp} 攻撃×{atk}\nレア以上 {pct}%・最高 {top}':
    'HP ennemis ×{hp}  Atq ×{atk}\nRare ou mieux {pct}% · Max {top}',
  '最高{n}周': 'Record : tour {n}',
  記録なし: 'Aucun record',
  '最高{n}周 {stars}': 'Record : tour {n} {stars}',
  '未到達 {stars}': 'Aucun record {stars}',
  '雑魚: {trend}': 'Ennemis : {trend}',
  'ボス: 全地域から毎周ランダム\n最高ダメージ {damage}':
    'Boss : au hasard parmi toutes les régions, à chaque tour\nRecord de dégâts : {damage}',
  '{n}周目〜': 'Tour {n}+',
  '装備とゴールドは出ない。到達周回と与えたダメージで自己ベストを目指す':
    'Ni équipement ni or. Vise un record de tours atteints et de dégâts infligés.',
  '{note}（ボスはアイコンをタップで特徴）':
    "{note} (touche l'icône d'un boss pour voir ses traits)",
  'ボスは出撃ごとに候補から選ばれます（{n}種）。アイコンをタップで特徴':
    'Chaque expédition tire ses boss de cette liste ({n}). Touche une icône pour voir ses traits.',
  魔王城で魔王を倒すと開放: 'Se débloque en battant le Roi démon au Château démoniaque',
  前の地域の3周目のボスを倒すと開放:
    'Se débloque en battant le boss du tour 3 de la région précédente',

  // src/ui/achievementToast.ts
  '実績達成！': 'Succès débloqué !',
  '新しい見た目！': 'Nouvelle apparence !',
  拠点で勇者をタップして着せ替え: 'Touche le héros à la Base pour changer son apparence',

  // src/ui/backpackView.ts
  // src/ui/chestReveal.ts
  '売却|sold': 'Vendu',
  広告: 'Pub',

  // src/ui/discovery.ts

  // src/ui/itemInfo.ts
  上: 'Haut',
  右: 'Droite',
  下: 'Bas',
  左: 'Gauche',
  消耗品: 'Consommable',
  '{rarity}（能力 ×{x}）': '{rarity} (stats ×{x})',
  'なし（末端）': 'Aucune (fin de chaîne)',
  '付与: {status} → {element}で{combo}': 'Applique : {status} → {combo} avec {element}',
  '付与: {status}': 'Applique : {status}',
  '{status}を消費して{combo}（×{x}）': 'Consomme {status} → {combo} (×{x})',
  '付け直し {n}回': 'Reforgé ×{n}',
  '売却 {price}G': 'Revente : {price}G',
  アーティファクト: 'Artefact',
  防御: 'Défense',
  攻撃力: 'Attaque',
  '強化込み {n}': 'Avec améliorations {n}',
  付与: 'Applique',
  '濡れ・油・凍結をまとめて': "Mouillé, Huile et Gelé d'un coup",
  '{s}秒': '{s} s',
  '{status}を付ける → {element}の攻撃で{combo}（×{x}）':
    'Applique {status} → {combo} avec les attaques {element} (×{x})',
  '{status}を付ける': 'Applique {status}',
  '{status}の敵に当てると{combo}（×{x}）': 'Cible avec altération {status} → {combo} (×{x})',
  ロックする: 'Verrouiller',

  // src/ui/itemList.ts
  攻撃: 'Attaque',
  倉庫は空です: 'La Réserve est vide',
  '★全部': '★Tout',
  '★{rarity}': '★{rarity}',

  // src/ui/kit/chrome.ts
  '出撃 {n}回': 'Expéditions : {n}',
  拠点: 'Base',

  // src/ui/pools.ts
  // src/ui/shareCard.ts
  '{loop}周目に到達': 'Tour {loop} atteint',
  '最大ダメージ {damage}': 'Dégâts max {damage}',

  // src/ui/tutorial.ts
  '光っているところをタップ（{n}/{total}）': "Touche l'endroit lumineux ({n}/{total})",
  'タップで次へ（{n}/{total}）': 'Touche pour continuer ({n}/{total})',
  'スキップ ›': 'Passer ›',
  // src/scenes/BaseScene.ts (guides for the storage / smith / upgrade tabs)
  '使わない装備は「まとめて売る」や\n「一括売却」で、ゴールドにできるよ':
    "Transforme l'équipement inutile en or avec « Vente au choix » ou « Vente groupée ».",
  '装備をタップすると、能力と\n「売る」などのボタンが出るよ。\n押してみよう':
    'Touche un objet pour voir ses stats et des boutons comme « Vendre ». Essaie !',
  '「{upgrade}」を強化してみよう！\n強化は、ずっと残るよ。\n押してみてね':
    "Essaie d'améliorer « {upgrade} » !\nLes améliorations sont permanentes. Touche le bouton !",
  '拾った装備は「倉庫」に入るよ。\n使わない装備は、売ってゴールドにできる。\n「倉庫」を押してね':
    "L'équipement ramassé va dans la « Réserve ». Tu peux vendre celui que tu n'utilises pas contre de l'or. Touche « Réserve » !",
  'ゴールドが貯まったね！\n「強化」で、勇者をずっと強くできるよ。\n「強化」を押してね':
    "Tu as de l'or !\nAvec « Améliorer », ton héros devient plus fort pour de bon. Touche « Améliorer » !",
  'この装備をタップして、選んでみよう': 'Touche cet objet pour le sélectionner.',
  レア順: 'Rareté',
  装備ごと: 'Par objet',
  黄金ゴブリン: 'Gobelin doré',
  売れません: 'Invendable',
  'アーティファクトは売れません（1種類につき1つ）':
    'Impossible de vendre un artefact (un seul de chaque)',
  '0から遊ぶ（今のセーブは残る）': 'Jouer depuis zéro (ta sauvegarde reste)',
  元のセーブに戻る: 'Revenir à ta sauvegarde',
  '0からやり直す': 'Zéro à nouveau',
  '0のセーブを消して、最初から始めます。元のセーブはそのままです。':
    'Supprime la sauvegarde à zéro et recommence. Ta vraie sauvegarde reste intacte.',
  やり直す: 'Recommencer',
  '攻撃力 +{v}%': 'Attaque +{v}%',
  '防御値 +{v}%': 'Défense +{v}%',
  上乗せ: 'Bonus',
  // Trial 「役」 (debug only)
  '撃破！': 'Vaincu !',
  '覚醒 最大': 'Éveil MAX',
  '覚醒 0/1': 'Éveil 0/1',
  これ以上は覚醒できません: "Impossible d'éveiller davantage",
  同じ装備がありません: 'Aucun exemplaire identique',
  覚醒: 'Éveil',
  '同じ{item}（{rarity}）を{n}つ使います。\n覚醒 +{from} → +{to}（強さ ×{x}）\n使った装備はなくなります':
    'Utilise {n} {item} ({rarity}) identiques.\nÉveil +{from} → +{to} (puissance ×{x})\nL’équipement utilisé disparaît',
  覚醒する: 'Éveiller',
  '覚醒 +{n}': 'Éveil +{n}',
  まとめて覚醒: 'Tout éveiller',
  覚醒できる装備がありません: 'Aucun équipement à éveiller',
  '今の盤面の装備{g}つを、倉庫の同じ装備{n}つで覚醒させます。\n使った装備はなくなります':
    "Éveiller {g} équipements de ce plateau avec {n} exemplaires de l'entrepôt.\nL'équipement utilisé disparaît",
  '{g}つの装備が覚醒': '{g} équipements éveillés',
  '+{n}（強さ ×{x}）': '+{n} (puissance ×{x})',
  '覚醒 +{n}（強さ ×{x}）': 'Éveil +{n} (puissance ×{x})',
  覚醒した装備は合成に使えません: 'Un équipement éveillé ne peut pas servir à la fusion',
  覚醒した装備を売る: 'Vendre un équipement éveillé',
  セットを選ぶ: 'Choisir le set',
  ガード: 'Garde',
  '落ちてくる武器を5つまで選ぶ。空きは×になって落ちてくる':
    "Choisissez jusqu'à 5 armes qui tomberont. Les places vides tombent en pièces ×",
  '{n} / {max}': '{n} / {max}',
  '出せる必殺技: {list}': 'Techniques spéciales : {list}',
  このセットで出せる必殺技はない: "Ce set n'a aucune technique spéciale",
  'この順番で3回なぞると、3回目が必殺技になる':
    'Tracez dans cet ordre trois fois : la troisième devient une technique spéciale',
  セット: 'Set',
  '同じ武器をなぞって、指を離すと発火': 'Tracez la même arme et relâchez pour déclencher',
  '敵 {n}体目': 'Ennemi {n}',
  '盾 {n}': 'Bouclier {n}',
  なぞった順: 'Tracées',
  'れんさ ×{n}': 'Chaîne ×{n}',
  '体験おわり！': 'Démo terminée !',
  '借りた伝説の装備は、お返ししたよ\n（体験なので戦利品はなし）':
    "L'équipement légendaire prêté a été rendu.\n(C'était une démo : pas de butin.)",
  自分で出撃: 'À toi !',
  'これが、いちばん強い姿の力！\n最大{step}個なぞって、{damage}ダメージ！':
    "Voilà la puissance de ta forme la plus forte !\nJusqu'à {step} pièces tracées et {damage} dégâts !",
  'ここからは自分の装備で冒険しよう。\n装備とスキルを集めて、いつかこの姿に！\n「自分で出撃」を押してね':
    "Maintenant, pars à l'aventure avec ton propre équipement. Collectionne équipement et compétences, et un jour tu seras aussi fort ! Touche « À toi ! »",
  '最初の出撃は、伝説の装備を借りた体験だよ。\nスキルも強化もぜんぶそろった、\nいちばん強い姿で戦ってみよう！':
    'Ta première expédition est une démo avec un équipement légendaire prêté.\nCombats sous ta forme la plus forte, avec toutes les compétences et améliorations !',
  '残り時間。0になるか、HPがなくなると終わり': "Temps restant. C'est fini à 0 ou sans HP",
  '再開する（HP全回復・+{sec}秒）': 'Ressusciter (HP max, +{sec} s)',
  '▶ 広告を見て再開（HP全回復・+{sec}秒）': '▶ Pub : ressusciter (HP max, +{sec} s)',
  '復活！': 'Ressuscité !',
  あきらめる: 'Abandonner',
  '1回のランで1回だけ再開できます': 'Tu peux ressusciter une fois par expédition',
  '敵を倒した余りのダメージは、×{x} になって後ろへ抜ける':
    'Les dégâts en trop après avoir battu un ennemi passent aux suivants avec ×{x}',
  前の2体に同じダメージ: 'Les 2 ennemis de devant subissent les mêmes dégâts',
  '後ろの1体にも{pct}%のダメージ': "L'ennemi de derrière subit aussi {pct}% des dégâts",
  '群れの全員に{pct}%ずつのダメージ': 'Chaque ennemi du groupe subit {pct}% des dégâts',
  'この駒は2個分に数え、倍率は1つ先から始まる':
    'Cette pièce compte pour 2 et son multiplicateur commence un cran plus loin',
  '{n}個以上の発火は ×{long}、それより短いと ×{short}':
    'Déclencher {n} pièces ou plus : ×{long} ; moins : ×{short}',
  'なぞったあと、敵と時間が{s}秒止まる':
    "Après l'avoir tracée, les ennemis et le temps s'arrêtent {s} s",
  'ななめにつないだ駒は ×{x}': 'Pièces reliées en diagonale : ×{x}',
  '与えたダメージの{pct}%だけHPを回復': 'Récupère des HP égaux à {pct}% des dégâts infligés',
  'ボスへのダメージ ×{x}': 'Dégâts aux boss ×{x}',
  '受けたダメージをためて、発火すると前の敵へ返す':
    "Accumule les dégâts subis et les renvoie à l'ennemi de devant au déclenchement",
  'セットにあると、勝手に発火するたびにダメージ +{pct}%（最大 +{max}%）':
    'Dans ton set : dégâts +{pct}% à chaque déclenchement automatique (max +{max}%)',
  '発火から{s}秒、盾が攻撃を受けても減らない':
    'Pendant {s} s après le déclenchement, le bouclier ne baisse pas sous les attaques',
  '最大なぞり {step}個・最大ダメージ {damage}': 'Tracé max {step} · Dégâts max {damage}',
  '・同じ装備・同じレアリティを3つ集めると、鍛冶屋の「合成」（倉庫の詳細カードからも）で1つ上のレアリティを狙えます。成功率はコモン→レア80%（20G）、レア→エピック50%（100G）、エピック→レジェンド25%（500G）。失敗すると、材料と同じレアリティのランダムな装備が1つ手に入ります。矢印の向きは新しく決まります。':
    "• Réunis 3 exemplaires du même objet de même rareté et utilise « Fusionner » à la Forge (ou depuis la fiche d'un objet dans la Réserve) pour viser la rareté supérieure. Taux de réussite : Commun→Rare 80% (20G), Rare→Épique 50% (100G), Épique→Légendaire 25% (500G). En cas d'échec, tu obtiens 1 objet aléatoire de même rareté. Le sens des flèches est tiré à nouveau.",
  最大なぞり: 'Tracé max',
  '装備中・ロック中・アーティファクトは売りません':
    'Jamais vendus : objets équipés ou verrouillés, et Artefacts',
  'ここは倉庫。セットに入れていない\n装備と消耗品が入っているよ':
    "Voici ta Réserve. L'équipement qui n'est pas dans ton set et les consommables sont rangés ici.",
  '矢印の数は変わらず、方向だけが変わります':
    'Le nombre de flèches ne change pas, seul leur sens change',
  'ゴールドが貯まったね！\n「鍛冶屋」で、装備の矢印の向きを\n変えられるよ。「鍛冶屋」を押してね':
    "Tu as de l'or !\nÀ la « Forge », tu peux changer le sens des flèches d'un objet. Touche « Forge » !",
  '鍛冶屋では、装備の矢印の向きを変えたり、\n同じ装備を3つ集めて「合成」して\n上のレアリティを狙えるよ':
    "À la Forge, tu peux changer le sens des flèches d'un objet, ou « Fusionner » 3 exemplaires du même objet pour viser une rareté supérieure.",
  '「再抽選」は、矢印の向きがランダムに。\n「指定」は、好きな向きを選べるよ':
    '« Relancer » tourne les flèches dans des sens au hasard.\nAvec « Au choix », tu choisis toi-même les sens.',
  '使える数: {n}つ（装備中・ロック中は除く）':
    'Utilisables : ×{n} (hors objets équipés ou verrouillés)',
  '失敗すると{rarity}のランダムな装備が1つ（矢印の向きは新しく）':
    "En cas d'échec : 1 objet {rarity} aléatoire (nouveau sens des flèches)",
  '強化とスキルは使わず、勇者は最初の強さ。なぞり方の腕が勝負です。':
    'Ni améliorations ni compétences : le héros a sa force de départ. Tout se joue sur ta façon de tracer.',
  '拾った装備は、拠点の「セット」に\n入れると盤面に落ちてくるよ':
    "Mets l'équipement trouvé dans le « Set » à la Base et il tombera sur le plateau.",
  '装備を拾ったら、拠点の「セット」に\n入れると盤面に落ちてくるよ':
    "Quand tu trouves de l'équipement, mets-le dans le « Set » à la Base et il tombera sur le plateau.",
  'アーティファクト（能力 ×{x}・矢印の数は固定）': 'Artefact (stats ×{x}, nombre de flèches fixe)',
  '矢印: {dirs}': 'Flèches : {dirs}',
  '最大なぞり {step}個': 'Tracé max {step}',
  'レアリティは{rarity}まで': 'Rareté max. : {rarity}',
  'セットは{n}種類まで': 'Set : {n} types au maximum',
  '強化・スキル・レリックは使わない（勇者は最初の強さ）':
    'Sans améliorations, compétences ni reliques (héros à sa force de départ)',
  '・戦闘では、セットに入れた武器が盤面に落ちてきます。同じ武器を指でなぞってつなぎ、離すと発火します。となり同士なら、ななめにもつながります。':
    '• En combat, les armes de ton set tombent sur le plateau. Trace les armes identiques avec le doigt pour les relier, puis relâche pour les déclencher. Les pièces voisines se relient aussi en diagonale.',
  '・敵はこちらを待たずに、自分の間合いで攻撃してきます。発火の演出の間だけ、敵も残り時間も止まります。':
    "• Les ennemis ne t'attendent pas : ils attaquent à leur propre rythme. Les ennemis et le temps restant ne s'arrêtent que pendant l'animation d'un déclenchement.",
  '・発火した駒は消えて、上から新しい駒が落ちてきます。落ちた先で同じ武器が4つ以上かたまると、勝手に発火します。':
    "• Les pièces déclenchées disparaissent et de nouvelles tombent d'en haut. Si 4 armes identiques ou plus se retrouvent groupées après la chute, elles se déclenchent toutes seules.",
  '・セットは5枠。同じ種類は1つだけ入れられます。空いた枠は×の駒になって落ちてきます（となりで発火すると消えます）。':
    '• Le set a 5 places. Une seule arme de chaque type. Les places vides tombent en pièces × (elles disparaissent quand une pièce voisine se déclenche).',
  '・駒1つのダメージは、その武器の攻撃力（レアリティ・覚醒・上乗せ込み）。なぞった順に1つごとに×1.2ずつ強くなるので、長くつなぐほど大きくなります。':
    "• Les dégâts d'une pièce sont l'Attaque de son arme (rareté, éveil et bonus compris). Dans l'ordre du tracé, chaque pièce est ×1.2 plus forte : plus la chaîne est longue, plus ça frappe fort.",
  '・発火した駒の矢印の先にある駒は強化されます（属性の武器は追加ダメージ、物理と打撃は威力、防具は盾）。強化された駒をなぞると、そのぶん上乗せされます。':
    '• Une pièce déclenchée renforce les pièces visées par ses flèches (armes élémentaires : dégâts bonus ; Physique et Contondant : puissance ; armures : bouclier). Trace une pièce renforcée pour profiter de ce bonus.',
  '・防具をなぞると盾になり、敵の攻撃を先に受け止めます。盾は最大HPの半分までためられます。':
    "• Tracer des armures donne du bouclier, qui encaisse d'abord les attaques ennemies. Tu peux accumuler du bouclier jusqu'à la moitié de tes HP max.",
  '・状態異常は1回の発火で1回。敵に残った状態に合う属性で発火するとコンボ（感電・爆発・粉砕・浄化・封印）になり、大きなダメージが出ます。':
    "• Un état s'applique une fois par déclenchement. Déclenche avec l'élément qui correspond à l'état resté sur l'ennemi pour faire un combo (Électrochoc, Explosion, Fracas, Purification, Scellé) et de gros dégâts.",
  '・群れを1回の発火でまとめて倒すと残り時間が+1.5秒、ボスを倒すと+8秒のびます。余ったダメージは、同じ群れの後ろの敵へ抜けます。':
    '• Bats tout un groupe en un seul déclenchement pour gagner +1.5 s de temps ; bats un boss pour +8 s. Les dégâts en trop passent aux ennemis suivants du même groupe.',
  '必殺技・レリック・スキル': 'Techniques spéciales, reliques et compétences',
  '・決まった武器を、決まった順番で3回なぞると、3回目が必殺技（ダメージ×2.5）になります。出せる必殺技は「セット」の画面と図鑑で確かめられます。':
    "• Trace certaines armes dans un certain ordre trois fois : la troisième devient une technique spéciale (dégâts ×2.5). Tu peux voir tes techniques spéciales sur l'écran « Set » et dans le Codex.",
  '・ボスを倒すたびに、レリックを3つから1つ選べます。レリックは「こうなぞると効く」という条件つきで、その出撃の間だけ続きます。':
    '• À chaque boss battu, tu choisis 1 relique parmi 3. Une relique a une condition (« ça marche si tu traces comme ça ») et ne dure que pendant cette expédition.',
  '・ボスを倒すたびにスキルポイントが1つ手に入ります。地域選択の「スキル」で、中心から外へ広がる網の節を覚えられます。つながった節だけ覚えられ、振り直しは無料です。':
    "• Chaque boss battu donne 1 point de compétence. Dans « Compétences », sur l'écran des régions, tu apprends les nœuds d'une toile qui s'étend du centre vers l'extérieur. Seuls les nœuds reliés peuvent être appris, et réinitialiser est gratuit.",
  '・広告を見ると、ご褒美がもらえます：結果画面で「戦利品を2倍にする」（1日3回、同じ数だけ抽選し直してもう1セット）、鍛冶屋で「無料で再抽選」（1日3回）。':
    "• Regarde une pub pour gagner une récompense : « Doubler le butin » sur l'écran des résultats (3 fois par jour ; le même nombre d'objets est tiré une seconde fois) et « Relance gratuite » à la Forge (3 fois par jour).",
  '・鍛冶屋では矢印の向きを付け直せます（数は変わりません）。レアリティが高いほど料金も上がります。':
    "• À la Forge, tu peux changer le sens des flèches (leur nombre ne change pas). Plus la rareté est élevée, plus c'est cher.",
  '戦闘で落ちてくる武器は「セット」で選ぶよ。\n拾った装備もここで入れられる。\n「セット」を押してね':
    "Les armes qui tombent en combat se choisissent dans « Set ». L'équipement ramassé y va aussi. Touche « Set » !",
  'セットは、制限に合う装備から自動で組まれます':
    "Le set est composé automatiquement avec l'équipement autorisé",
  '3回目のなぞりがダメージ×2.5': 'Le troisième tracé : dégâts ×2.5',
  'スキルポイント +{n}': 'Points de compétence +{n}',
  '同じ武器を指でなぞって、離すと発火！\nとなり同士なら、ななめにもつながるよ。\n長くつなぐほど強い':
    "Trace les armes identiques et relâche pour les déclencher ! Les voisines se relient aussi en diagonale. Plus c'est long, plus c'est fort",
  '敵はこちらを待たずに攻撃してくる。\n盾の武器をなぞると、盾で受けられるよ':
    "Les ennemis attaquent sans t'attendre.\nTrace les armes de bouclier pour encaisser",
  '残り時間。0になるか、HPがなくなると終わり。\n拾った装備は持ち帰れるよ':
    "Temps restant. C'est fini à 0 ou sans HP.\nTu gardes l'équipement ramassé",
  '消耗品 {n} / {max}': 'Consommables {n} / {max}',
  'ここで「セット」を選ぶよ。\n選んだ武器が、戦闘で上から落ちてくる。\n空いた枠は×になるから、5つ選ぼう':
    "Ici, tu choisis ton « Set ».\nLes armes choisies tombent d'en haut en combat.\nLes places vides deviennent des × : choisis-en 5",
  '攻撃力 {atk}（{element}）': 'Attaque {atk} ({element})',
  'なぞると盾 +{n}': 'Tracé : bouclier +{n}',
  矢印: 'Flèches',
  なぞり: 'Tracé',
  'つなげるほど1つごとに ×{x}': 'Par pièce reliée : ×{x}',
  '{s}秒間、与えたダメージの{pct}%を毎秒':
    'Pendant {s} s, {pct}% des dégâts infligés chaque seconde',
  盾: 'Bouclier',
  なぞった数だけ加算: 'Ajouté par pièce tracée',
  '発火すると、矢印の先の駒を強化する':
    'En se déclenchant, renforce les pièces visées par les flèches',
  撤退: 'Retraite',
  決定: 'OK',
  '動かして見わたす。タップで中身を見る': 'Glisse pour explorer. Touche un nœud pour le lire',
  覚えている: 'Apprise',
  つながっていない: 'Non relié',
  スキル: 'Compétences',
  'スキルポイント {n}': 'Points de compétence {n}',
  '覚える（{n}ポイント）': 'Apprendre ({n} pt)',
  'ボスを倒すたびに1ポイント。次の出撃から効く':
    '1 point par boss vaincu. Effectif dès la prochaine sortie',
  振り直す: 'Réinitialiser',
  'あと{n}体': '+{n} autres',
  '効かない！': 'Sans effet !',
  なぞりの最後の駒が2回発火する: 'La dernière pièce du tracé se déclenche deux fois',
  '{n}つ以上なぞるとダメージ ×{v}': 'Tracé de {n}+ pièces : dégâts ×{v}',
  '斜めにつないだ駒のダメージ ×{v}': 'Pièces reliées en diagonale : dégâts ×{v}',
  '勝手に発火するたびに盾 +{v}': 'À chaque déclenchement automatique : bouclier +{v}',
  '{n}つ以上なぞると、与えたダメージの{v}%を回復':
    'Tracé de {n}+ pièces : soigne {v}% des dégâts infligés',
  レリックを選ぶ: 'Choisir une relique',
  レリック: 'Reliques',
  見送る: 'Passer',
};
