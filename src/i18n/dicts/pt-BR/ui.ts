// Brazilian Portuguese: screens and messages. Key: Japanese source string → value: translation
// (keep {placeholders} and the meaning of any '|context' key)
import type { Dict } from '../types';

export const UI: Dict = {
  // src/core/challenge.ts
  アーティファクトは使えない: 'Sem Artefatos',
  '攻撃装備は {elements} だけ': 'Equipamento de ataque: só {elements}',
  '・|sep': ', ',
  防具は使えない: 'Sem armadura',
  'アーティファクト（{item}）は使えない': 'Artefato proibido ({item})',
  '{rarity}より上の装備（{item}）がある': 'Equipamento acima de {rarity} ({item})',
  '使えない属性の装備（{item}）がある': 'Equipamento de elemento proibido ({item})',
  '使えない種類の装備（{item}）がある': 'Equipamento de tipo proibido ({item})',
  // src/core/cosmetics.ts
  蒼のマント: 'Capa Azul',
  白銀の鎧: 'Armadura Prateada',
  黄金の鎧: 'Armadura Dourada',
  ちびドラゴン: 'Dragãozinho',
  銅のメダル: 'Medalha de Bronze',
  銀の王冠: 'Coroa de Prata',
  金の王冠: 'Coroa de Ouro',
  若葉の印: 'Marca de Folha',
  コウモリの翼: 'Asas de Morcego',
  騎士の旗: 'Estandarte do Cavaleiro',
  炎の羽飾り: 'Penacho de Chamas',
  氷の結晶: 'Cristal de Gelo',
  魔王の翼: 'Asas do Rei Demônio',
  星の輪: 'Auréola Estelar',

  // src/core/cosmeticRewards.ts
  '{region}で★{stars}（{loop}周目のボスを倒す）':
    '★{stars} em {region} (derrote o Chefe da Volta {loop})',
  'エンドレスで{n}周目に着く': 'Chegue à volta {n} no modo Infinito',

  // src/core/diagnose.ts

  // src/core/economy.ts
  見つかりません: 'Não encontrado',
  消耗品は合成できません: 'Consumíveis não podem ser fundidos',
  これ以上のレアリティはありません: 'Já está na raridade máxima',
  '装備中は合成に使えません（外してから）':
    'Itens equipados não podem ser fundidos (remova primeiro)',
  ロック中は合成に使えません: 'Itens travados não podem ser fundidos',
  '同じ装備があと{n}つ必要': 'Precisa de mais {n} do mesmo item',
  '{cost}G 必要': 'Precisa de {cost}G',

  // src/core/presets.ts

  // src/core/ranking.ts
  '挑戦 第{n}回': 'Desafio #{n}',
  'エンドレス {month}': 'Infinito ({month})',
  '上位1%': 'Top 1%',
  '上位10%': 'Top 10%',
  '上位50%': 'Top 50%',
  参加: 'Participação',
  '{season} {title}': '{season}: {title}',

  // src/core/shareText.ts
  '挑戦「{name}」でスコア {score}！': 'Fiz {score} pontos no Desafio "{name}"!',
  'エンドレスで{loop}周目に到達！': 'Cheguei à Volta {loop} no Infinito!',
  '{region}で{loop}周目に到達！': '{region}: cheguei à Volta {loop}!',
  // src/platform/monetization.ts
  '広告（テスト表示）': 'Anúncio (teste)',
  本番ではここに動画広告が流れます: 'No jogo final, um anúncio em vídeo passa aqui',

  // src/scenes/BaseScene.ts
  基本: 'Básico',
  ダメージの決まり方: 'Como o Dano Funciona',
  必殺技: 'Golpes Especiais',
  地域と敵: 'Regiões e Inimigos',
  '・草原 → 洞窟 → 城壁の順に敵が一気に強くなり、そのぶんレアな装備が出やすくなります。3周目のボスを倒すと次の地域が開きます。':
    '• Os inimigos ficam bem mais fortes de Pradaria → Caverna → Muralhas, mas itens mais raros também caem com mais frequência. Derrote o chefe da volta 3 para desbloquear a próxima região.',
  '・群れとボスは出撃ごとに変わります。精鋭（硬い・速い・金ぴか）が混ざることも。金ぴかは必ずレア以上を2個落とします。':
    '• Os grupos e os chefes mudam a cada expedição. Às vezes aparecem inimigos de elite (Resistente, Veloz, Dourado). Os Dourados sempre deixam cair 2 itens Raros ou melhores.',
  '・アーティファクトはごくまれに出る特別な装備です。':
    '• Artefatos são itens especiais que caem muito raramente.',
  ご褒美とプレミアム: 'Recompensas e Premium',
  '・プレミアム（{price}、買い切り）なら、広告を見なくても同じご褒美を受け取れます。設定から買えます。':
    '• Com o Premium ({price}, compra única), você recebe as mesmas recompensas sem ver anúncios. Compre em "Ajustes".',
  '倉庫・鍛冶屋・合成': 'Armazém, Ferreiro e Fusão',
  '・消耗品枠は、入れた消耗品を覚えています。ランで使い切ったら、倉庫に同じものがあれば自動で入れ直します（ないときは枠にうすく「自動」と出て、手に入ったら入ります）。手で外すと覚えるのをやめます。':
    '• Os espaços de consumíveis lembram o que você colocou neles. Quando um item acaba numa expedição, o mesmo item é reposto do Armazém automaticamente (se não houver, o espaço mostra um "Auto" clarinho e é preenchido quando você conseguir um). Remova manualmente para parar.',
  '・倉庫の「自動売却」で、ラン後に戦利品から決まったレアリティ以下を自動で売れます。':
    '• Com a "Autovenda" do Armazém, o espólio da raridade escolhida ou inferior é vendido automaticamente após cada expedição.',
  '・倉庫があふれると出撃できません。「一括売却」「まとめて売る」で整理しましょう。大事な装備は詳細カードでロックすると売れなくなります。':
    '• Com o Armazém lotado, você não pode partir. Libere espaço com "Venda em Lote" ou "Vender Vários". Trave os itens importantes no cartão de detalhes para que não sejam vendidos.',
  設定: 'Ajustes',
  ヘルプ: 'Ajuda',
  ランキング: 'Ranking',
  挑戦: 'Desafio',
  倉庫: 'Armazém',
  鍛冶屋: 'Ferreiro',
  図鑑: 'Compêndio',
  出撃: 'Partir!',
  '倉庫があふれています。売却するまで出撃できません':
    'O Armazém está lotado. Venda alguns itens para poder partir.',
  冒険の記録: 'Diário de Aventura',
  '出撃|stat': 'Expedições',
  '{n}回': '{n}',
  最大ダメージ: 'Dano Máx.',
  開放した地域: 'Regiões Desbloqueadas',
  '{region} {n}周': '{region} (volta {n})',
  '最高到達: {list}': 'Recorde: {list}',
  '　|sep': '  ·  ',
  まだありません: 'Nada ainda',
  ロック中: 'Travado',
  '売る {price}G': 'Vender {price}G',
  売る: 'Vender',
  アーティファクトを売る: 'Vender Artefato',
  '{item}を{price}Gで売ります': 'Vender {item} por {price}G?',
  ロック中の装備は売れません: 'Itens travados não podem ser vendidos',
  '売るものをタップで選ぶ（もう一度で外す・長押しで詳細）':
    'Toque nos itens para escolher (toque de novo para desmarcar, segure para ver detalhes)',
  '自動売却：オフ': 'Autovenda: Desligada',
  '自動売却：{rarity}': 'Autovenda: {rarity}',
  '自動売却：{rarity}以下': 'Autovenda: {rarity} ou inferior',
  '{n}個を売ります（+{gold}G）': 'Itens a vender: {n} (+{gold}G)',
  '{n}個を売る +{gold}G': 'Vender ×{n} +{gold}G',
  選んで売る: 'Escolher Itens',
  やめる: 'Cancelar',
  まとめて売る: 'Vender Vários',
  '{rarity}  {n}個 +{gold}G': '{rarity}  ×{n} +{gold}G',
  '{rarity}以下  {n}個 +{gold}G': '{rarity} ou inferior  ×{n} +{gold}G',
  '{rarity}を一括売却': 'Venda em Lote: {rarity}',
  '{rarity}以下を一括売却': 'Venda em Lote: {rarity} ou inferior',
  '消耗品  {n}個 +{gold}G': 'Consumíveis  ×{n} +{gold}G',
  消耗品を一括売却: 'Venda em Lote: Consumíveis',
  '✦付きは残す：オン': 'Guardar itens ✦: Sim',
  '✦付きは残す：オフ': 'Guardar itens ✦: Não',
  一括売却: 'Venda em Lote',
  向きの付け直し: 'Reforjar',
  合成: 'Fundir',
  この装備は向きを付け直せません: 'Este item não pode ser reforjado',
  装備中: 'Equipado',
  付け直す装備を選んでください: 'Escolha um item para reforjar',
  '付け直し {n}回（毎回 料金×1.5）': 'Reforjado ×{n} (custo ×1.5 a cada vez)',
  '再抽選 {gold}G': 'Sortear {gold}G',
  ゴールドが足りません: 'Ouro insuficiente',
  '無料で再抽選（今日あと{n}回）': 'Sorteio Grátis (mais {n} hoje)',
  '▶ 広告を見て無料で再抽選（今日あと{n}回）': '▶ Ver Anúncio: Sorteio Grátis (mais {n} hoje)',
  '指定: {n}方向を選ぶ': 'Escolher direções ({n})',
  '指定 {gold}G': 'Escolher {gold}G',
  '方向を{n}つ選んでください': 'Escolha as direções das saídas ({n})',
  強化: 'Melhorar',
  '最大HP {hp}': 'HP Máximo {hp}',
  '攻撃倍率 ×{mult}': 'Multiplicador de Ataque ×{mult}',
  '出撃 {sec}秒（延長込みの上限 {max}秒）': 'Tempo de Expedição {sec}s (máx. {max}s com extensões)',
  '出撃 {sec}秒': 'Tempo de Expedição {sec}s',
  '{n}枠': 'Espaços: {n}',
  '{n}個': 'Capacidade: {n}',
  最大: 'MÁX',
  切替: 'Alternar',
  音量: 'Volume',
  ゲームスピード: 'Velocidade do Jogo',
  '検証用。×2 なら30秒のランが15秒で終わります':
    'Para testes. Em ×2, uma expedição de 30 segundos termina em 15.',
  'プレミアム（購入済み）': 'Premium (Comprado)',
  'プレミアム {price}': 'Premium {price}',
  広告なしでご褒美を受け取れます: 'Receba recompensas sem anúncios',
  'プレミアムになりました！': 'Agora você é Premium!',
  購入を復元: 'Restaurar Compras',
  購入を復元しました: 'Compras restauradas',
  復元できる購入はありません: 'Nenhuma compra para restaurar',
  '遊び方・強くなるコツ': 'Como Jogar e Dicas',
  案内をもう一度: 'Rever Tutorial',
  '各画面で、案内がもう一度出ます': 'O tutorial de cada tela vai aparecer de novo',
  振動: 'Vibração',
  '画面揺れ・光': 'Tremor e Flash da Tela',
  消耗品ボタンの位置: 'Lado dos botões de itens',
  デバッグ機能: 'Modo de depuração',
  着せ替えの見た目をすべて試せます: 'Você pode provar todos os visuais no Guarda-roupa',
  言語: 'Idioma',
  '{auto}（{lang}）': '{auto} ({lang})',
  自動: 'Automático',
  端末の言語: 'idioma do aparelho',
  'オフ（売らない）': 'Desligada (não vende)',
  コモンを売る: 'Vender Comum',
  レア以下を売る: 'Vender Raro ou inferior',
  エピック以下を売る: 'Vender Épico ou inferior',
  自動売却: 'Autovenda',
  'ラン後に戦利品から売ります。消耗品・アーティファクトは売りません':
    'Vende do seu espólio após cada expedição. Consumíveis e Artefatos nunca são vendidos.',
  'ようこそ！\n落ちてくる武器をなぞって、敵と戦うゲームだよ。\nまずは「出撃」を押してみよう！':
    'Boas-vindas!\nTrace as armas que caem para enfrentar os inimigos. Para começar, toque em "Partir!"',
  '合成 {gold}G': 'Fundir {gold}G',
  '合成 {have}/3': 'Fundir {have}/3',
  '{item}（{rarity}）を3つ使って、{target}の{to}を狙います（{gold}G）。\n成功率は{rate}%。失敗すると{rarity}のランダムな装備が1つ手に入ります':
    'Use 3 × {item} ({rarity}) para tentar subir para {target} ({to}) por {gold}G.\nChance de sucesso: {rate}%. Se falhar, você ganha 1 item {rarity} aleatório.',
  '{item}（{rarity}）を3つ使って、{to}を狙います（{gold}G）。\n成功率は{rate}%。失敗すると{rarity}のランダムな装備が1つ手に入ります':
    'Use 3 × {item} ({rarity}) para tentar subir para {to} por {gold}G.\nChance de sucesso: {rate}%. Se falhar, você ganha 1 item {rarity} aleatório.',
  合成する: 'Fundir',
  ロック: 'Travado',
  '{n}つ': '×{n}',
  合成する装備を選んでください: 'Escolha um item para fundir',
  '同じ装備・同じレアリティを3つで、1つ上のレアリティに':
    '3 do mesmo item e raridade → a próxima raridade',
  '「○つ」の印は、3つ以上揃っている装備です':
    'A marca "×○" indica que você tem 3 ou mais desse item',
  '{rarity} ×3 → {target}の{to} ×1': '{rarity} ×3 → {target} ({to}) ×1',
  '{rarity} ×3 → {to} ×1': '{rarity} ×3 → {to} ×1',
  '成功率 {rate}%': 'Chance de sucesso: {rate}%',
  '合成する {gold}G': 'Fundir {gold}G',
  合成できません: 'Indisponível',
  '合成中…': 'Fundindo…',
  タップで閉じる: 'Toque para fechar',
  '合成成功！': 'Sucesso!',
  '失敗…': 'Falhou…',
  実績: 'Conquistas',
  '2週替わりの挑戦': 'Desafio Quinzenal',
  'エンドレス（月ごと）': 'Infinito (Mensal)',
  挑戦はまだ始まっていません: 'O Desafio ainda não começou',
  '（初めて記録を送るときに決まります）': '(definido quando você enviar sua primeira pontuação)',
  'あなたの名前: {name}': 'Seu nome: {name}',
  変える: 'Mudar',
  つながりませんでした: 'Não foi possível conectar',
  'シーズンの終わりに: 上位1% {top1}G＋称号 / 上位10% {top10}G＋称号 / 上位50% {top50}G＋称号 / 参加 {joined}G':
    'No fim da temporada: Top 1% {top1}G + título / Top 10% {top10}G + título / Top 50% {top50}G + título / Participação {joined}G',
  'ランキングは、サーバーの準備ができたら開きます':
    'O ranking abre quando o servidor estiver pronto',
  '挑戦が始まったら、ここに順位が出ます': 'As posições aparecem aqui quando o Desafio começar',
  '読み込み中…': 'Carregando…',
  'あなた: {rank}位 / {total}人（上位{pct}%）': 'Você: #{rank} de {total} (top {pct}%)',
  'まだ記録がありません（参加 {total}人）': 'Ainda sem pontuação (jogadores: {total})',
  '{loop}周・{damage}': 'Volta {loop} · {damage}',
  まだ誰も記録していません: 'Ninguém pontuou ainda',
  '{season}: {rank}位 / {total}人（{band}）  +{gold}G':
    '{season}: #{rank} de {total} ({band})  +{gold}G',
  '新しい装飾品: {list}': 'Novos cosméticos: {list}',
  ランキングの報酬: 'Recompensas do Ranking',
  受け取る: 'Receber',
  戻る: 'Voltar',
  冒険者: 'Aventureiro',
  いつもの色: 'Padrão',
  ペット: 'Mascote',
  なし: 'Nenhum',
  使用中: 'Em Uso',
  '{band}でもらえる': 'Prêmio: {band}',
  着せ替え: 'Guarda-roupa',
  '冒険や挑戦でもらえる、見た目だけの装飾品':
    'Visuais ganhos em aventuras e Desafios. Só mudam a aparência.',
  勇者: 'Herói',
  頭: 'Cabeça',
  背中: 'Costas',
  名前の飾り: 'Enfeite do Nome',
  '舞台: {region}': 'Região: {region}',
  '・{rule}': '• {rule}',
  'リリースから2週間後に開放！': 'Abre 2 semanas após o lançamento!',
  '開放まで あと{n}日': 'Abre em {n}d',
  '2週間ごとに、地域と制限が入れ替わります。': 'A cada 2 semanas, a região e as regras mudam.',
  '全員が同じ敵の並びに、自分の装備で挑み、合計ダメージを競います。':
    'Todos enfrentam os mesmos inimigos com o próprio equipamento e competem pelo dano total.',
  '装備とゴールドは出ません。': 'Não cai equipamento nem ouro.',
  '残り {days}日{hours}時間': 'Termina em {days}d {hours}h',
  '自己ベスト {score}': 'Recorde: {score}',
  まだ挑戦していません: 'Ainda não tentou',
  挑戦する: 'Desafiar!',
  '達成 {done} / {total}': 'Concluídas {done} / {total}',
  達成: 'Feito',
  '見つけた必殺技 {found} / {total}': 'Golpes Especiais descobertos {found} / {total}',
  '発動：{hint}': 'Ordem: {hint}',
  '？？？': '???',
  'ヒント：{teaser}': 'Dica: {teaser}',
  'プレミアム：広告なしでご褒美を受け取れます': 'Premium: receba recompensas sem anúncios',
  'プレミアム {price}｜広告なしでご褒美がもらえる': 'Premium {price} | Recompensas sem anúncios',
  '詳しく ›': 'Mais ›',
  'プレミアム {price}（買い切り）': 'Premium {price} (compra única)',
  '広告を見なくても、ご褒美をすぐ受け取れます。\n・結果画面「戦利品を2倍にする」\n・鍛冶屋「無料で再抽選」\n・力尽きたときの「再開」\n（回数はそのまま。強さは変わりません）':
    'Receba as recompensas na hora, sem ver anúncios:\n• Resultados: "Dobrar Espólio"\n• Ferreiro: "Sorteio Grátis"\n• Ao cair: "Reviver"\n(Os limites diários são os mesmos. Não deixa você mais forte.)',
  購入する: 'Comprar',

  // src/scenes/DummyScene.ts
  // src/scenes/LoadoutScene.ts
  全部: 'Tudo',
  閉じる: 'Fechar',
  あふれた分を売る: 'Vender Excesso',
  '安いものから{n}個を売って倉庫に収めます\n（+{gold}G）':
    'Vende os itens mais baratos (×{n}) para caber no Armazém.\n(+{gold}G)',

  // src/scenes/ResultScene.ts
  '力尽きた…': 'Você caiu…',
  '撤退！': 'Recuou!',
  '時間切れ！': 'Tempo esgotado!',
  ランキングに記録しました: 'Pontuação salva no Ranking',
  シェア: 'Compartilhar',
  '画像を保存しました（文はコピー済み）': 'Imagem salva (texto copiado)',
  画像を作れませんでした: 'Não foi possível criar a imagem',
  '挑戦「{name}」・{region}': 'Desafio "{name}" · {region}',
  'スコア {score}': 'Pontuação {score}',
  '到達 {loop}周目': 'Chegou à Volta {loop}',
  ボス撃破: 'Chefes Derrotados',
  '発火|stat': 'Correntes Disparadas',
  ゴールド: 'Ouro',
  一網打尽: 'Faxinas',
  '自己ベスト！': 'Novo Recorde!',
  '★×{n}獲得！': 'Ganhou ★×{n}!',
  '★獲得！': 'Ganhou ★!',
  '新しい地域「{region}」が開放された！': 'Nova região desbloqueada: {region}!',
  '戦利品 {n}': 'Espólio: {n}',
  '自動売却 {n}個 +{gold}G': 'Autovenda ×{n} +{gold}G',
  '消耗品を{n}個 補充': 'Consumíveis repostos ×{n}',
  '挑戦「{name}」': 'Desafio "{name}"',
  'スコア（合計ダメージ） {score}': 'Pontuação (dano total) {score}',
  '自己ベスト {best}（更新！）': 'Recorde {best} (novo!)',
  '自己ベスト {best}': 'Recorde {best}',
  エンドレスは装備が出ません: 'No Infinito não cai equipamento',
  '自己ベスト {loop}周目・ダメージ {damage}': 'Recorde: Volta {loop} · Dano {damage}',
  戦利品なし: 'Sem espólio',
  タップで能力を確認: 'Toque num item para ver os atributos',
  タップで早送り: 'Toque para acelerar',
  '戦利品を2倍にする（今日あと{n}回）': 'Dobrar Espólio (mais {n} hoje)',
  '▶ 広告を見て戦利品を2倍にする（今日あと{n}回）': '▶ Ver Anúncio: Dobrar Espólio (mais {n} hoje)',
  '戦利品 {n}（×2）': 'Espólio: {n} (×2)',
  '広告のボーナス +{n}個（自動売却 {sold}個 +{gold}G）':
    'Bônus do anúncio +{n} (autovenda ×{sold} +{gold}G)',
  '広告のボーナス +{n}個': 'Bônus do anúncio +{n}',
  拠点へ: 'Ir à Base',
  もう一度: 'Jogar de Novo',
  倉庫があふれています: 'Armazém lotado',
  '宝箱から装備をゲット！\n開いたあとにタップすると、能力が見られるよ':
    'Você ganhou itens dos baús!\nToque num item depois que ele abrir para ver os atributos.',
  '敵を倒すと、宝箱から装備が手に入るよ。\n開いたあとにタップすると、能力が見られる':
    'Derrote inimigos para ganhar itens dos baús. Toque num item depois que ele abrir para ver os atributos.',

  // src/scenes/RunScene.ts
  '{n}周目': 'Volta {n}',
  'ボス撃破！': 'Chefe Derrotado!',
  // src/scenes/StageSelectScene.ts
  地域を選ぶ: 'Escolha a Região',
  '出撃！': 'Partir!',
  '出撃する地域を選ぶよ。最初は「草原」。\n奥の地域ほど敵は強いけど、\nいい装備が出やすいよ':
    'Escolha para onde ir. Comece pela "Pradaria". Regiões mais avançadas têm inimigos mais fortes, mas dão itens melhores com mais frequência.',
  '準備ができたら「出撃！」': 'Tudo pronto? Toque em "Partir!"',
  '「出撃！」を押して、冒険に出よう！': 'Toque em "Partir!" para começar sua aventura!',
  '敵HP×{hp}〜 攻撃×{atk}〜\n装備・ゴールドは出ない':
    'HP inimigo ×{hp}+  Ataque ×{atk}+\nSem equipamento nem ouro',
  '敵HP×{hp} 攻撃×{atk}\nレア以上 {pct}%・最高 {top}':
    'HP inimigo ×{hp}  Ataque ×{atk}\nRaro ou melhor {pct}% · Até {top}',
  '最高{n}周': 'Recorde: Volta {n}',
  記録なし: 'Sem recorde',
  '最高{n}周 {stars}': 'Recorde: Volta {n} {stars}',
  '未到達 {stars}': 'Sem recorde {stars}',
  '雑魚: {trend}': 'Inimigos: {trend}',
  'ボス: 全地域から毎周ランダム\n最高ダメージ {damage}':
    'Chefes: aleatórios de todas as regiões a cada volta\nRecorde de dano: {damage}',
  '{n}周目〜': 'Volta {n}+',
  '装備とゴールドは出ない。到達周回と与えたダメージで自己ベストを目指す':
    'Sem equipamento nem ouro. Busque seu recorde de voltas alcançadas e de dano causado.',
  '{note}（ボスはアイコンをタップで特徴）': '{note} (toque no ícone de um chefe para ver detalhes)',
  'ボスは出撃ごとに候補から選ばれます（{n}種）。アイコンをタップで特徴':
    'Os chefes de cada expedição saem desta lista ({n}). Toque num ícone para ver detalhes.',
  魔王城で魔王を倒すと開放: 'Desbloqueia ao derrotar o Rei Demônio no Castelo Demoníaco',
  前の地域の3周目のボスを倒すと開放:
    'Desbloqueia ao derrotar o chefe da volta 3 da região anterior',

  // src/ui/achievementToast.ts
  '実績達成！': 'Conquista Desbloqueada!',
  '新しい見た目！': 'Novo Visual!',
  拠点で勇者をタップして着せ替え: 'Toque no herói na Base para trocar o visual',

  // src/ui/backpackView.ts
  // src/ui/chestReveal.ts
  '売却|sold': 'Vendido',
  広告: 'Anúncio',

  // src/ui/discovery.ts

  // src/ui/itemInfo.ts
  上: 'Cima',
  右: 'Direita',
  下: 'Baixo',
  左: 'Esquerda',
  消耗品: 'Consumível',
  '{rarity}（能力 ×{x}）': '{rarity} (atributos ×{x})',
  'なし（末端）': 'Nenhuma (fim da corrente)',
  '付与: {status} → {element}で{combo}': 'Aplica: {status} → {combo} com {element}',
  '付与: {status}': 'Aplica: {status}',
  '{status}を消費して{combo}（×{x}）': 'Consome o efeito {status}: {combo} (×{x})',
  '付け直し {n}回': 'Reforjado ×{n}',
  '売却 {price}G': 'Vende por {price}G',
  アーティファクト: 'Artefato',
  防御: 'Defesa',
  攻撃力: 'Ataque',
  '強化込み {n}': 'Com melhorias {n}',
  付与: 'Aplica',
  '濡れ・油・凍結をまとめて': 'Molhado, Óleo e Congelado de uma vez',
  '{s}秒': '{s}s',
  '{status}を付ける → {element}の攻撃で{combo}（×{x}）':
    'Aplica {status} → ataques de {element} causam {combo} (×{x})',
  '{status}を付ける': 'Aplica {status}',
  '{status}の敵に当てると{combo}（×{x}）': 'Contra alvos com efeito {status}: {combo} (×{x})',
  ロックする: 'Travar',

  // src/ui/itemList.ts
  攻撃: 'Ataque',
  倉庫は空です: 'O Armazém está vazio',
  '★全部': '★Tudo',
  '★{rarity}': '★{rarity}',

  // src/ui/kit/chrome.ts
  '出撃 {n}回': 'Expedições: {n}',
  拠点: 'Base',

  // src/ui/pools.ts
  // src/ui/shareCard.ts
  '{loop}周目に到達': 'Chegou à Volta {loop}',
  '最大ダメージ {damage}': 'Dano Máx. {damage}',

  // src/ui/tutorial.ts
  '光っているところをタップ（{n}/{total}）': 'Toque no ponto brilhante ({n}/{total})',
  'タップで次へ（{n}/{total}）': 'Toque para continuar ({n}/{total})',
  'スキップ ›': 'Pular ›',
  // src/scenes/BaseScene.ts (guides for the storage / smith / upgrade tabs)
  '使わない装備は「まとめて売る」や\n「一括売却」で、ゴールドにできるよ':
    'Transforme os itens que você não usa em ouro com "Vender Vários" ou "Venda em Lote".',
  '装備をタップすると、能力と\n「売る」などのボタンが出るよ。\n押してみよう':
    'Toque em um item para ver os atributos e botões como "Vender". Experimente!',
  '「{upgrade}」を強化してみよう！\n強化は、ずっと残るよ。\n押してみてね':
    'Experimente melhorar "{upgrade}"!\nAs melhorias são permanentes. Toque no botão!',
  '拾った装備は「倉庫」に入るよ。\n使わない装備は、売ってゴールドにできる。\n「倉庫」を押してね':
    'Os itens que você pega vão para o "Armazém". Você pode vender os que não usa para ganhar ouro. Toque em "Armazém"!',
  'ゴールドが貯まったね！\n「強化」で、勇者をずっと強くできるよ。\n「強化」を押してね':
    'Você juntou ouro!\nEm "Melhorar", você deixa o herói mais forte para sempre. Toque em "Melhorar"!',
  'この装備をタップして、選んでみよう': 'Toque neste item para selecioná-lo.',
  レア順: 'Raridade',
  装備ごと: 'Por item',
  黄金ゴブリン: 'Goblin Dourado',
  売れません: 'Não vende',
  'アーティファクトは売れません（1種類につき1つ）': 'Artefatos não podem ser vendidos (um de cada)',
  '0から遊ぶ（今のセーブは残る）': 'Jogar do zero (seu save fica)',
  元のセーブに戻る: 'Voltar ao seu save',
  '0からやり直す': 'Zerar de novo',
  '0のセーブを消して、最初から始めます。元のセーブはそのままです。':
    'Apaga o save do zero e começa do início. Seu save real continua como está.',
  やり直す: 'Recomeçar',
  '攻撃力 +{v}%': 'Ataque +{v}%',
  '防御値 +{v}%': 'Defesa +{v}%',
  上乗せ: 'Bônus',
  // Trial 「役」 (debug only)
  '撃破！': 'Derrotado!',
  '覚醒 最大': 'Despertar MÁX',
  '覚醒 0/1': 'Despertar 0/1',
  これ以上は覚醒できません: 'Não dá para despertar mais',
  同じ装備がありません: 'Nenhuma cópia deste equipamento',
  覚醒: 'Despertar',
  '同じ{item}（{rarity}）を{n}つ使います。\n覚醒 +{from} → +{to}（強さ ×{x}）\n使った装備はなくなります':
    'Usa {n} {item} ({rarity}) iguais.\nDespertar +{from} → +{to} (força ×{x})\nO equipamento usado desaparece',
  覚醒する: 'Despertar',
  '覚醒 +{n}': 'Despertar +{n}',
  まとめて覚醒: 'Despertar tudo',
  覚醒できる装備がありません: 'Nenhum equipamento pode ser despertado',
  '今の盤面の装備{g}つを、倉庫の同じ装備{n}つで覚醒させます。\n使った装備はなくなります':
    'Despertar {g} equipamentos deste tabuleiro com {n} cópias do depósito.\nO equipamento usado desaparece',
  '{g}つの装備が覚醒': '{g} equipamentos despertados',
  '+{n}（強さ ×{x}）': '+{n} (força ×{x})',
  '覚醒 +{n}（強さ ×{x}）': 'Despertar +{n} (força ×{x})',
  覚醒した装備は合成に使えません: 'Equipamento despertado não pode ser usado na fusão',
  覚醒した装備を売る: 'Vender equipamento despertado',
  セットを選ぶ: 'Escolher conjunto',
  ガード: 'Defesa',
  '落ちてくる武器を5つまで選ぶ。空きは×になって落ちてくる':
    'Escolha até 5 armas para cair. Espaços vazios caem como peças ×',
  '{n} / {max}': '{n} / {max}',
  '出せる必殺技: {list}': 'Golpes especiais: {list}',
  このセットで出せる必殺技はない: 'Este conjunto não tem golpe especial',
  'この順番で3回なぞると、3回目が必殺技になる':
    'Trace nesta ordem três vezes: a terceira vira um golpe especial',
  セット: 'Conjunto',
  '同じ武器をなぞって、指を離すと発火': 'Trace a mesma arma e solte para disparar',
  '敵 {n}体目': 'Inimigo {n}',
  '盾 {n}': 'Escudo {n}',
  なぞった順: 'Traçados',
  'れんさ ×{n}': 'Cadeia ×{n}',
  '体験おわり！': 'Fim da Demo!',
  '借りた伝説の装備は、お返ししたよ\n（体験なので戦利品はなし）':
    'O equipamento lendário emprestado foi devolvido.\n(Era uma demo, então não há espólio.)',
  自分で出撃: 'Sua Vez!',
  'これが、いちばん強い姿の力！\n最大{step}個なぞって、{damage}ダメージ！':
    'Esse é o poder da sua forma mais forte!\nAté {step} peças traçadas e {damage} de dano!',
  'ここからは自分の装備で冒険しよう。\n装備とスキルを集めて、いつかこの姿に！\n「自分で出撃」を押してね':
    'Daqui em diante, aventure-se com seu próprio equipamento. Junte equipamentos e habilidades, e um dia você vai ficar forte assim! Toque em "Sua Vez!"',
  '最初の出撃は、伝説の装備を借りた体験だよ。\nスキルも強化もぜんぶそろった、\nいちばん強い姿で戦ってみよう！':
    'Sua primeira expedição é uma demo com equipamento lendário emprestado.\nLute na sua forma mais forte, com todas as habilidades e melhorias!',
  '残り時間。0になるか、HPがなくなると終わり': 'Tempo restante. Acaba ao chegar a 0 ou sem HP',
  '再開する（HP全回復・+{sec}秒）': 'Reviver (HP cheio, +{sec}s)',
  '▶ 広告を見て再開（HP全回復・+{sec}秒）': '▶ Ver Anúncio: Reviver (HP cheio, +{sec}s)',
  '復活！': 'Reviveu!',
  あきらめる: 'Desistir',
  '1回のランで1回だけ再開できます': 'Você só pode reviver uma vez por expedição',
  '敵を倒した余りのダメージは、×{x} になって後ろへ抜ける':
    'O dano que sobra ao derrotar um inimigo passa para os de trás com ×{x}',
  前の2体に同じダメージ: 'Os 2 inimigos da frente levam o mesmo dano',
  '後ろの1体にも{pct}%のダメージ': 'O inimigo de trás também leva {pct}% do dano',
  '群れの全員に{pct}%ずつのダメージ': 'Cada inimigo do grupo leva {pct}% do dano',
  'この駒は2個分に数え、倍率は1つ先から始まる':
    'Esta peça conta como 2 e o multiplicador começa um passo à frente',
  '{n}個以上の発火は ×{long}、それより短いと ×{short}':
    'Disparar {n} peças ou mais: ×{long}; menos: ×{short}',
  'なぞったあと、敵と時間が{s}秒止まる': 'Depois de traçar, os inimigos e o tempo param por {s}s',
  'ななめにつないだ駒は ×{x}': 'Peças ligadas na diagonal: ×{x}',
  '与えたダメージの{pct}%だけHPを回復': 'Recupera HP igual a {pct}% do dano causado',
  'ボスへのダメージ ×{x}': 'Dano em chefes ×{x}',
  '受けたダメージをためて、発火すると前の敵へ返す':
    'Guarda o dano recebido e devolve ao inimigo da frente ao disparar',
  'セットにあると、勝手に発火するたびにダメージ +{pct}%（最大 +{max}%）':
    'No conjunto: dano +{pct}% a cada disparo automático (máx. +{max}%)',
  '発火から{s}秒、盾が攻撃を受けても減らない':
    'Por {s}s após disparar, o escudo não diminui ao receber ataques',
  '最大なぞり {step}個・最大ダメージ {damage}': 'Traço máx. {step} · Dano máx. {damage}',
  '・同じ装備・同じレアリティを3つ集めると、鍛冶屋の「合成」（倉庫の詳細カードからも）で1つ上のレアリティを狙えます。成功率はコモン→レア80%（20G）、レア→エピック50%（100G）、エピック→レジェンド25%（500G）。失敗すると、材料と同じレアリティのランダムな装備が1つ手に入ります。矢印の向きは新しく決まります。':
    '• Junte 3 do mesmo item com a mesma raridade e use "Fundir" no Ferreiro (ou no cartão de detalhes no Armazém) para tentar a próxima raridade. Chances: Comum→Raro 80% (20G), Raro→Épico 50% (100G), Épico→Lendário 25% (500G). Se falhar, você ganha 1 item aleatório da mesma raridade. As direções das setas são sorteadas de novo.',
  最大なぞり: 'Traço Máx.',
  '装備中・ロック中・アーティファクトは売りません':
    'Itens equipados ou travados e Artefatos nunca são vendidos',
  'ここは倉庫。セットに入れていない\n装備と消耗品が入っているよ':
    'Este é o Armazém. Os itens que não estão no conjunto e os consumíveis ficam aqui.',
  '矢印の数は変わらず、方向だけが変わります': 'O número de setas não muda; só as direções',
  'ゴールドが貯まったね！\n「鍛冶屋」で、装備の矢印の向きを\n変えられるよ。「鍛冶屋」を押してね':
    'Você juntou ouro!\nNo "Ferreiro", você pode mudar a direção das setas de um item. Toque em "Ferreiro"!',
  '鍛冶屋では、装備の矢印の向きを変えたり、\n同じ装備を3つ集めて「合成」して\n上のレアリティを狙えるよ':
    'No Ferreiro, você pode mudar a direção das setas de um item ou "Fundir" 3 itens iguais para tentar uma raridade maior.',
  '「再抽選」は、矢印の向きがランダムに。\n「指定」は、好きな向きを選べるよ':
    '"Sortear" muda as setas para direções aleatórias.\nEm "Escolher", você escolhe as direções.',
  '使える数: {n}つ（装備中・ロック中は除く）':
    'Disponíveis: ×{n} (sem contar equipados ou travados)',
  '失敗すると{rarity}のランダムな装備が1つ（矢印の向きは新しく）':
    'Se falhar: 1 item {rarity} aleatório (novas direções das setas)',
  '強化とスキルは使わず、勇者は最初の強さ。なぞり方の腕が勝負です。':
    'Sem melhorias nem habilidades: o herói tem a força inicial. Tudo depende de como você traça.',
  '拾った装備は、拠点の「セット」に\n入れると盤面に落ちてくるよ':
    'Coloque os itens que você encontrou no "Conjunto", na Base, e eles caem no tabuleiro.',
  '装備を拾ったら、拠点の「セット」に\n入れると盤面に落ちてくるよ':
    'Quando encontrar itens, coloque-os no "Conjunto", na Base, e eles caem no tabuleiro.',
  'アーティファクト（能力 ×{x}・矢印の数は固定）':
    'Artefato (atributos ×{x}, número de setas fixo)',
  '矢印: {dirs}': 'Setas: {dirs}',
  '最大なぞり {step}個': 'Traço Máx. {step}',
  'レアリティは{rarity}まで': 'Raridade até {rarity}',
  'セットは{n}種類まで': 'Conjunto: até {n} tipos',
  '強化・スキル・レリックは使わない（勇者は最初の強さ）':
    'Sem melhorias, habilidades nem relíquias (herói com a força inicial)',
  '・戦闘では、セットに入れた武器が盤面に落ちてきます。同じ武器を指でなぞってつなぎ、離すと発火します。となり同士なら、ななめにもつながります。':
    '• Na batalha, as armas do seu conjunto caem no tabuleiro. Trace armas iguais com o dedo para ligá-las e solte para disparar. Peças vizinhas também se ligam na diagonal.',
  '・敵はこちらを待たずに、自分の間合いで攻撃してきます。発火の演出の間だけ、敵も残り時間も止まります。':
    '• Os inimigos não esperam por você: atacam no ritmo deles. Os inimigos e o tempo restante só param durante a animação de um disparo.',
  '・発火した駒は消えて、上から新しい駒が落ちてきます。落ちた先で同じ武器が4つ以上かたまると、勝手に発火します。':
    '• As peças disparadas somem e peças novas caem de cima. Se 4 ou mais armas iguais se juntarem depois da queda, elas disparam sozinhas.',
  '・セットは5枠。同じ種類は1つだけ入れられます。空いた枠は×の駒になって落ちてきます（となりで発火すると消えます）。':
    '• O conjunto tem 5 espaços. Só cabe uma de cada tipo. Espaços vazios caem como peças × (somem quando uma peça ao lado dispara).',
  '・駒1つのダメージは、その武器の攻撃力（レアリティ・覚醒・上乗せ込み）。なぞった順に1つごとに×1.2ずつ強くなるので、長くつなぐほど大きくなります。':
    '• O dano de uma peça é o Ataque da arma (com raridade, despertar e bônus). Na ordem do traço, cada peça fica ×1.2 mais forte, então quanto mais longa a cadeia, maior o dano.',
  '・発火した駒の矢印の先にある駒は強化されます（属性の武器は追加ダメージ、物理と打撃は威力、防具は盾）。強化された駒をなぞると、そのぶん上乗せされます。':
    '• Uma peça disparada fortalece as peças para onde suas setas apontam (armas elementais: dano extra; Físico e Impacto: poder; armadura: escudo). Ao traçar uma peça fortalecida, você ganha esse extra.',
  '・防具をなぞると盾になり、敵の攻撃を先に受け止めます。盾は最大HPの半分までためられます。':
    '• Traçar armadura gera escudo, que recebe primeiro os ataques inimigos. Dá para acumular escudo até metade do HP Máximo.',
  '・状態異常は1回の発火で1回。敵に残った状態に合う属性で発火するとコンボ（感電・爆発・粉砕・浄化・封印）になり、大きなダメージが出ます。':
    '• Um estado é aplicado uma vez por disparo. Dispare com o elemento que combina com o estado que ficou no inimigo para fazer um combo (Choque, Explosão, Estilhaço, Purificação, Selo) e causar muito dano.',
  '・群れを1回の発火でまとめて倒すと残り時間が+1.5秒、ボスを倒すと+8秒のびます。余ったダメージは、同じ群れの後ろの敵へ抜けます。':
    '• Derrote um grupo inteiro com um só disparo para ganhar +1.5s de tempo; derrote um chefe para ganhar +8s. O dano que sobra passa para os inimigos de trás do mesmo grupo.',
  '必殺技・レリック・スキル': 'Golpes Especiais, Relíquias e Habilidades',
  '・決まった武器を、決まった順番で3回なぞると、3回目が必殺技（ダメージ×2.5）になります。出せる必殺技は「セット」の画面と図鑑で確かめられます。':
    '• Trace certas armas em certa ordem três vezes e a terceira vira um golpe especial (dano ×2.5). Veja seus golpes especiais na tela "Conjunto" e no Compêndio.',
  '・ボスを倒すたびに、レリックを3つから1つ選べます。レリックは「こうなぞると効く」という条件つきで、その出撃の間だけ続きます。':
    '• Cada vez que derrota um chefe, você escolhe 1 de 3 relíquias. A relíquia tem uma condição ("funciona se você traçar assim") e dura só naquela expedição.',
  '・ボスを倒すたびにスキルポイントが1つ手に入ります。地域選択の「スキル」で、中心から外へ広がる網の節を覚えられます。つながった節だけ覚えられ、振り直しは無料です。':
    '• Cada chefe derrotado dá 1 ponto de habilidade. Em "Habilidades", na escolha de região, você aprende nós de uma teia que se abre do centro para fora. Só dá para aprender nós ligados, e redefinir é grátis.',
  '・広告を見ると、ご褒美がもらえます：結果画面で「戦利品を2倍にする」（1日3回、同じ数だけ抽選し直してもう1セット）、鍛冶屋で「無料で再抽選」（1日3回）。':
    '• Veja um anúncio para ganhar recompensas: "Dobrar Espólio" nos resultados (3 por dia; a mesma quantidade é sorteada de novo) e "Sorteio Grátis" no Ferreiro (3 por dia).',
  '・鍛冶屋では矢印の向きを付け直せます（数は変わりません）。レアリティが高いほど料金も上がります。':
    '• No Ferreiro você pode mudar a direção das setas (a quantidade não muda). Quanto maior a raridade, maior o preço.',
  '戦闘で落ちてくる武器は「セット」で選ぶよ。\n拾った装備もここで入れられる。\n「セット」を押してね':
    'As armas que caem na batalha são escolhidas em "Conjunto". Os itens que você pega também entram aqui. Toque em "Conjunto"!',
  'セットは、制限に合う装備から自動で組まれます':
    'O conjunto é montado automaticamente com equipamento que cumpre as regras',
  '3回目のなぞりがダメージ×2.5': 'O terceiro traço: dano ×2.5',
  'スキルポイント +{n}': 'Pontos de habilidade +{n}',
  '同じ武器を指でなぞって、離すと発火！\nとなり同士なら、ななめにもつながるよ。\n長くつなぐほど強い':
    'Trace armas iguais com o dedo e solte para disparar! As vizinhas também se ligam na diagonal. Quanto mais longo, mais forte',
  '敵はこちらを待たずに攻撃してくる。\n盾の武器をなぞると、盾で受けられるよ':
    'Os inimigos atacam sem esperar você.\nTrace armas de escudo para se proteger',
  '残り時間。0になるか、HPがなくなると終わり。\n拾った装備は持ち帰れるよ':
    'Tempo restante. Acaba ao chegar a 0 ou sem HP.\nVocê fica com os itens que pegou',
  '消耗品 {n} / {max}': 'Consumíveis {n} / {max}',
  'ここで「セット」を選ぶよ。\n選んだ武器が、戦闘で上から落ちてくる。\n空いた枠は×になるから、5つ選ぼう':
    'Aqui você escolhe o "Conjunto".\nAs armas escolhidas caem de cima na batalha.\nEspaços vazios viram ×, então escolha 5',
  '攻撃力 {atk}（{element}）': 'Ataque {atk} ({element})',
  'なぞると盾 +{n}': 'Ao traçar: escudo +{n}',
  矢印: 'Setas',
  なぞり: 'Traço',
  'つなげるほど1つごとに ×{x}': 'Por peça ligada: ×{x}',
  '{s}秒間、与えたダメージの{pct}%を毎秒': 'Por {s}s, {pct}% do dano causado a cada segundo',
  盾: 'Escudo',
  なぞった数だけ加算: 'Somado por peça traçada',
  '発火すると、矢印の先の駒を強化する':
    'Ao disparar, fortalece as peças para onde as setas apontam',
  撤退: 'Recuar',
  決定: 'OK',
  '動かして見わたす。タップで中身を見る': 'Arraste para explorar. Toque num nó para ler',
  覚えている: 'Aprendida',
  つながっていない: 'Não conectado',
  スキル: 'Habilidades',
  'スキルポイント {n}': 'Pontos de habilidade {n}',
  '覚える（{n}ポイント）': 'Aprender ({n} pt)',
  'ボスを倒すたびに1ポイント。次の出撃から効く':
    '1 ponto por chefe vencido. Vale a partir da próxima saída',
  振り直す: 'Redefinir',
  'あと{n}体': '+{n} restantes',
  '効かない！': 'Sem efeito!',
  なぞりの最後の駒が2回発火する: 'A última peça do traço dispara duas vezes',
  '{n}つ以上なぞるとダメージ ×{v}': 'Traço de {n}+ peças: dano ×{v}',
  '斜めにつないだ駒のダメージ ×{v}': 'Peças ligadas na diagonal: dano ×{v}',
  '勝手に発火するたびに盾 +{v}': 'A cada disparo automático: escudo +{v}',
  '{n}つ以上なぞると、与えたダメージの{v}%を回復': 'Traço de {n}+ peças: cura {v}% do dano causado',
  レリックを選ぶ: 'Escolha uma relíquia',
  レリック: 'Relíquias',
  見送る: 'Pular',
};
