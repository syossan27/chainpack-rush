// Indonesian: screens and messages. Key: Japanese source string → value: translation
// (keep {placeholders} and the meaning of any '|context' key)
import type { Dict } from '../types';

export const UI: Dict = {
  // src/core/challenge.ts
  アーティファクトは使えない: 'Artefak dilarang',
  '攻撃装備は {elements} だけ': 'Perlengkapan serang: hanya {elements}',
  '・|sep': ', ',
  防具は使えない: 'Pelindung dilarang',
  'アーティファクト（{item}）は使えない': 'Artefak dilarang ({item})',
  '{rarity}より上の装備（{item}）がある': 'Ada perlengkapan di atas {rarity} ({item})',
  '使えない属性の装備（{item}）がある': 'Ada perlengkapan dengan elemen terlarang ({item})',
  '使えない種類の装備（{item}）がある': 'Ada perlengkapan dengan jenis terlarang ({item})',
  // src/core/cosmetics.ts
  蒼のマント: 'Jubah Biru',
  白銀の鎧: 'Zirah Perak',
  黄金の鎧: 'Zirah Emas',
  ちびドラゴン: 'Naga Cilik',
  銅のメダル: 'Medali Perunggu',
  銀の王冠: 'Mahkota Perak',
  金の王冠: 'Mahkota Emas',
  若葉の印: 'Tanda Daun Muda',
  コウモリの翼: 'Sayap Kelelawar',
  騎士の旗: 'Panji Ksatria',
  炎の羽飾り: 'Hiasan Bulu Api',
  氷の結晶: 'Kristal Es',
  魔王の翼: 'Sayap Raja Iblis',
  星の輪: 'Lingkaran Bintang',

  // src/core/cosmeticRewards.ts
  '{region}で★{stars}（{loop}周目のボスを倒す）':
    '★{stars} di {region} (kalahkan Bos Putaran {loop})',
  'エンドレスで{n}周目に着く': 'Capai putaran {n} di mode Tanpa Batas',

  // src/core/diagnose.ts

  // src/core/economy.ts
  見つかりません: 'Tidak ditemukan',
  消耗品は合成できません: 'Item sekali pakai tak bisa difusi',
  これ以上のレアリティはありません: 'Sudah di kelangkaan tertinggi',
  '装備中は合成に使えません（外してから）': 'Item yang sedang dipakai tak bisa difusi (lepas dulu)',
  ロック中は合成に使えません: 'Item terkunci tak bisa difusi',
  '同じ装備があと{n}つ必要': 'Butuh {n} lagi item yang sama',
  '{cost}G 必要': 'Butuh {cost}G',

  // src/core/presets.ts

  // src/core/ranking.ts
  '挑戦 第{n}回': 'Tantangan #{n}',
  'エンドレス {month}': 'Tanpa Batas {month}',
  '上位1%': '1% Teratas',
  '上位10%': '10% Teratas',
  '上位50%': '50% Teratas',
  参加: 'Peserta',
  '{season} {title}': '{season} {title}',

  // src/core/shareText.ts
  '挑戦「{name}」でスコア {score}！': 'Skor {score} di Tantangan "{name}"!',
  'エンドレスで{loop}周目に到達！': 'Mencapai Putaran {loop} di mode Tanpa Batas!',
  '{region}で{loop}周目に到達！': 'Mencapai Putaran {loop} di {region}!',
  // src/platform/monetization.ts
  '広告（テスト表示）': 'Iklan (tes)',
  本番ではここに動画広告が流れます: 'Di game asli, iklan video diputar di sini',

  // src/scenes/BaseScene.ts
  基本: 'Dasar',
  ダメージの決まり方: 'Cara Damage Dihitung',
  必殺技: 'Jurus Spesial',
  地域と敵: 'Wilayah & Musuh',
  '・草原 → 洞窟 → 城壁の順に敵が一気に強くなり、そのぶんレアな装備が出やすくなります。3周目のボスを倒すと次の地域が開きます。':
    '• Musuh jauh lebih kuat dari Padang Rumput → Gua → Benteng, tapi perlengkapan langka juga lebih sering jatuh. Kalahkan bos putaran 3 untuk membuka wilayah berikutnya.',
  '・群れとボスは出撃ごとに変わります。精鋭（硬い・速い・金ぴか）が混ざることも。金ぴかは必ずレア以上を2個落とします。':
    '• Kawanan dan bos berganti tiap ekspedisi. Musuh elit (Tangguh, Gesit, Keemasan) bisa muncul. Elit Keemasan selalu menjatuhkan 2 item Langka ke atas.',
  '・アーティファクトはごくまれに出る特別な装備です。':
    '• Artefak adalah perlengkapan spesial yang sangat jarang jatuh.',
  ご褒美とプレミアム: 'Hadiah & Premium',
  '・プレミアム（{price}、買い切り）なら、広告を見なくても同じご褒美を受け取れます。設定から買えます。':
    '• Dengan Premium ({price}, sekali beli), kamu dapat hadiah yang sama tanpa menonton iklan. Beli di Pengaturan.',
  '倉庫・鍛冶屋・合成': 'Gudang, Pandai Besi & Fusi',
  '・消耗品枠は、入れた消耗品を覚えています。ランで使い切ったら、倉庫に同じものがあれば自動で入れ直します（ないときは枠にうすく「自動」と出て、手に入ったら入ります）。手で外すと覚えるのをやめます。':
    '• Slot item sekali pakai mengingat isinya. Saat item itu habis dalam ekspedisi, item yang sama diisi ulang otomatis dari Gudang (kalau tidak punya, slot menampilkan "Auto" samar dan terisi begitu kamu mendapatkannya). Lepas secara manual untuk menghentikannya.',
  '・倉庫の「自動売却」で、ラン後に戦利品から決まったレアリティ以下を自動で売れます。':
    '• Dengan "Jual Otomatis" di Gudang, jarahan dengan kelangkaan pilihanmu ke bawah otomatis terjual setelah tiap ekspedisi.',
  '・倉庫があふれると出撃できません。「一括売却」「まとめて売る」で整理しましょう。大事な装備は詳細カードでロックすると売れなくなります。':
    '• Kamu tak bisa berangkat saat Gudang penuh. Kosongkan dengan "Jual Massal" atau "Pilih & Jual". Kunci perlengkapan penting di kartu detailnya agar tidak bisa dijual.',
  設定: 'Pengaturan',
  ヘルプ: 'Bantuan',
  ランキング: 'Peringkat',
  挑戦: 'Tantangan',
  倉庫: 'Gudang',
  鍛冶屋: 'Pandai Besi',
  図鑑: 'Ensiklopedia',
  出撃: 'Berangkat!',
  '倉庫があふれています。売却するまで出撃できません':
    'Gudang penuh. Jual beberapa item agar bisa berangkat.',
  冒険の記録: 'Catatan Petualangan',
  '出撃|stat': 'Ekspedisi',
  '{n}回': '{n}',
  最大ダメージ: 'Damage Maks',
  開放した地域: 'Wilayah Terbuka',
  '{region} {n}周': '{region} Putaran {n}',
  '最高到達: {list}': 'Terbaik: {list}',
  '　|sep': '  ·  ',
  まだありません: 'Belum ada',
  ロック中: 'Terkunci',
  '売る {price}G': 'Jual {price}G',
  売る: 'Jual',
  アーティファクトを売る: 'Jual Artefak',
  '{item}を{price}Gで売ります': 'Jual {item} seharga {price}G?',
  ロック中の装備は売れません: 'Perlengkapan terkunci tak bisa dijual',
  '売るものをタップで選ぶ（もう一度で外す・長押しで詳細）':
    'Ketuk item untuk memilih (ketuk lagi untuk batal, tahan untuk detail)',
  '自動売却：オフ': 'Jual Otomatis: Mati',
  '自動売却：{rarity}': 'Jual Otomatis: {rarity}',
  '自動売却：{rarity}以下': 'Jual Otomatis: {rarity} ke bawah',
  '{n}個を売ります（+{gold}G）': 'Item yang dijual: {n} (+{gold}G)',
  '{n}個を売る +{gold}G': 'Jual ×{n} +{gold}G',
  選んで売る: 'Pilih Item',
  やめる: 'Batal',
  まとめて売る: 'Pilih & Jual',
  '{rarity}  {n}個 +{gold}G': '{rarity}  ×{n} +{gold}G',
  '{rarity}以下  {n}個 +{gold}G': '{rarity} ke bawah  ×{n} +{gold}G',
  '{rarity}を一括売却': 'Jual Massal: {rarity}',
  '{rarity}以下を一括売却': 'Jual Massal: {rarity} ke bawah',
  '消耗品  {n}個 +{gold}G': 'Item Sekali Pakai  ×{n} +{gold}G',
  消耗品を一括売却: 'Jual Massal: Item Sekali Pakai',
  '✦付きは残す：オン': 'Simpan Item ✦: Nyala',
  '✦付きは残す：オフ': 'Simpan Item ✦: Mati',
  一括売却: 'Jual Massal',
  向きの付け直し: 'Tempa Ulang',
  合成: 'Fusi',
  この装備は向きを付け直せません: 'Item ini tak bisa ditempa ulang',
  装備中: 'Dipakai',
  付け直す装備を選んでください: 'Pilih item untuk ditempa ulang',
  '付け直し {n}回（毎回 料金×1.5）': 'Ditempa ulang ×{n} (biaya ×1.5 tiap kali)',
  '再抽選 {gold}G': 'Acak Ulang {gold}G',
  ゴールドが足りません: 'Emas tidak cukup',
  '無料で再抽選（今日あと{n}回）': 'Acak Ulang Gratis (sisa {n} hari ini)',
  '▶ 広告を見て無料で再抽選（今日あと{n}回）':
    '▶ Tonton Iklan: Acak Ulang Gratis (sisa {n} hari ini)',
  '指定: {n}方向を選ぶ': 'Atur: pilih jalur ({n})',
  '指定 {gold}G': 'Atur {gold}G',
  '方向を{n}つ選んでください': 'Pilih arah jalur ({n})',
  強化: 'Tingkatkan',
  '最大HP {hp}': 'HP Maks {hp}',
  '攻撃倍率 ×{mult}': 'Pengganda Serangan ×{mult}',
  '出撃 {sec}秒（延長込みの上限 {max}秒）':
    'Waktu Ekspedisi {sec} dtk (maks. {max} dtk dengan tambahan)',
  '出撃 {sec}秒': 'Waktu Ekspedisi {sec} dtk',
  '{n}枠': '{n} slot',
  '{n}個': 'Kapasitas {n}',
  最大: 'MAKS',
  切替: 'Ubah',
  音量: 'Volume',
  ゲームスピード: 'Kecepatan Game',
  '検証用。×2 なら30秒のランが15秒で終わります':
    'Untuk pengujian. Di ×2, ekspedisi 30 detik selesai dalam 15 detik.',
  'プレミアム（購入済み）': 'Premium (Dimiliki)',
  'プレミアム {price}': 'Premium {price}',
  広告なしでご褒美を受け取れます: 'Dapat hadiah tanpa iklan',
  'プレミアムになりました！': 'Kamu sekarang Premium!',
  購入を復元: 'Pulihkan Pembelian',
  購入を復元しました: 'Pembelian dipulihkan',
  復元できる購入はありません: 'Tidak ada pembelian untuk dipulihkan',
  '遊び方・強くなるコツ': 'Cara Main & Tips',
  案内をもう一度: 'Ulangi Tutorial',
  '各画面で、案内がもう一度出ます': 'Tutorial di tiap layar akan muncul lagi',
  振動: 'Getaran',
  '画面揺れ・光': 'Guncangan & Kilatan Layar',
  消耗品ボタンの位置: 'Sisi Tombol Item',
  デバッグ機能: 'Mode Debug',
  着せ替えの見た目をすべて試せます: 'Kamu bisa mencoba semua tampilan di Lemari',
  言語: 'Bahasa',
  '{auto}（{lang}）': '{auto} ({lang})',
  自動: 'Otomatis',
  端末の言語: 'bahasa perangkat',
  'オフ（売らない）': 'Mati (tidak dijual)',
  コモンを売る: 'Jual Biasa',
  レア以下を売る: 'Jual Langka ke bawah',
  エピック以下を売る: 'Jual Epik ke bawah',
  自動売却: 'Jual Otomatis',
  'ラン後に戦利品から売ります。消耗品・アーティファクトは売りません':
    'Menjual dari jarahanmu setelah tiap ekspedisi. Item sekali pakai dan Artefak tidak akan dijual.',
  'ようこそ！\n落ちてくる武器をなぞって、敵と戦うゲームだよ。\nまずは「出撃」を押してみよう！':
    'Selamat datang!\nTelusuri senjata yang jatuh untuk melawan musuh. Pertama, coba ketuk "Berangkat!"',
  '合成 {gold}G': 'Fusi {gold}G',
  '合成 {have}/3': 'Fusi {have}/3',
  '{item}（{rarity}）を3つ使って、{target}の{to}を狙います（{gold}G）。\n成功率は{rate}%。失敗すると{rarity}のランダムな装備が1つ手に入ります':
    'Pakai 3 × {item} ({rarity}) untuk mengincar {target} {to} ({gold}G).\nPeluang berhasil: {rate}%. Kalau gagal, kamu dapat 1 item {rarity} acak.',
  '{item}（{rarity}）を3つ使って、{to}を狙います（{gold}G）。\n成功率は{rate}%。失敗すると{rarity}のランダムな装備が1つ手に入ります':
    'Pakai 3 × {item} ({rarity}) untuk mengincar {to} ({gold}G).\nPeluang berhasil: {rate}%. Kalau gagal, kamu dapat 1 item {rarity} acak.',
  合成する: 'Fusi',
  ロック: 'Terkunci',
  '{n}つ': '×{n}',
  合成する装備を選んでください: 'Pilih item untuk difusi',
  '同じ装備・同じレアリティを3つで、1つ上のレアリティに':
    '3 item yang sama dengan kelangkaan sama → naik 1 kelangkaan',
  '「○つ」の印は、3つ以上揃っている装備です': 'Tanda "×○" berarti kamu punya 3 atau lebih item itu',
  '{rarity} ×3 → {target}の{to} ×1': '{rarity} ×3 → {target} {to} ×1',
  '{rarity} ×3 → {to} ×1': '{rarity} ×3 → {to} ×1',
  '成功率 {rate}%': 'Peluang berhasil {rate}%',
  '合成する {gold}G': 'Fusi {gold}G',
  合成できません: 'Tak Bisa Fusi',
  '合成中…': 'Sedang fusi…',
  タップで閉じる: 'Ketuk untuk menutup',
  '合成成功！': 'Berhasil!',
  '失敗…': 'Gagal…',
  実績: 'Pencapaian',
  '2週替わりの挑戦': 'Tantangan 2 Mingguan',
  'エンドレス（月ごと）': 'Tanpa Batas (Bulanan)',
  挑戦はまだ始まっていません: 'Tantangan belum dimulai',
  '（初めて記録を送るときに決まります）': '(ditentukan saat pertama kali mengirim skor)',
  'あなたの名前: {name}': 'Namamu: {name}',
  変える: 'Ubah',
  つながりませんでした: 'Gagal terhubung',
  'シーズンの終わりに: 上位1% {top1}G＋称号 / 上位10% {top10}G＋称号 / 上位50% {top50}G＋称号 / 参加 {joined}G':
    'Di akhir musim: 1% Teratas {top1}G + gelar / 10% Teratas {top10}G + gelar / 50% Teratas {top50}G + gelar / Peserta {joined}G',
  'ランキングは、サーバーの準備ができたら開きます': 'Peringkat dibuka setelah server siap',
  '挑戦が始まったら、ここに順位が出ます': 'Peringkat akan muncul di sini setelah Tantangan dimulai',
  '読み込み中…': 'Memuat…',
  'あなた: {rank}位 / {total}人（上位{pct}%）': 'Kamu: #{rank} dari {total} ({pct}% teratas)',
  'まだ記録がありません（参加 {total}人）': 'Belum ada skor (pemain: {total})',
  '{loop}周・{damage}': 'Putaran {loop} · {damage}',
  まだ誰も記録していません: 'Belum ada skor',
  '{season}: {rank}位 / {total}人（{band}）  +{gold}G':
    '{season}: #{rank} dari {total} ({band})  +{gold}G',
  '新しい装飾品: {list}': 'Kosmetik baru: {list}',
  ランキングの報酬: 'Hadiah Peringkat',
  受け取る: 'Klaim',
  戻る: 'Kembali',
  冒険者: 'Petualang',
  いつもの色: 'Bawaan',
  ペット: 'Peliharaan',
  なし: 'Tidak ada',
  使用中: 'Digunakan',
  '{band}でもらえる': 'Hadiah {band}',
  着せ替え: 'Lemari',
  '冒険や挑戦でもらえる、見た目だけの装飾品':
    'Tampilan dari petualangan dan Tantangan. Hanya mengubah penampilan.',
  勇者: 'Pahlawan',
  頭: 'Kepala',
  背中: 'Punggung',
  名前の飾り: 'Hiasan Nama',
  '舞台: {region}': 'Lokasi: {region}',
  '・{rule}': '• {rule}',
  'リリースから2週間後に開放！': 'Dibuka 2 minggu setelah rilis!',
  '開放まで あと{n}日': 'Dibuka dalam {n} hari',
  '2週間ごとに、地域と制限が入れ替わります。': 'Setiap 2 minggu, wilayah dan aturannya berganti.',
  '全員が同じ敵の並びに、自分の装備で挑み、合計ダメージを競います。':
    'Semua pemain menghadapi musuh yang sama dengan perlengkapan masing-masing dan bersaing dalam total damage.',
  '装備とゴールドは出ません。': 'Tak ada perlengkapan atau emas yang jatuh.',
  '残り {days}日{hours}時間': 'Sisa {days} hari {hours} jam',
  '自己ベスト {score}': 'Terbaik: {score}',
  まだ挑戦していません: 'Belum dicoba',
  挑戦する: 'Mulai!',
  '達成 {done} / {total}': 'Selesai {done} / {total}',
  達成: 'Selesai',
  '見つけた必殺技 {found} / {total}': 'Jurus Spesial ditemukan {found} / {total}',
  '発動：{hint}': 'Urutan: {hint}',
  '？？？': '???',
  'ヒント：{teaser}': 'Petunjuk: {teaser}',
  'プレミアム：広告なしでご褒美を受け取れます': 'Premium: dapat hadiah tanpa iklan',
  'プレミアム {price}｜広告なしでご褒美がもらえる': 'Premium {price} | Hadiah tanpa iklan',
  '詳しく ›': 'Detail ›',
  'プレミアム {price}（買い切り）': 'Premium {price} (sekali beli)',
  '広告を見なくても、ご褒美をすぐ受け取れます。\n・結果画面「戦利品を2倍にする」\n・鍛冶屋「無料で再抽選」\n・力尽きたときの「再開」\n（回数はそのまま。強さは変わりません）':
    'Dapatkan hadiah iklan langsung, tanpa menonton iklan:\n• Hasil: "Gandakan Jarahan"\n• Pandai Besi: "Acak Ulang Gratis"\n• Saat tumbang: "Bangkit"\n(Batas harian tetap sama. Tidak membuatmu lebih kuat.)',
  購入する: 'Beli',

  // src/scenes/DummyScene.ts
  // src/scenes/LoadoutScene.ts
  全部: 'Semua',
  閉じる: 'Tutup',
  あふれた分を売る: 'Jual Kelebihan',
  '安いものから{n}個を売って倉庫に収めます\n（+{gold}G）':
    'Jual item termurah (×{n}) agar muat di Gudang.\n(+{gold}G)',

  // src/scenes/ResultScene.ts
  '力尽きた…': 'Tumbang…',
  '撤退！': 'Mundur!',
  '時間切れ！': 'Waktu habis!',
  ランキングに記録しました: 'Skor tersimpan di Peringkat',
  シェア: 'Bagikan',
  '画像を保存しました（文はコピー済み）': 'Gambar disimpan (teks disalin)',
  画像を作れませんでした: 'Gagal membuat gambar',
  '挑戦「{name}」・{region}': 'Tantangan "{name}" · {region}',
  'スコア {score}': 'Skor {score}',
  '到達 {loop}周目': 'Mencapai Putaran {loop}',
  ボス撃破: 'Bos Dikalahkan',
  '発火|stat': 'Rantai Dipicu',
  ゴールド: 'Emas',
  一網打尽: 'Sapu Bersih',
  '自己ベスト！': 'Rekor Baru!',
  '★×{n}獲得！': 'Dapat ★×{n}!',
  '★獲得！': 'Dapat ★!',
  '新しい地域「{region}」が開放された！': 'Wilayah baru terbuka: {region}!',
  '戦利品 {n}': 'Jarahan: {n}',
  '自動売却 {n}個 +{gold}G': 'Terjual otomatis ×{n} +{gold}G',
  '消耗品を{n}個 補充': 'Item sekali pakai diisi ulang ×{n}',
  '挑戦「{name}」': 'Tantangan "{name}"',
  'スコア（合計ダメージ） {score}': 'Skor (total damage) {score}',
  '自己ベスト {best}（更新！）': 'Terbaik {best} (baru!)',
  '自己ベスト {best}': 'Terbaik {best}',
  エンドレスは装備が出ません: 'Mode Tanpa Batas tidak menjatuhkan perlengkapan',
  '自己ベスト {loop}周目・ダメージ {damage}': 'Terbaik: Putaran {loop} · Damage {damage}',
  戦利品なし: 'Tak ada jarahan',
  タップで能力を確認: 'Ketuk item untuk melihat statistiknya',
  タップで早送り: 'Ketuk untuk mempercepat',
  '戦利品を2倍にする（今日あと{n}回）': 'Gandakan Jarahan (sisa {n} hari ini)',
  '▶ 広告を見て戦利品を2倍にする（今日あと{n}回）':
    '▶ Tonton Iklan: Gandakan Jarahan (sisa {n} hari ini)',
  '戦利品 {n}（×2）': 'Jarahan: {n} (×2)',
  '広告のボーナス +{n}個（自動売却 {sold}個 +{gold}G）':
    'Bonus iklan +{n} (terjual otomatis ×{sold} +{gold}G)',
  '広告のボーナス +{n}個': 'Bonus iklan +{n}',
  拠点へ: 'Ke Markas',
  もう一度: 'Main Lagi',
  倉庫があふれています: 'Gudang penuh',
  '宝箱から装備をゲット！\n開いたあとにタップすると、能力が見られるよ':
    'Dapat perlengkapan dari peti!\nKetuk item setelah peti terbuka untuk melihat statistiknya.',
  '敵を倒すと、宝箱から装備が手に入るよ。\n開いたあとにタップすると、能力が見られる':
    'Kalahkan musuh untuk dapat perlengkapan dari peti. Ketuk item setelah peti terbuka untuk melihat statistiknya.',

  // src/scenes/RunScene.ts
  '{n}周目': 'Putaran {n}',
  'ボス撃破！': 'Bos Tumbang!',
  // src/scenes/StageSelectScene.ts
  地域を選ぶ: 'Pilih Wilayah',
  '出撃！': 'Berangkat!',
  '出撃する地域を選ぶよ。最初は「草原」。\n奥の地域ほど敵は強いけど、\nいい装備が出やすいよ':
    'Pilih tujuanmu. Mulai dari "Padang Rumput". Makin dalam wilayahnya, makin kuat musuhnya, tapi perlengkapan bagus juga lebih sering jatuh.',
  '準備ができたら「出撃！」': 'Kalau sudah siap, ketuk "Berangkat!"',
  '「出撃！」を押して、冒険に出よう！': 'Ketuk "Berangkat!" untuk memulai petualanganmu!',
  '敵HP×{hp}〜 攻撃×{atk}〜\n装備・ゴールドは出ない':
    'HP Musuh ×{hp}+  Serangan ×{atk}+\nTanpa perlengkapan/emas',
  '敵HP×{hp} 攻撃×{atk}\nレア以上 {pct}%・最高 {top}':
    'HP Musuh ×{hp}  Serangan ×{atk}\nLangka ke atas {pct}% · Hingga {top}',
  '最高{n}周': 'Terbaik: Putaran {n}',
  記録なし: 'Belum ada rekor',
  '最高{n}周 {stars}': 'Terbaik: Putaran {n} {stars}',
  '未到達 {stars}': 'Belum ada rekor {stars}',
  '雑魚: {trend}': 'Musuh: {trend}',
  'ボス: 全地域から毎周ランダム\n最高ダメージ {damage}':
    'Bos: acak dari semua wilayah tiap putaran\nDamage terbaik: {damage}',
  '{n}周目〜': 'Putaran {n}+',
  '装備とゴールドは出ない。到達周回と与えたダメージで自己ベストを目指す':
    'Tanpa perlengkapan atau emas. Kejar rekor terbaik untuk putaran yang dicapai dan damage yang diberikan.',
  '{note}（ボスはアイコンをタップで特徴）': '{note} (ketuk ikon bos untuk melihat cirinya)',
  'ボスは出撃ごとに候補から選ばれます（{n}種）。アイコンをタップで特徴':
    'Tiap ekspedisi memilih bos dari daftar ini ({n}). Ketuk ikon untuk melihat cirinya.',
  魔王城で魔王を倒すと開放: 'Terbuka setelah kamu mengalahkan Raja Iblis di Kastel Raja Iblis',
  前の地域の3周目のボスを倒すと開放:
    'Terbuka setelah kamu mengalahkan bos putaran 3 di wilayah sebelumnya',

  // src/ui/achievementToast.ts
  '実績達成！': 'Pencapaian Terbuka!',
  '新しい見た目！': 'Tampilan Baru!',
  拠点で勇者をタップして着せ替え: 'Ketuk pahlawan di Markas untuk berganti tampilan',

  // src/ui/backpackView.ts
  // src/ui/chestReveal.ts
  '売却|sold': 'Terjual',
  広告: 'Iklan',

  // src/ui/discovery.ts

  // src/ui/itemInfo.ts
  上: 'Atas',
  右: 'Kanan',
  下: 'Bawah',
  左: 'Kiri',
  消耗品: 'Sekali Pakai',
  '{rarity}（能力 ×{x}）': '{rarity} (stat ×{x})',
  'なし（末端）': 'Tidak ada (ujung rantai)',
  '付与: {status} → {element}で{combo}': 'Memberi: {status} → {combo} dengan {element}',
  '付与: {status}': 'Memberi: {status}',
  '{status}を消費して{combo}（×{x}）': 'Menghabiskan {status} untuk {combo} (×{x})',
  '付け直し {n}回': 'Ditempa ulang ×{n}',
  '売却 {price}G': 'Harga jual {price}G',
  アーティファクト: 'Artefak',
  防御: 'Pertahanan',
  攻撃力: 'Serangan',
  '強化込み {n}': 'Dengan peningkatan {n}',
  付与: 'Memberi',
  '濡れ・油・凍結をまとめて': 'Basah, Minyak, dan Beku sekaligus',
  '{s}秒': '{s} dtk',
  '{status}を付ける → {element}の攻撃で{combo}（×{x}）':
    'Memberi {status} → serangan {element} memicu {combo} (×{x})',
  '{status}を付ける': 'Memberi {status}',
  '{status}の敵に当てると{combo}（×{x}）': 'Serangan ke musuh {status} memicu {combo} (×{x})',
  ロックする: 'Kunci',

  // src/ui/itemList.ts
  攻撃: 'Serangan',
  倉庫は空です: 'Gudang kosong',
  '★全部': '★Semua',
  '★{rarity}': '★{rarity}',

  // src/ui/kit/chrome.ts
  '出撃 {n}回': 'Ekspedisi: {n}',
  拠点: 'Markas',

  // src/ui/pools.ts
  // src/ui/shareCard.ts
  '{loop}周目に到達': 'Mencapai Putaran {loop}',
  '最大ダメージ {damage}': 'Damage Maks {damage}',

  // src/ui/tutorial.ts
  '光っているところをタップ（{n}/{total}）': 'Ketuk bagian yang menyala ({n}/{total})',
  'タップで次へ（{n}/{total}）': 'Ketuk untuk lanjut ({n}/{total})',
  'スキップ ›': 'Lewati ›',
  // src/scenes/BaseScene.ts (guides for the storage / smith / upgrade tabs)
  '使わない装備は「まとめて売る」や\n「一括売却」で、ゴールドにできるよ':
    'Ubah perlengkapan yang tidak terpakai jadi emas dengan "Pilih & Jual" atau "Jual Massal".',
  '装備をタップすると、能力と\n「売る」などのボタンが出るよ。\n押してみよう':
    'Ketuk item untuk melihat statistiknya dan tombol seperti "Jual". Coba ketuk!',
  '「{upgrade}」を強化してみよう！\n強化は、ずっと残るよ。\n押してみてね':
    'Coba tingkatkan "{upgrade}"!\nPeningkatan berlaku selamanya. Ketuk tombolnya!',
  '拾った装備は「倉庫」に入るよ。\n使わない装備は、売ってゴールドにできる。\n「倉庫」を押してね':
    'Perlengkapan yang kamu pungut masuk ke "Gudang". Perlengkapan yang tidak terpakai bisa dijual jadi emas. Ketuk "Gudang"!',
  'ゴールドが貯まったね！\n「強化」で、勇者をずっと強くできるよ。\n「強化」を押してね':
    'Emasmu sudah terkumpul!\nDengan "Tingkatkan", pahlawanmu jadi lebih kuat selamanya. Ketuk "Tingkatkan"!',
  'この装備をタップして、選んでみよう': 'Ketuk item ini untuk memilihnya.',
  レア順: 'Kelangkaan',
  装備ごと: 'Per item',
  黄金ゴブリン: 'Goblin Emas',
  売れません: 'Tak bisa dijual',
  'アーティファクトは売れません（1種類につき1つ）': 'Artefak tak bisa dijual (satu per jenis)',
  '0から遊ぶ（今のセーブは残る）': 'Main dari nol (save tetap ada)',
  元のセーブに戻る: 'Kembali ke save-mu',
  '0からやり直す': 'Ulang dari nol',
  '0のセーブを消して、最初から始めます。元のセーブはそのままです。':
    'Hapus save nol dan mulai dari awal. Save aslimu tetap seperti semula.',
  やり直す: 'Ulangi',
  '攻撃力 +{v}%': 'Serangan +{v}%',
  '防御値 +{v}%': 'Pertahanan +{v}%',
  上乗せ: 'Bonus',
  // Trial 「役」 (debug only)
  '撃破！': 'Kalah!',
  '覚醒 最大': 'Bangkit MAKS',
  '覚醒 0/1': 'Bangkit 0/1',
  これ以上は覚醒できません: 'Tidak bisa dibangkitkan lagi',
  同じ装備がありません: 'Tidak ada perlengkapan yang sama',
  覚醒: 'Bangkit',
  '同じ{item}（{rarity}）を{n}つ使います。\n覚醒 +{from} → +{to}（強さ ×{x}）\n使った装備はなくなります':
    'Memakai {n} {item} ({rarity}) yang sama.\nBangkit +{from} → +{to} (kekuatan ×{x})\nPerlengkapan yang dipakai akan hilang',
  覚醒する: 'Bangkitkan',
  '覚醒 +{n}': 'Bangkit +{n}',
  まとめて覚醒: 'Bangkitkan semua',
  覚醒できる装備がありません: 'Tidak ada perlengkapan yang bisa dibangkitkan',
  '今の盤面の装備{g}つを、倉庫の同じ装備{n}つで覚醒させます。\n使った装備はなくなります':
    'Bangkitkan {g} perlengkapan di papan ini dengan {n} perlengkapan yang sama dari gudang.\nPerlengkapan yang dipakai akan hilang',
  '{g}つの装備が覚醒': '{g} perlengkapan bangkit',
  '+{n}（強さ ×{x}）': '+{n} (kekuatan ×{x})',
  '覚醒 +{n}（強さ ×{x}）': 'Bangkit +{n} (kekuatan ×{x})',
  覚醒した装備は合成に使えません: 'Perlengkapan yang sudah bangkit tidak bisa dipakai untuk fusi',
  覚醒した装備を売る: 'Jual perlengkapan yang sudah bangkit',
  セットを選ぶ: 'Pilih set',
  ガード: 'Tahan',
  '落ちてくる武器を5つまで選ぶ。空きは×になって落ちてくる':
    'Pilih hingga 5 senjata yang akan jatuh. Slot kosong jatuh sebagai keping ×',
  '{n} / {max}': '{n} / {max}',
  '出せる必殺技: {list}': 'Jurus spesial: {list}',
  このセットで出せる必殺技はない: 'Set ini tidak punya jurus spesial',
  'この順番で3回なぞると、3回目が必殺技になる':
    'Telusuri dalam urutan ini tiga kali: yang ketiga menjadi jurus spesial',
  セット: 'Set',
  '同じ武器をなぞって、指を離すと発火': 'Telusuri senjata yang sama lalu lepas untuk memicu',
  '敵 {n}体目': 'Musuh ke-{n}',
  '盾 {n}': 'Perisai {n}',
  なぞった順: 'Urutan',
  'れんさ ×{n}': 'Rantai ×{n}',
  '体験おわり！': 'Demo Selesai!',
  '借りた伝説の装備は、お返ししたよ\n（体験なので戦利品はなし）':
    'Perlengkapan legendaris pinjaman sudah dikembalikan.\n(Ini demo, jadi tak ada jarahan.)',
  自分で出撃: 'Giliranmu!',
  'これが、いちばん強い姿の力！\n最大{step}個なぞって、{damage}ダメージ！':
    'Inilah kekuatan wujud terkuatmu!\nMenelusuri sampai {step} keping dan {damage} damage!',
  'ここからは自分の装備で冒険しよう。\n装備とスキルを集めて、いつかこの姿に！\n「自分で出撃」を押してね':
    'Mulai sekarang, bertualanglah dengan perlengkapanmu sendiri. Kumpulkan perlengkapan dan keahlian, suatu hari kamu akan sekuat ini! Ketuk "Giliranmu!"',
  '最初の出撃は、伝説の装備を借りた体験だよ。\nスキルも強化もぜんぶそろった、\nいちばん強い姿で戦ってみよう！':
    'Ekspedisi pertamamu adalah demo dengan perlengkapan legendaris pinjaman.\nBertarunglah dalam wujud terkuat, dengan semua keahlian dan peningkatan!',
  '残り時間。0になるか、HPがなくなると終わり': 'Sisa waktu. Selesai saat 0 atau HP habis',
  '再開する（HP全回復・+{sec}秒）': 'Bangkit (HP penuh, +{sec} dtk)',
  '▶ 広告を見て再開（HP全回復・+{sec}秒）': '▶ Tonton Iklan & Bangkit (HP penuh, +{sec} dtk)',
  '復活！': 'Bangkit!',
  あきらめる: 'Menyerah',
  '1回のランで1回だけ再開できます': 'Kamu bisa bangkit sekali per ekspedisi',
  '敵を倒した余りのダメージは、×{x} になって後ろへ抜ける':
    'Sisa damage setelah mengalahkan musuh menembus ke belakang dengan ×{x}',
  前の2体に同じダメージ: '2 musuh terdepan menerima damage yang sama',
  '後ろの1体にも{pct}%のダメージ': 'Musuh di belakangnya juga menerima {pct}% damage',
  '群れの全員に{pct}%ずつのダメージ': 'Setiap musuh di kawanan menerima {pct}% damage',
  'この駒は2個分に数え、倍率は1つ先から始まる':
    'Keping ini dihitung sebagai 2, dan penggandanya mulai satu langkah lebih maju',
  '{n}個以上の発火は ×{long}、それより短いと ×{short}':
    'Memicu {n} keping atau lebih: ×{long}; kurang dari itu: ×{short}',
  'なぞったあと、敵と時間が{s}秒止まる': 'Setelah ditelusuri, musuh dan waktu berhenti {s} dtk',
  'ななめにつないだ駒は ×{x}': 'Keping yang disambung diagonal: ×{x}',
  '与えたダメージの{pct}%だけHPを回復': 'Memulihkan HP sebesar {pct}% dari damage yang diberikan',
  'ボスへのダメージ ×{x}': 'Damage ke bos ×{x}',
  '受けたダメージをためて、発火すると前の敵へ返す':
    'Menyimpan damage yang diterima, lalu membalasnya ke musuh terdepan saat dipicu',
  'セットにあると、勝手に発火するたびにダメージ +{pct}%（最大 +{max}%）':
    'Jika ada di set: damage +{pct}% tiap ada yang aktif sendiri (maks. +{max}%)',
  '発火から{s}秒、盾が攻撃を受けても減らない':
    'Selama {s} dtk setelah dipicu, perisai tidak berkurang saat diserang',
  '最大なぞり {step}個・最大ダメージ {damage}': 'Jejak maks. {step} · Damage maks. {damage}',
  '・同じ装備・同じレアリティを3つ集めると、鍛冶屋の「合成」（倉庫の詳細カードからも）で1つ上のレアリティを狙えます。成功率はコモン→レア80%（20G）、レア→エピック50%（100G）、エピック→レジェンド25%（500G）。失敗すると、材料と同じレアリティのランダムな装備が1つ手に入ります。矢印の向きは新しく決まります。':
    '• Kumpulkan 3 item yang sama dengan kelangkaan yang sama, lalu pakai "Fusi" di Pandai Besi (atau di kartu detail di Gudang) untuk mencoba naik ke kelangkaan berikutnya. Peluang berhasil: Biasa→Langka 80% (20G), Langka→Epik 50% (100G), Epik→Legendaris 25% (500G). Kalau gagal, kamu dapat 1 item acak dengan kelangkaan yang sama. Arah panah diacak ulang.',
  最大なぞり: 'Jejak Maks',
  '装備中・ロック中・アーティファクトは売りません':
    'Item yang dipakai, terkunci, dan Artefak tidak akan dijual',
  'ここは倉庫。セットに入れていない\n装備と消耗品が入っているよ':
    'Ini Gudang. Perlengkapan yang tidak ada di set dan item sekali pakai disimpan di sini.',
  '矢印の数は変わらず、方向だけが変わります': 'Jumlah panah tetap; hanya arahnya yang berubah',
  'ゴールドが貯まったね！\n「鍛冶屋」で、装備の矢印の向きを\n変えられるよ。「鍛冶屋」を押してね':
    'Emasmu sudah terkumpul!\nDi "Pandai Besi", kamu bisa mengubah arah panah item. Ketuk "Pandai Besi"!',
  '鍛冶屋では、装備の矢印の向きを変えたり、\n同じ装備を3つ集めて「合成」して\n上のレアリティを狙えるよ':
    'Di Pandai Besi, kamu bisa mengubah arah panah item, atau memakai "Fusi" pada 3 item yang sama untuk mengincar kelangkaan lebih tinggi.',
  '「再抽選」は、矢印の向きがランダムに。\n「指定」は、好きな向きを選べるよ':
    '"Acak Ulang" mengubah arah panah secara acak.\nDengan "Atur", kamu memilih arahnya sendiri.',
  '使える数: {n}つ（装備中・ロック中は除く）':
    'Bisa dipakai: ×{n} (tidak termasuk yang dipakai atau terkunci)',
  '失敗すると{rarity}のランダムな装備が1つ（矢印の向きは新しく）':
    'Kalau gagal: 1 item {rarity} acak (arah panah baru)',
  '強化とスキルは使わず、勇者は最初の強さ。なぞり方の腕が勝負です。':
    'Tanpa peningkatan dan keahlian: pahlawan dengan kekuatan awal. Semuanya soal kemahiranmu menelusuri.',
  '拾った装備は、拠点の「セット」に\n入れると盤面に落ちてくるよ':
    'Masukkan perlengkapan yang kamu temukan ke "Set" di Markas agar jatuh ke papan.',
  '装備を拾ったら、拠点の「セット」に\n入れると盤面に落ちてくるよ':
    'Kalau dapat perlengkapan, masukkan ke "Set" di Markas agar jatuh ke papan.',
  'アーティファクト（能力 ×{x}・矢印の数は固定）': 'Artefak (stat ×{x}, jumlah panah tetap)',
  '矢印: {dirs}': 'Panah: {dirs}',
  '最大なぞり {step}個': 'Jejak Maks {step}',
  'レアリティは{rarity}まで': 'Kelangkaan maks. {rarity}',
  'セットは{n}種類まで': 'Set: maksimal {n} jenis',
  '強化・スキル・レリックは使わない（勇者は最初の強さ）':
    'Tanpa peningkatan, keahlian, dan relik (pahlawan dengan kekuatan awal)',
  '・戦闘では、セットに入れた武器が盤面に落ちてきます。同じ武器を指でなぞってつなぎ、離すと発火します。となり同士なら、ななめにもつながります。':
    '• Dalam pertarungan, senjata di set-mu jatuh ke papan. Telusuri senjata yang sama dengan jari untuk menyambungnya, lalu lepas untuk memicunya. Keping yang bersebelahan juga tersambung secara diagonal.',
  '・敵はこちらを待たずに、自分の間合いで攻撃してきます。発火の演出の間だけ、敵も残り時間も止まります。':
    '• Musuh tidak menunggumu: mereka menyerang dengan tempo mereka sendiri. Musuh dan sisa waktu hanya berhenti selama animasi saat keping aktif.',
  '・発火した駒は消えて、上から新しい駒が落ちてきます。落ちた先で同じ武器が4つ以上かたまると、勝手に発火します。':
    '• Keping yang aktif menghilang dan keping baru jatuh dari atas. Kalau setelah jatuh ada 4 atau lebih senjata yang sama berkumpul, mereka aktif sendiri.',
  '・セットは5枠。同じ種類は1つだけ入れられます。空いた枠は×の駒になって落ちてきます（となりで発火すると消えます）。':
    '• Set punya 5 slot. Tiap jenis hanya bisa dimasukkan satu. Slot kosong jatuh sebagai keping × (hilang kalau keping di sebelahnya aktif).',
  '・駒1つのダメージは、その武器の攻撃力（レアリティ・覚醒・上乗せ込み）。なぞった順に1つごとに×1.2ずつ強くなるので、長くつなぐほど大きくなります。':
    '• Kerusakan satu keping adalah Serangan senjatanya (termasuk kelangkaan, kebangkitan, dan bonus). Sesuai urutan jejak, tiap keping jadi ×1.2 lebih kuat, jadi makin panjang rantainya makin besar.',
  '・発火した駒の矢印の先にある駒は強化されます（属性の武器は追加ダメージ、物理と打撃は威力、防具は盾）。強化された駒をなぞると、そのぶん上乗せされます。':
    '• Keping yang aktif memperkuat keping yang ditunjuk panahnya (senjata elemen: kerusakan tambahan; Fisik dan Hantam: kekuatan; pelindung: perisai). Telusuri keping yang diperkuat untuk mendapat tambahannya.',
  '・防具をなぞると盾になり、敵の攻撃を先に受け止めます。盾は最大HPの半分までためられます。':
    '• Menelusuri pelindung memberimu perisai yang menahan serangan musuh lebih dulu. Perisai bisa dikumpulkan sampai setengah HP Maks.',
  '・状態異常は1回の発火で1回。敵に残った状態に合う属性で発火するとコンボ（感電・爆発・粉砕・浄化・封印）になり、大きなダメージが出ます。':
    '• Status diberikan sekali tiap kali keping aktif. Picu dengan elemen yang cocok dengan status yang tersisa pada musuh untuk membuat kombo (Setrum, Ledakan, Hancur, Penyucian, Segel) dengan kerusakan besar.',
  '・群れを1回の発火でまとめて倒すと残り時間が+1.5秒、ボスを倒すと+8秒のびます。余ったダメージは、同じ群れの後ろの敵へ抜けます。':
    '• Kalahkan satu kawanan sekaligus dalam sekali aktif untuk menambah sisa waktu +1.5 dtk; kalahkan bos untuk +8 dtk. Kerusakan berlebih menembus ke musuh di belakangnya dalam kawanan yang sama.',
  '必殺技・レリック・スキル': 'Jurus Spesial, Relik & Keahlian',
  '・決まった武器を、決まった順番で3回なぞると、3回目が必殺技（ダメージ×2.5）になります。出せる必殺技は「セット」の画面と図鑑で確かめられます。':
    '• Telusuri senjata tertentu dalam urutan tertentu tiga kali, dan yang ketiga menjadi jurus spesial (kerusakan ×2.5). Jurus spesial yang bisa kamu pakai dapat dilihat di layar "Set" dan di Ensiklopedia.',
  '・ボスを倒すたびに、レリックを3つから1つ選べます。レリックは「こうなぞると効く」という条件つきで、その出撃の間だけ続きます。':
    '• Tiap kali mengalahkan bos, kamu memilih 1 dari 3 relik. Relik punya syarat ("berlaku kalau menelusuri seperti ini") dan hanya bertahan selama ekspedisi itu.',
  '・ボスを倒すたびにスキルポイントが1つ手に入ります。地域選択の「スキル」で、中心から外へ広がる網の節を覚えられます。つながった節だけ覚えられ、振り直しは無料です。':
    '• Tiap bos yang dikalahkan memberi 1 poin keahlian. Di "Keahlian" pada layar pilih wilayah, kamu bisa mempelajari simpul jaring yang melebar dari tengah ke luar. Hanya simpul yang tersambung yang bisa dipelajari, dan atur ulang itu gratis.',
  '・広告を見ると、ご褒美がもらえます：結果画面で「戦利品を2倍にする」（1日3回、同じ数だけ抽選し直してもう1セット）、鍛冶屋で「無料で再抽選」（1日3回）。':
    '• Tonton iklan untuk dapat hadiah: "Gandakan Jarahan" di layar hasil (3 kali sehari; jumlah yang sama diundi lagi sebagai tambahan) dan "Acak Ulang Gratis" di Pandai Besi (3 kali sehari).',
  '・鍛冶屋では矢印の向きを付け直せます（数は変わりません）。レアリティが高いほど料金も上がります。':
    '• Di Pandai Besi kamu bisa mengubah arah panah (jumlahnya tetap). Makin tinggi kelangkaan, makin mahal biayanya.',
  '戦闘で落ちてくる武器は「セット」で選ぶよ。\n拾った装備もここで入れられる。\n「セット」を押してね':
    'Senjata yang jatuh saat bertarung dipilih di "Set". Perlengkapan yang kamu pungut juga masuk di sini. Ketuk "Set"!',
  'セットは、制限に合う装備から自動で組まれます':
    'Set disusun otomatis dari perlengkapan yang sesuai aturan',
  '3回目のなぞりがダメージ×2.5': 'Jejak ketiga: kerusakan ×2.5',
  'スキルポイント +{n}': 'Poin keahlian +{n}',
  '同じ武器を指でなぞって、離すと発火！\nとなり同士なら、ななめにもつながるよ。\n長くつなぐほど強い':
    'Telusuri senjata yang sama, lalu lepas untuk memicunya! Yang bersebelahan juga tersambung diagonal. Makin panjang, makin kuat',
  '敵はこちらを待たずに攻撃してくる。\n盾の武器をなぞると、盾で受けられるよ':
    'Musuh menyerang tanpa menunggumu.\nTelusuri senjata perisai untuk menahannya',
  '残り時間。0になるか、HPがなくなると終わり。\n拾った装備は持ち帰れるよ':
    'Sisa waktu. Selesai saat 0 atau HP habis.\nPerlengkapan yang kamu pungut tetap dibawa pulang',
  '消耗品 {n} / {max}': 'Sekali Pakai {n} / {max}',
  'ここで「セット」を選ぶよ。\n選んだ武器が、戦闘で上から落ちてくる。\n空いた枠は×になるから、5つ選ぼう':
    'Di sini kamu memilih "Set".\nSenjata pilihanmu jatuh dari atas saat bertarung.\nSlot kosong jadi ×, jadi pilih 5',
  '攻撃力 {atk}（{element}）': 'Serangan {atk} ({element})',
  'なぞると盾 +{n}': 'Ditelusuri: perisai +{n}',
  矢印: 'Panah',
  なぞり: 'Jejak',
  'つなげるほど1つごとに ×{x}': 'Tiap keping tersambung: ×{x}',
  '{s}秒間、与えたダメージの{pct}%を毎秒':
    'Selama {s} dtk, {pct}% kerusakan yang diberikan tiap detik',
  盾: 'Perisai',
  なぞった数だけ加算: 'Ditambah per keping yang ditelusuri',
  '発火すると、矢印の先の駒を強化する': 'Saat aktif, memperkuat keping yang ditunjuk panah',
  撤退: 'Mundur',
  決定: 'OK',
  '動かして見わたす。タップで中身を見る': 'Geser untuk melihat. Ketuk simpul untuk membaca',
  覚えている: 'Sudah dipelajari',
  つながっていない: 'Belum tersambung',
  スキル: 'Keahlian',
  'スキルポイント {n}': 'Poin keahlian {n}',
  '覚える（{n}ポイント）': 'Pelajari ({n} poin)',
  'ボスを倒すたびに1ポイント。次の出撃から効く':
    '1 poin tiap bos dikalahkan. Berlaku mulai ekspedisi berikutnya',
  振り直す: 'Atur ulang',
  'あと{n}体': '+{n} lagi',
  '効かない！': 'Tidak mempan!',
  なぞりの最後の駒が2回発火する: 'Keping terakhir jejak aktif dua kali',
  '{n}つ以上なぞるとダメージ ×{v}': 'Jejak {n}+ keping: kerusakan ×{v}',
  '斜めにつないだ駒のダメージ ×{v}': 'Keping yang tersambung diagonal: kerusakan ×{v}',
  '勝手に発火するたびに盾 +{v}': 'Tiap aktif sendiri: perisai +{v}',
  '{n}つ以上なぞると、与えたダメージの{v}%を回復':
    'Jejak {n}+ keping: pulihkan {v}% dari kerusakan',
  レリックを選ぶ: 'Pilih relik',
  レリック: 'Relik',
  見送る: 'Lewati',
};
