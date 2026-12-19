// Spanish: screens and messages. Key: Japanese source string → value: translation
// (keep {placeholders} and the meaning of any '|context' key)
import type { Dict } from '../types';

export const UI: Dict = {
  // src/core/challenge.ts
  アーティファクトは使えない: 'Sin Artefactos',
  '攻撃装備は {elements} だけ': 'Equipo de ataque: solo {elements}',
  '・|sep': ', ',
  防具は使えない: 'Sin armadura',
  'アーティファクト（{item}）は使えない': 'Artefactos no permitidos ({item})',
  '{rarity}より上の装備（{item}）がある': 'Equipo por encima de {rarity} ({item})',
  '使えない属性の装備（{item}）がある': 'Equipo con un elemento no permitido ({item})',
  '使えない種類の装備（{item}）がある': 'Equipo de un tipo no permitido ({item})',
  // src/core/cosmetics.ts
  蒼のマント: 'Capa Azul',
  白銀の鎧: 'Armadura Plateada',
  黄金の鎧: 'Armadura Dorada',
  ちびドラゴン: 'Dragoncito',
  銅のメダル: 'Medalla de Bronce',
  銀の王冠: 'Corona de Plata',
  金の王冠: 'Corona de Oro',
  若葉の印: 'Marca de Hoja',
  コウモリの翼: 'Alas de Murciélago',
  騎士の旗: 'Estandarte del Caballero',
  炎の羽飾り: 'Penacho de Llamas',
  氷の結晶: 'Cristal de Hielo',
  魔王の翼: 'Alas del Rey Demonio',
  星の輪: 'Aureola Estelar',

  // src/core/cosmeticRewards.ts
  '{region}で★{stars}（{loop}周目のボスを倒す）':
    '★{stars} en {region} (derrota al Jefe de la vuelta {loop})',
  'エンドレスで{n}周目に着く': 'Llega a la vuelta {n} en Infinito',

  // src/core/diagnose.ts

  // src/core/economy.ts
  見つかりません: 'No encontrado',
  消耗品は合成できません: 'Los consumibles no se pueden fusionar',
  これ以上のレアリティはありません: 'Ya tiene la rareza máxima',
  '装備中は合成に使えません（外してから）':
    'No puedes fusionar objetos equipados (quítalo primero)',
  ロック中は合成に使えません: 'No puedes fusionar objetos bloqueados',
  '同じ装備があと{n}つ必要': 'Necesitas {n} más del mismo objeto',
  '{cost}G 必要': 'Necesitas {cost}G',

  // src/core/presets.ts

  // src/core/ranking.ts
  '挑戦 第{n}回': 'Desafío #{n}',
  'エンドレス {month}': 'Infinito ({month})',
  '上位1%': 'Top 1%',
  '上位10%': 'Top 10%',
  '上位50%': 'Top 50%',
  参加: 'Participación',
  '{season} {title}': '{season}: {title}',

  // src/core/shareText.ts
  '挑戦「{name}」でスコア {score}！': '¡Puntuación de {score} en el Desafío "{name}"!',
  'エンドレスで{loop}周目に到達！': '¡Vuelta {loop} alcanzada en Infinito!',
  '{region}で{loop}周目に到達！': '¡Vuelta {loop} alcanzada en {region}!',
  // src/platform/monetization.ts
  '広告（テスト表示）': 'Anuncio (prueba)',
  本番ではここに動画広告が流れます: 'Aquí se verá un anuncio en video en el juego real',

  // src/scenes/BaseScene.ts
  基本: 'Lo básico',
  ダメージの決まり方: 'Cómo se calcula el daño',
  必殺技: 'Golpes Especiales',
  地域と敵: 'Regiones y enemigos',
  '・草原 → 洞窟 → 城壁の順に敵が一気に強くなり、そのぶんレアな装備が出やすくなります。3周目のボスを倒すと次の地域が開きます。':
    '• Los enemigos se vuelven mucho más duros de Pradera → Cueva → Muralla, pero también cae equipo más raro. Derrota al jefe de la vuelta 3 para desbloquear la siguiente región.',
  '・群れとボスは出撃ごとに変わります。精鋭（硬い・速い・金ぴか）が混ざることも。金ぴかは必ずレア以上を2個落とします。':
    '• Los grupos y los jefes cambian en cada expedición. Pueden aparecer enemigos de élite (Resistente, Veloz, Dorado). Los Dorados siempre sueltan 2 objetos Raros o mejores.',
  '・アーティファクトはごくまれに出る特別な装備です。':
    '• Los Artefactos son equipo especial que cae muy rara vez.',
  ご褒美とプレミアム: 'Recompensas y Premium',
  '・プレミアム（{price}、買い切り）なら、広告を見なくても同じご褒美を受け取れます。設定から買えます。':
    '• Con Premium ({price}, pago único) recibes las mismas recompensas sin ver anuncios. Cómpralo en "Ajustes".',
  '倉庫・鍛冶屋・合成': 'Almacén, Herrería y Fusión',
  '・消耗品枠は、入れた消耗品を覚えています。ランで使い切ったら、倉庫に同じものがあれば自動で入れ直します（ないときは枠にうすく「自動」と出て、手に入ったら入ります）。手で外すと覚えるのをやめます。':
    '• Los espacios de consumibles recuerdan lo que pusiste. Cuando gastas uno en una expedición, se rellena solo desde el Almacén si tienes otro igual (si no tienes, el espacio muestra un "Auto" tenue y se llena cuando consigas uno). Quítalo a mano para que deje de hacerlo.',
  '・倉庫の「自動売却」で、ラン後に戦利品から決まったレアリティ以下を自動で売れます。':
    '• Con "Venta automática" en el Almacén, el botín de la rareza elegida o menor se vende solo después de cada expedición.',
  '・倉庫があふれると出撃できません。「一括売却」「まとめて売る」で整理しましょう。大事な装備は詳細カードでロックすると売れなくなります。':
    '• No puedes salir de expedición si el Almacén está lleno. Haz espacio con "Venta masiva" o "Elegir y vender". Bloquea el equipo importante en su ficha de detalles para que no se pueda vender.',
  設定: 'Ajustes',
  ヘルプ: 'Ayuda',
  ランキング: 'Clasificación',
  挑戦: 'Desafío',
  倉庫: 'Almacén',
  鍛冶屋: 'Herrería',
  図鑑: 'Compendio',
  出撃: '¡Vamos!',
  '倉庫があふれています。売却するまで出撃できません':
    'El Almacén está lleno. Vende objetos para poder salir.',
  冒険の記録: 'Diario de aventuras',
  '出撃|stat': 'Expediciones',
  '{n}回': '{n}',
  最大ダメージ: 'Daño máx.',
  開放した地域: 'Regiones abiertas',
  '{region} {n}周': '{region} vuelta {n}',
  '最高到達: {list}': 'Récord: {list}',
  '　|sep': '  ·  ',
  まだありません: 'Todavía nada',
  ロック中: 'Bloqueado',
  '売る {price}G': 'Vender {price}G',
  売る: 'Vender',
  アーティファクトを売る: 'Vender Artefacto',
  '{item}を{price}Gで売ります': '¿Vender {item} por {price}G?',
  ロック中の装備は売れません: 'El equipo bloqueado no se puede vender',
  '売るものをタップで選ぶ（もう一度で外す・長押しで詳細）':
    'Toca objetos para elegirlos (toca de nuevo para quitarlos, mantén presionado para ver detalles)',
  '自動売却：オフ': 'Venta automática: No',
  '自動売却：{rarity}': 'Venta automática: {rarity}',
  '自動売却：{rarity}以下': 'Venta automática: {rarity} o menor',
  '{n}個を売ります（+{gold}G）': 'Objetos a vender: {n} (+{gold}G)',
  '{n}個を売る +{gold}G': 'Vender ×{n} +{gold}G',
  選んで売る: 'Elige objetos',
  やめる: 'Cancelar',
  まとめて売る: 'Elegir y vender',
  '{rarity}  {n}個 +{gold}G': '{rarity}  ×{n} +{gold}G',
  '{rarity}以下  {n}個 +{gold}G': '{rarity} o menor  ×{n} +{gold}G',
  '{rarity}を一括売却': 'Venta masiva: {rarity}',
  '{rarity}以下を一括売却': 'Venta masiva: {rarity} o menor',
  '消耗品  {n}個 +{gold}G': 'Consumibles  ×{n} +{gold}G',
  消耗品を一括売却: 'Venta masiva: consumibles',
  '✦付きは残す：オン': 'Conservar ✦: Sí',
  '✦付きは残す：オフ': 'Conservar ✦: No',
  一括売却: 'Venta masiva',
  向きの付け直し: 'Reforjar',
  合成: 'Fusionar',
  この装備は向きを付け直せません: 'Este objeto no se puede reforjar',
  装備中: 'Equipado',
  付け直す装備を選んでください: 'Elige un objeto para reforjar',
  '付け直し {n}回（毎回 料金×1.5）': 'Reforjado ×{n} (precio ×1.5 cada vez)',
  '再抽選 {gold}G': 'Nueva tirada {gold}G',
  ゴールドが足りません: 'No tienes suficiente oro',
  '無料で再抽選（今日あと{n}回）': 'Tirada gratis (hoy: {n})',
  '▶ 広告を見て無料で再抽選（今日あと{n}回）': '▶ Ver anuncio: Tirada gratis (hoy: {n})',
  '指定: {n}方向を選ぶ': 'A medida: elige salidas ({n})',
  '指定 {gold}G': 'A medida {gold}G',
  '方向を{n}つ選んでください': 'Elige las direcciones de salida ({n})',
  強化: 'Mejorar',
  '最大HP {hp}': 'HP máximo {hp}',
  '攻撃倍率 ×{mult}': 'Multiplicador de ataque ×{mult}',
  '出撃 {sec}秒（延長込みの上限 {max}秒）':
    'Tiempo de expedición {sec} s (máx. {max} s con extensiones)',
  '出撃 {sec}秒': 'Tiempo de expedición {sec} s',
  '{n}枠': 'Espacios: {n}',
  '{n}個': 'Capacidad: {n}',
  最大: 'MÁX.',
  切替: 'Cambiar',
  音量: 'Volumen',
  ゲームスピード: 'Velocidad del juego',
  '検証用。×2 なら30秒のランが15秒で終わります':
    'Para pruebas. A ×2, una expedición de 30 segundos termina en 15.',
  'プレミアム（購入済み）': 'Premium (comprado)',
  'プレミアム {price}': 'Premium {price}',
  広告なしでご褒美を受け取れます: 'Recibes recompensas sin anuncios',
  'プレミアムになりました！': '¡Ya tienes Premium!',
  購入を復元: 'Restaurar compras',
  購入を復元しました: 'Compras restauradas',
  復元できる購入はありません: 'No hay compras para restaurar',
  '遊び方・強くなるコツ': 'Cómo jugar y consejos',
  案内をもう一度: 'Repetir tutorial',
  '各画面で、案内がもう一度出ます': 'El tutorial de cada pantalla se mostrará de nuevo',
  振動: 'Vibración',
  '画面揺れ・光': 'Sacudidas y destellos',
  消耗品ボタンの位置: 'Lado de los botones de objetos',
  デバッグ機能: 'Modo de depuración',
  着せ替えの見た目をすべて試せます: 'Puedes probarte todos los aspectos del Vestuario',
  言語: 'Idioma',
  '{auto}（{lang}）': '{auto} ({lang})',
  自動: 'Automático',
  端末の言語: 'idioma del dispositivo',
  'オフ（売らない）': 'No (no vender)',
  コモンを売る: 'Vender Común',
  レア以下を売る: 'Vender Raro o menor',
  エピック以下を売る: 'Vender Épico o menor',
  自動売却: 'Venta automática',
  'ラン後に戦利品から売ります。消耗品・アーティファクトは売りません':
    'Vende parte del botín después de cada expedición. Nunca vende consumibles ni Artefactos.',
  'ようこそ！\n落ちてくる武器をなぞって、敵と戦うゲームだよ。\nまずは「出撃」を押してみよう！':
    '¡Te damos la bienvenida!\nTraza las armas que caen para pelear contra los enemigos. Para empezar, toca "¡Vamos!".',
  '合成 {gold}G': 'Fusionar {gold}G',
  '合成 {have}/3': 'Fusionar {have}/3',
  '{item}（{rarity}）を3つ使って、{target}の{to}を狙います（{gold}G）。\n成功率は{rate}%。失敗すると{rarity}のランダムな装備が1つ手に入ります':
    'Usa 3 × {item} ({rarity}) y {gold}G para intentar conseguir {target} ({to}).\nProbabilidad de éxito: {rate}%. Si falla, recibes 1 objeto {rarity} aleatorio.',
  '{item}（{rarity}）を3つ使って、{to}を狙います（{gold}G）。\n成功率は{rate}%。失敗すると{rarity}のランダムな装備が1つ手に入ります':
    'Usa 3 × {item} ({rarity}) y {gold}G para intentar subir a {to}.\nProbabilidad de éxito: {rate}%. Si falla, recibes 1 objeto {rarity} aleatorio.',
  合成する: 'Fusionar',
  ロック: 'Bloqueado',
  '{n}つ': '×{n}',
  合成する装備を選んでください: 'Elige un objeto para fusionar',
  '同じ装備・同じレアリティを3つで、1つ上のレアリティに':
    '3 del mismo objeto y rareza → la rareza siguiente',
  '「○つ」の印は、3つ以上揃っている装備です':
    'La marca "×○" indica que tienes 3 o más de ese objeto',
  '{rarity} ×3 → {target}の{to} ×1': '{rarity} ×3 → {target} ({to}) ×1',
  '{rarity} ×3 → {to} ×1': '{rarity} ×3 → {to} ×1',
  '成功率 {rate}%': 'Éxito: {rate}%',
  '合成する {gold}G': 'Fusionar {gold}G',
  合成できません: 'No se puede fusionar',
  '合成中…': 'Fusionando…',
  タップで閉じる: 'Toca para cerrar',
  '合成成功！': '¡Éxito!',
  '失敗…': 'Falló…',
  実績: 'Logros',
  '2週替わりの挑戦': 'Desafío quincenal',
  'エンドレス（月ごと）': 'Infinito (mensual)',
  挑戦はまだ始まっていません: 'El Desafío aún no ha comenzado',
  '（初めて記録を送るときに決まります）': '(se asigna al enviar tu primera puntuación)',
  'あなたの名前: {name}': 'Tu nombre: {name}',
  変える: 'Cambiar',
  つながりませんでした: 'No se pudo conectar',
  'シーズンの終わりに: 上位1% {top1}G＋称号 / 上位10% {top10}G＋称号 / 上位50% {top50}G＋称号 / 参加 {joined}G':
    'Al final de la temporada: Top 1% {top1}G + título / Top 10% {top10}G + título / Top 50% {top50}G + título / Participación {joined}G',
  'ランキングは、サーバーの準備ができたら開きます':
    'La clasificación se abrirá cuando el servidor esté listo',
  '挑戦が始まったら、ここに順位が出ます': 'Cuando empiece el Desafío, aquí verás las posiciones',
  '読み込み中…': 'Cargando…',
  'あなた: {rank}位 / {total}人（上位{pct}%）': 'Tú: #{rank} de {total} (top {pct}%)',
  'まだ記録がありません（参加 {total}人）': 'Aún sin puntuación (jugadores: {total})',
  '{loop}周・{damage}': 'Vuelta {loop} · {damage}',
  まだ誰も記録していません: 'Aún no hay puntuaciones',
  '{season}: {rank}位 / {total}人（{band}）  +{gold}G':
    '{season}: #{rank} de {total} ({band})  +{gold}G',
  '新しい装飾品: {list}': 'Nuevos cosméticos: {list}',
  ランキングの報酬: 'Recompensas de clasificación',
  受け取る: 'Reclamar',
  戻る: 'Volver',
  冒険者: 'Aventurero',
  いつもの色: 'Original',
  ペット: 'Mascota',
  なし: 'Nada',
  使用中: 'En uso',
  '{band}でもらえる': 'Premio: {band}',
  着せ替え: 'Vestuario',
  '冒険や挑戦でもらえる、見た目だけの装飾品':
    'Aspectos que se consiguen en aventuras y Desafíos. Solo cambian la apariencia.',
  勇者: 'Héroe',
  頭: 'Cabeza',
  背中: 'Espalda',
  名前の飾り: 'Adorno del nombre',
  '舞台: {region}': 'Escenario: {region}',
  '・{rule}': '• {rule}',
  'リリースから2週間後に開放！': '¡Se abre 2 semanas después del lanzamiento!',
  '開放まで あと{n}日': 'Se abre en {n} d',
  '2週間ごとに、地域と制限が入れ替わります。': 'Cada 2 semanas cambian la región y las reglas.',
  '全員が同じ敵の並びに、自分の装備で挑み、合計ダメージを競います。':
    'Todos enfrentan a los mismos enemigos con su propio equipo y compiten por el daño total.',
  '装備とゴールドは出ません。': 'No caen equipo ni oro.',
  '残り {days}日{hours}時間': 'Quedan {days} d {hours} h',
  '自己ベスト {score}': 'Récord: {score}',
  まだ挑戦していません: 'Aún sin intentos',
  挑戦する: '¡Empezar!',
  '達成 {done} / {total}': 'Completados {done} / {total}',
  達成: 'Logrado',
  '見つけた必殺技 {found} / {total}': 'Golpes Especiales descubiertos {found} / {total}',
  '発動：{hint}': 'Orden: {hint}',
  '？？？': '???',
  'ヒント：{teaser}': 'Pista: {teaser}',
  'プレミアム：広告なしでご褒美を受け取れます': 'Premium: recibe recompensas sin anuncios',
  'プレミアム {price}｜広告なしでご褒美がもらえる': 'Premium {price} | Recompensas sin anuncios',
  '詳しく ›': 'Más ›',
  'プレミアム {price}（買い切り）': 'Premium {price} (pago único)',
  '広告を見なくても、ご褒美をすぐ受け取れます。\n・結果画面「戦利品を2倍にする」\n・鍛冶屋「無料で再抽選」\n・力尽きたときの「再開」\n（回数はそのまま。強さは変わりません）':
    'Recibe al instante las recompensas de los anuncios, sin verlos:\n• Resultados: "Doble botín"\n• Herrería: "Tirada gratis"\n• Al caer: "Revivir"\n(Mismos límites diarios. No te hace más fuerte.)',
  購入する: 'Comprar',

  // src/scenes/DummyScene.ts
  // src/scenes/LoadoutScene.ts
  全部: 'Todo',
  閉じる: 'Cerrar',
  あふれた分を売る: 'Vender exceso',
  '安いものから{n}個を売って倉庫に収めます\n（+{gold}G）':
    'Vende los objetos más baratos (×{n}) para que quepan en el Almacén.\n(+{gold}G)',

  // src/scenes/ResultScene.ts
  '力尽きた…': 'Sin fuerzas…',
  '撤退！': '¡Retirada!',
  '時間切れ！': '¡Se acabó el tiempo!',
  ランキングに記録しました: 'Puntuación guardada en la clasificación',
  シェア: 'Compartir',
  '画像を保存しました（文はコピー済み）': 'Imagen guardada (texto copiado)',
  画像を作れませんでした: 'No se pudo crear la imagen',
  '挑戦「{name}」・{region}': 'Desafío "{name}" · {region}',
  'スコア {score}': 'Puntuación {score}',
  '到達 {loop}周目': 'Vuelta {loop} alcanzada',
  ボス撃破: 'Jefes derrotados',
  '発火|stat': 'Cadenas activadas',
  ゴールド: 'Oro',
  一網打尽: 'KO totales',
  '自己ベスト！': '¡Nuevo récord!',
  '★×{n}獲得！': '¡Obtienes ★×{n}!',
  '★獲得！': '¡Obtienes ★!',
  '新しい地域「{region}」が開放された！': '¡Nueva región desbloqueada: {region}!',
  '戦利品 {n}': 'Botín: {n}',
  '自動売却 {n}個 +{gold}G': 'Venta automática ×{n} +{gold}G',
  '消耗品を{n}個 補充': 'Consumibles repuestos ×{n}',
  '挑戦「{name}」': 'Desafío "{name}"',
  'スコア（合計ダメージ） {score}': 'Puntuación (daño total) {score}',
  '自己ベスト {best}（更新！）': 'Récord {best} (¡nuevo!)',
  '自己ベスト {best}': 'Récord {best}',
  エンドレスは装備が出ません: 'En Infinito no cae equipo',
  '自己ベスト {loop}周目・ダメージ {damage}': 'Récord: vuelta {loop} · daño {damage}',
  戦利品なし: 'Sin botín',
  タップで能力を確認: 'Toca un objeto para ver sus estadísticas',
  タップで早送り: 'Toca para acelerar',
  '戦利品を2倍にする（今日あと{n}回）': 'Doble botín (hoy: {n})',
  '▶ 広告を見て戦利品を2倍にする（今日あと{n}回）': '▶ Ver anuncio: Doble botín (hoy: {n})',
  '戦利品 {n}（×2）': 'Botín: {n} (×2)',
  '広告のボーナス +{n}個（自動売却 {sold}個 +{gold}G）':
    'Bono del anuncio +{n} (venta automática ×{sold} +{gold}G)',
  '広告のボーナス +{n}個': 'Bono del anuncio +{n}',
  拠点へ: 'A la Base',
  もう一度: 'Otra vez',
  倉庫があふれています: 'El Almacén está lleno',
  '宝箱から装備をゲット！\n開いたあとにタップすると、能力が見られるよ':
    '¡Conseguiste equipo de los cofres!\nToca un objeto cuando se abra para ver sus estadísticas.',
  '敵を倒すと、宝箱から装備が手に入るよ。\n開いたあとにタップすると、能力が見られる':
    'Derrota enemigos para conseguir equipo de los cofres. Toca un objeto cuando se abra para ver sus estadísticas.',

  // src/scenes/RunScene.ts
  '{n}周目': 'Vuelta {n}',
  'ボス撃破！': '¡Jefe derrotado!',
  // src/scenes/StageSelectScene.ts
  地域を選ぶ: 'Elige una región',
  '出撃！': '¡Vamos!',
  '出撃する地域を選ぶよ。最初は「草原」。\n奥の地域ほど敵は強いけど、\nいい装備が出やすいよ':
    'Elige a dónde ir. Empieza por "Pradera". En las regiones más profundas los enemigos son más duros, pero cae mejor equipo más a menudo.',
  '準備ができたら「出撃！」': 'Cuando quieras, toca "¡Vamos!"',
  '「出撃！」を押して、冒険に出よう！': 'Toca "¡Vamos!" para empezar tu aventura.',
  '敵HP×{hp}〜 攻撃×{atk}〜\n装備・ゴールドは出ない':
    'HP enemigo ×{hp}+  Atq. ×{atk}+\nSin equipo ni oro',
  '敵HP×{hp} 攻撃×{atk}\nレア以上 {pct}%・最高 {top}':
    'HP enemigo ×{hp}  Atq. ×{atk}\nRaro o mejor {pct}% · Hasta {top}',
  '最高{n}周': 'Récord: vuelta {n}',
  記録なし: 'Sin récord',
  '最高{n}周 {stars}': 'Récord: vuelta {n} {stars}',
  '未到達 {stars}': 'Sin récord {stars}',
  '雑魚: {trend}': 'Enemigos: {trend}',
  'ボス: 全地域から毎周ランダム\n最高ダメージ {damage}':
    'Jefes: al azar de todas las regiones en cada vuelta\nDaño récord: {damage}',
  '{n}周目〜': 'Vuelta {n}+',
  '装備とゴールドは出ない。到達周回と与えたダメージで自己ベストを目指す':
    'Sin equipo ni oro. Busca tu récord en vueltas alcanzadas y daño causado.',
  '{note}（ボスはアイコンをタップで特徴）': '{note} (toca el ícono de un jefe para ver sus rasgos)',
  'ボスは出撃ごとに候補から選ばれます（{n}種）。アイコンをタップで特徴':
    'Cada expedición elige sus jefes de esta lista ({n}). Toca un ícono para ver sus rasgos.',
  魔王城で魔王を倒すと開放: 'Se desbloquea al derrotar al Rey Demonio en el Castillo Demoníaco',
  前の地域の3周目のボスを倒すと開放:
    'Se desbloquea al derrotar al jefe de la vuelta 3 de la región anterior',

  // src/ui/achievementToast.ts
  '実績達成！': '¡Logro desbloqueado!',
  '新しい見た目！': '¡Nuevo aspecto!',
  拠点で勇者をタップして着せ替え: 'Toca al héroe en la Base para cambiar su aspecto',

  // src/ui/backpackView.ts
  // src/ui/chestReveal.ts
  '売却|sold': 'Vendido',
  広告: 'Anuncio',

  // src/ui/discovery.ts

  // src/ui/itemInfo.ts
  上: 'Arriba',
  右: 'Derecha',
  下: 'Abajo',
  左: 'Izquierda',
  消耗品: 'Consumible',
  '{rarity}（能力 ×{x}）': '{rarity} (estadísticas ×{x})',
  'なし（末端）': 'Ninguna (fin de la cadena)',
  '付与: {status} → {element}で{combo}': 'Aplica {status} → {combo} con {element}',
  '付与: {status}': 'Aplica {status}',
  '{status}を消費して{combo}（×{x}）': 'Consume el estado {status} → {combo} (×{x})',
  '付け直し {n}回': 'Reforjado ×{n}',
  '売却 {price}G': 'Se vende por {price}G',
  アーティファクト: 'Artefacto',
  防御: 'Defensa',
  攻撃力: 'Ataque',
  '強化込み {n}': 'Con mejoras {n}',
  付与: 'Aplica',
  '濡れ・油・凍結をまとめて': 'Mojado, Aceite y Congelado a la vez',
  '{s}秒': '{s} s',
  '{status}を付ける → {element}の攻撃で{combo}（×{x}）':
    'Aplica {status} → con {element}: {combo} (×{x})',
  '{status}を付ける': 'Aplica {status}',
  '{status}の敵に当てると{combo}（×{x}）': 'Enemigo en estado {status} → {combo} (×{x})',
  ロックする: 'Bloquear',

  // src/ui/itemList.ts
  攻撃: 'Ataque',
  倉庫は空です: 'El Almacén está vacío',
  '★全部': '★Todo',
  '★{rarity}': '★{rarity}',

  // src/ui/kit/chrome.ts
  '出撃 {n}回': 'Expediciones: {n}',
  拠点: 'Base',

  // src/ui/pools.ts
  // src/ui/shareCard.ts
  '{loop}周目に到達': 'Vuelta {loop} alcanzada',
  '最大ダメージ {damage}': 'Daño máx. {damage}',

  // src/ui/tutorial.ts
  '光っているところをタップ（{n}/{total}）': 'Toca lo que brilla ({n}/{total})',
  'タップで次へ（{n}/{total}）': 'Toca para seguir ({n}/{total})',
  'スキップ ›': 'Saltar ›',
  // src/scenes/BaseScene.ts (guides for the storage / smith / upgrade tabs)
  '使わない装備は「まとめて売る」や\n「一括売却」で、ゴールドにできるよ':
    'Convierte en oro el equipo que no uses con "Elegir y vender" o "Venta masiva".',
  '装備をタップすると、能力と\n「売る」などのボタンが出るよ。\n押してみよう':
    'Toca un objeto para ver sus estadísticas y botones como "Vender". ¡Pruébalo!',
  '「{upgrade}」を強化してみよう！\n強化は、ずっと残るよ。\n押してみてね':
    '¡Prueba a mejorar "{upgrade}"!\nLas mejoras son permanentes. ¡Toca el botón!',
  '拾った装備は「倉庫」に入るよ。\n使わない装備は、売ってゴールドにできる。\n「倉庫」を押してね':
    'El equipo que recoges va al "Almacén". Puedes vender el que no uses para conseguir oro. ¡Toca "Almacén"!',
  'ゴールドが貯まったね！\n「強化」で、勇者をずっと強くできるよ。\n「強化」を押してね':
    '¡Ya tienes oro!\nCon "Mejorar" haces a tu héroe más fuerte para siempre. ¡Toca "Mejorar"!',
  'この装備をタップして、選んでみよう': 'Toca este objeto para seleccionarlo.',
  レア順: 'Rareza',
  装備ごと: 'Por equipo',
  黄金ゴブリン: 'Goblin Dorado',
  売れません: 'No se vende',
  'アーティファクトは売れません（1種類につき1つ）':
    'Los artefactos no se pueden vender (uno de cada)',
  '0から遊ぶ（今のセーブは残る）': 'Jugar desde cero (tu partida se queda)',
  元のセーブに戻る: 'Volver a tu partida',
  '0からやり直す': 'Cero otra vez',
  '0のセーブを消して、最初から始めます。元のセーブはそのままです。':
    'Borra la partida desde cero y empieza de nuevo. Tu partida real se queda como está.',
  やり直す: 'Reiniciar',
  '攻撃力 +{v}%': 'Ataque +{v}%',
  '防御値 +{v}%': 'Defensa +{v}%',
  上乗せ: 'Bonificación',
  // Trial 「役」 (debug only)
  '撃破！': '¡Derrotado!',
  '覚醒 最大': 'Despertar MÁX',
  '覚醒 0/1': 'Despertar 0/1',
  これ以上は覚醒できません: 'No se puede despertar más',
  同じ装備がありません: 'No hay copias de este equipo',
  覚醒: 'Despertar',
  '同じ{item}（{rarity}）を{n}つ使います。\n覚醒 +{from} → +{to}（強さ ×{x}）\n使った装備はなくなります':
    'Usa {n} {item} ({rarity}) iguales.\nDespertar +{from} → +{to} (fuerza ×{x})\nEl equipo usado desaparece',
  覚醒する: 'Despertar',
  '覚醒 +{n}': 'Despertar +{n}',
  まとめて覚醒: 'Despertar todo',
  覚醒できる装備がありません: 'No hay equipo que despertar',
  '今の盤面の装備{g}つを、倉庫の同じ装備{n}つで覚醒させます。\n使った装備はなくなります':
    'Despertar {g} equipos de este tablero con {n} copias del almacén.\nEl equipo usado desaparece',
  '{g}つの装備が覚醒': '{g} equipos despertados',
  '+{n}（強さ ×{x}）': '+{n} (fuerza ×{x})',
  '覚醒 +{n}（強さ ×{x}）': 'Despertar +{n} (fuerza ×{x})',
  覚醒した装備は合成に使えません: 'El equipo despertado no se puede usar en la fusión',
  覚醒した装備を売る: 'Vender equipo despertado',
  セットを選ぶ: 'Elegir conjunto',
  ガード: 'Guardia',
  '落ちてくる武器を5つまで選ぶ。空きは×になって落ちてくる':
    'Elige hasta 5 armas que caerán. Los huecos caen como piezas ×',
  '{n} / {max}': '{n} / {max}',
  '出せる必殺技: {list}': 'Técnicas especiales: {list}',
  このセットで出せる必殺技はない: 'Este conjunto no tiene técnica especial',
  'この順番で3回なぞると、3回目が必殺技になる':
    'Traza en este orden tres veces: la tercera es una técnica especial',
  セット: 'Conjunto',
  '同じ武器をなぞって、指を離すと発火': 'Traza la misma arma y suelta para disparar',
  '敵 {n}体目': 'Enemigo {n}',
  '盾 {n}': 'Escudo {n}',
  なぞった順: 'Trazadas',
  'れんさ ×{n}': 'Cadena ×{n}',
  '体験おわり！': '¡Fin de la demo!',
  '借りた伝説の装備は、お返ししたよ\n（体験なので戦利品はなし）':
    'El equipo legendario prestado ya fue devuelto.\n(Era una demo, así que no hay botín.)',
  自分で出撃: '¡Tu turno!',
  'これが、いちばん強い姿の力！\n最大{step}個なぞって、{damage}ダメージ！':
    '¡Ese es el poder de tu forma más fuerte!\n¡Hasta {step} piezas trazadas y {damage} de daño!',
  'ここからは自分の装備で冒険しよう。\n装備とスキルを集めて、いつかこの姿に！\n「自分で出撃」を押してね':
    'A partir de ahora, explora con tu propio equipo. Reúne equipo y habilidades, ¡y algún día serás así de fuerte! Toca "¡Tu turno!".',
  '最初の出撃は、伝説の装備を借りた体験だよ。\nスキルも強化もぜんぶそろった、\nいちばん強い姿で戦ってみよう！':
    'Tu primera expedición es una demo con equipo legendario prestado.\n¡Lucha con tu forma más fuerte, con todas las habilidades y mejoras!',
  '残り時間。0になるか、HPがなくなると終わり': 'Tiempo restante. Se acaba al llegar a 0 o sin HP',
  '再開する（HP全回復・+{sec}秒）': 'Revivir (HP completo, +{sec} s)',
  '▶ 広告を見て再開（HP全回復・+{sec}秒）': '▶ Ver anuncio y revivir (HP completo, +{sec} s)',
  '復活！': '¡Revivido!',
  あきらめる: 'Rendirse',
  '1回のランで1回だけ再開できます': 'Puedes revivir una vez por expedición',
  '敵を倒した余りのダメージは、×{x} になって後ろへ抜ける':
    'El daño que sobra al derrotar a un enemigo pasa a los de detrás con ×{x}',
  前の2体に同じダメージ: 'Los 2 enemigos de delante reciben el mismo daño',
  '後ろの1体にも{pct}%のダメージ': 'El enemigo de detrás también recibe un {pct}% del daño',
  '群れの全員に{pct}%ずつのダメージ': 'Cada enemigo del grupo recibe un {pct}% del daño',
  'この駒は2個分に数え、倍率は1つ先から始まる':
    'Esta pieza cuenta como 2 y su multiplicador empieza un paso más adelante',
  '{n}個以上の発火は ×{long}、それより短いと ×{short}':
    'Activar {n} piezas o más: ×{long}; menos: ×{short}',
  'なぞったあと、敵と時間が{s}秒止まる':
    'Tras trazarla, los enemigos y el tiempo se detienen {s} s',
  'ななめにつないだ駒は ×{x}': 'Piezas unidas en diagonal: ×{x}',
  '与えたダメージの{pct}%だけHPを回復': 'Recupera HP igual al {pct}% del daño infligido',
  'ボスへのダメージ ×{x}': 'Daño a jefes ×{x}',
  '受けたダメージをためて、発火すると前の敵へ返す':
    'Acumula el daño recibido y lo devuelve al enemigo de delante al activarse',
  'セットにあると、勝手に発火するたびにダメージ +{pct}%（最大 +{max}%）':
    'En tu conjunto: daño +{pct}% por cada activación automática (máx. +{max}%)',
  '発火から{s}秒、盾が攻撃を受けても減らない':
    'Durante {s} s tras activarse, el escudo no baja al recibir ataques',
  '最大なぞり {step}個・最大ダメージ {damage}': 'Trazo máx. {step} · Daño máx. {damage}',
  '・同じ装備・同じレアリティを3つ集めると、鍛冶屋の「合成」（倉庫の詳細カードからも）で1つ上のレアリティを狙えます。成功率はコモン→レア80%（20G）、レア→エピック50%（100G）、エピック→レジェンド25%（500G）。失敗すると、材料と同じレアリティのランダムな装備が1つ手に入ります。矢印の向きは新しく決まります。':
    '• Junta 3 del mismo objeto con la misma rareza y usa "Fusionar" en la Herrería (o en su ficha de detalles del Almacén) para intentar subir de rareza. Probabilidad de éxito: Común→Raro 80% (20G), Raro→Épico 50% (100G), Épico→Legendario 25% (500G). Si falla, recibes 1 objeto aleatorio de la misma rareza. La dirección de las flechas se sortea de nuevo.',
  最大なぞり: 'Trazo máx.',
  '装備中・ロック中・アーティファクトは売りません':
    'No se venden objetos equipados ni bloqueados, ni Artefactos',
  'ここは倉庫。セットに入れていない\n装備と消耗品が入っているよ':
    'Este es el Almacén. Aquí se guardan el equipo que no está en tu conjunto y los consumibles.',
  '矢印の数は変わらず、方向だけが変わります': 'El número de flechas no cambia; solo su dirección',
  'ゴールドが貯まったね！\n「鍛冶屋」で、装備の矢印の向きを\n変えられるよ。「鍛冶屋」を押してね':
    '¡Ya tienes oro!\nEn la "Herrería" puedes cambiar la dirección de las flechas de un objeto. ¡Toca "Herrería"!',
  '鍛冶屋では、装備の矢印の向きを変えたり、\n同じ装備を3つ集めて「合成」して\n上のレアリティを狙えるよ':
    'En la Herrería puedes cambiar la dirección de las flechas de un objeto, o usar "Fusionar" con 3 objetos iguales para intentar subir de rareza.',
  '「再抽選」は、矢印の向きがランダムに。\n「指定」は、好きな向きを選べるよ':
    '"Nueva tirada" cambia las flechas a direcciones al azar.\nCon "A medida" eliges tú las direcciones.',
  '使える数: {n}つ（装備中・ロック中は除く）':
    'Disponibles: ×{n} (sin contar equipados ni bloqueados)',
  '失敗すると{rarity}のランダムな装備が1つ（矢印の向きは新しく）':
    'Si falla: 1 objeto {rarity} aleatorio (con nuevas direcciones de flechas)',
  '強化とスキルは使わず、勇者は最初の強さ。なぞり方の腕が勝負です。':
    'Sin mejoras ni habilidades: el héroe tiene su fuerza inicial. Todo depende de cómo traces.',
  '拾った装備は、拠点の「セット」に\n入れると盤面に落ちてくるよ':
    'Mete el equipo que encontraste en el "Conjunto" de la Base y caerá al tablero.',
  '装備を拾ったら、拠点の「セット」に\n入れると盤面に落ちてくるよ':
    'Cuando encuentres equipo, mételo en el "Conjunto" de la Base y caerá al tablero.',
  'アーティファクト（能力 ×{x}・矢印の数は固定）': 'Artefacto (estadísticas ×{x}, flechas fijas)',
  '矢印: {dirs}': 'Flechas: {dirs}',
  '最大なぞり {step}個': 'Trazo máx. {step}',
  'レアリティは{rarity}まで': 'Rareza máxima: {rarity}',
  'セットは{n}種類まで': 'Conjunto: máximo {n} tipos',
  '強化・スキル・レリックは使わない（勇者は最初の強さ）':
    'Sin mejoras, habilidades ni reliquias (héroe con su fuerza inicial)',
  '・戦闘では、セットに入れた武器が盤面に落ちてきます。同じ武器を指でなぞってつなぎ、離すと発火します。となり同士なら、ななめにもつながります。':
    '• En combate, las armas de tu conjunto caen al tablero. Traza con el dedo las armas iguales para unirlas y suelta para activarlas. Las piezas vecinas también se unen en diagonal.',
  '・敵はこちらを待たずに、自分の間合いで攻撃してきます。発火の演出の間だけ、敵も残り時間も止まります。':
    '• Los enemigos no te esperan: atacan a su propio ritmo. Los enemigos y el tiempo restante solo se detienen mientras dura la animación de una activación.',
  '・発火した駒は消えて、上から新しい駒が落ちてきます。落ちた先で同じ武器が4つ以上かたまると、勝手に発火します。':
    '• Las piezas activadas desaparecen y caen piezas nuevas desde arriba. Si al caer se juntan 4 o más armas iguales, se activan solas.',
  '・セットは5枠。同じ種類は1つだけ入れられます。空いた枠は×の駒になって落ちてきます（となりで発火すると消えます）。':
    '• El conjunto tiene 5 huecos. Solo cabe una de cada tipo. Los huecos vacíos caen como piezas × (desaparecen cuando se activa una pieza de al lado).',
  '・駒1つのダメージは、その武器の攻撃力（レアリティ・覚醒・上乗せ込み）。なぞった順に1つごとに×1.2ずつ強くなるので、長くつなぐほど大きくなります。':
    '• El daño de una pieza es el Ataque de su arma (con rareza, despertar y bonificación). En el orden del trazo, cada pieza es ×1.2 más fuerte, así que cuanto más larga la cadena, mayor el daño.',
  '・発火した駒の矢印の先にある駒は強化されます（属性の武器は追加ダメージ、物理と打撃は威力、防具は盾）。強化された駒をなぞると、そのぶん上乗せされます。':
    '• Una pieza activada potencia las piezas a las que apuntan sus flechas (armas elementales: daño extra; Físico y Contundente: potencia; armadura: escudo). Al trazar una pieza potenciada, se suma ese extra.',
  '・防具をなぞると盾になり、敵の攻撃を先に受け止めます。盾は最大HPの半分までためられます。':
    '• Trazar armadura te da escudo, que recibe primero los ataques enemigos. Puedes acumular escudo hasta la mitad de tu HP máximo.',
  '・状態異常は1回の発火で1回。敵に残った状態に合う属性で発火するとコンボ（感電・爆発・粉砕・浄化・封印）になり、大きなダメージが出ます。':
    '• Los estados se aplican una vez por activación. Si activas con el elemento que encaja con el estado que le queda al enemigo, haces un combo (Descarga, Explosión, Destrozo, Purificación, Sello) con mucho daño.',
  '・群れを1回の発火でまとめて倒すと残り時間が+1.5秒、ボスを倒すと+8秒のびます。余ったダメージは、同じ群れの後ろの敵へ抜けます。':
    '• Si derrotas a todo un grupo con una sola activación, ganas +1.5 s de tiempo; si derrotas a un jefe, +8 s. El daño sobrante pasa a los enemigos de detrás del mismo grupo.',
  '必殺技・レリック・スキル': 'Técnicas especiales, reliquias y habilidades',
  '・決まった武器を、決まった順番で3回なぞると、3回目が必殺技（ダメージ×2.5）になります。出せる必殺技は「セット」の画面と図鑑で確かめられます。':
    '• Si trazas ciertas armas en cierto orden tres veces, la tercera es una técnica especial (daño ×2.5). Puedes ver tus técnicas especiales en la pantalla "Conjunto" y en el Compendio.',
  '・ボスを倒すたびに、レリックを3つから1つ選べます。レリックは「こうなぞると効く」という条件つきで、その出撃の間だけ続きます。':
    '• Cada vez que derrotas a un jefe, eliges 1 de 3 reliquias. Cada reliquia tiene una condición ("funciona si trazas así") y dura solo esa expedición.',
  '・ボスを倒すたびにスキルポイントが1つ手に入ります。地域選択の「スキル」で、中心から外へ広がる網の節を覚えられます。つながった節だけ覚えられ、振り直しは無料です。':
    '• Cada jefe derrotado te da 1 punto de habilidad. En "Habilidades", en la selección de región, puedes aprender nodos de una red que se extiende del centro hacia fuera. Solo se aprenden los nodos conectados, y reiniciar es gratis.',
  '・広告を見ると、ご褒美がもらえます：結果画面で「戦利品を2倍にする」（1日3回、同じ数だけ抽選し直してもう1セット）、鍛冶屋で「無料で再抽選」（1日3回）。':
    '• Al ver un anuncio recibes una recompensa: "Doble botín" en los resultados (3 al día; se sortea otra tanda con la misma cantidad) y "Tirada gratis" en la Herrería (3 al día).',
  '・鍛冶屋では矢印の向きを付け直せます（数は変わりません）。レアリティが高いほど料金も上がります。':
    '• En la Herrería puedes cambiar la dirección de las flechas (el número no cambia). Cuanto mayor la rareza, mayor el precio.',
  '戦闘で落ちてくる武器は「セット」で選ぶよ。\n拾った装備もここで入れられる。\n「セット」を押してね':
    'Las armas que caen en combate se eligen en "Conjunto". Aquí también metes el equipo que recojas. ¡Toca "Conjunto"!',
  'セットは、制限に合う装備から自動で組まれます':
    'El conjunto se arma solo con equipo que cumple las reglas',
  '3回目のなぞりがダメージ×2.5': 'El tercer trazo: daño ×2.5',
  'スキルポイント +{n}': 'Puntos de habilidad +{n}',
  '同じ武器を指でなぞって、離すと発火！\nとなり同士なら、ななめにもつながるよ。\n長くつなぐほど強い':
    'Traza armas iguales con el dedo y suelta para activarlas. Las vecinas también se unen en diagonal. ¡Más larga, más fuerte!',
  '敵はこちらを待たずに攻撃してくる。\n盾の武器をなぞると、盾で受けられるよ':
    'Los enemigos atacan sin esperarte.\nTraza armas de escudo para parar sus golpes',
  '残り時間。0になるか、HPがなくなると終わり。\n拾った装備は持ち帰れるよ':
    'Tiempo restante. Se acaba al llegar a 0 o sin HP.\nTe llevas el equipo que recojas',
  '消耗品 {n} / {max}': 'Consumibles {n} / {max}',
  'ここで「セット」を選ぶよ。\n選んだ武器が、戦闘で上から落ちてくる。\n空いた枠は×になるから、5つ選ぼう':
    'Aquí eliges tu "Conjunto".\nLas armas elegidas caen desde arriba en combate.\nLos huecos vacíos son ×: ¡elige 5!',
  '攻撃力 {atk}（{element}）': 'Ataque {atk} ({element})',
  'なぞると盾 +{n}': 'Al trazar: escudo +{n}',
  矢印: 'Flechas',
  なぞり: 'Trazo',
  'つなげるほど1つごとに ×{x}': 'Por cada pieza unida: ×{x}',
  '{s}秒間、与えたダメージの{pct}%を毎秒':
    'Durante {s} s, el {pct}% del daño infligido cada segundo',
  盾: 'Escudo',
  なぞった数だけ加算: 'Se suma por cada pieza trazada',
  '発火すると、矢印の先の駒を強化する':
    'Al activarse, potencia las piezas a las que apuntan las flechas',
  撤退: 'Retirada',
  決定: 'Aceptar',
  '動かして見わたす。タップで中身を見る': 'Arrastra para explorar. Toca un nodo para leerlo',
  覚えている: 'Aprendida',
  つながっていない: 'Sin conexión',
  スキル: 'Habilidades',
  'スキルポイント {n}': 'Puntos de habilidad {n}',
  '覚える（{n}ポイント）': 'Aprender ({n} pt)',
  'ボスを倒すたびに1ポイント。次の出撃から効く':
    '1 punto por jefe vencido. Se aplica desde la próxima salida',
  振り直す: 'Reiniciar',
  'あと{n}体': '+{n} más',
  '効かない！': '¡Sin efecto!',
  なぞりの最後の駒が2回発火する: 'La última pieza del trazo se activa dos veces',
  '{n}つ以上なぞるとダメージ ×{v}': 'Traza {n}+ piezas: daño ×{v}',
  '斜めにつないだ駒のダメージ ×{v}': 'Piezas unidas en diagonal: daño ×{v}',
  '勝手に発火するたびに盾 +{v}': 'Cada activación automática: escudo +{v}',
  '{n}つ以上なぞると、与えたダメージの{v}%を回復':
    'Traza {n}+ piezas: cura el {v}% del daño infligido',
  レリックを選ぶ: 'Elige una reliquia',
  レリック: 'Reliquias',
  見送る: 'Pasar',
};
