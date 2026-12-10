// HaloLoom-Next オンラインガイド — 本文データ（ja / en / zh-Hant）
// build.mjs がこのデータから index.html / en.html / zh.html を生成します。
// 文字列には簡単な HTML（<code> <strong> <a>）を含めてよい（信頼できる自作テキストのみ）。

export const meta = {
  version: '1.0.0',
  updated: '2026-12-10',
  booth: 'https://kuronekodev.booth.pm/items/8914197',
  github: 'https://github.com/kuroneko11375/halo-loom-guide',
};

// 紹介カード（画像は日本語表記の共通素材）
export const newCards = ['01_moon', '02_starfield', '03_magic', '04_common'];

const ofl = 'https://openfontlicense.org/';

export const guides = {
  ja: {
    langName: '日本語',
    title: 'HaloLoom-Next 使い方ガイド',
    description: '今夜の月と本物の星座を映すヘイローを作る Unity エディターツール、HaloLoom-Next の公式ガイドです。',
    skip: '本文へ移動',
    toc: 'もくじ',
    top: 'ページの先頭へ',
    enlarge: '画像をクリックで拡大',
    close: '閉じる',
    hero: {
      eyebrow: 'HALOLOOM-NEXT · USER GUIDE',
      headline: '今夜の月と、<br>本物の星座を頭上に。',
      lead: 'HaloLoom-Next は、VRChat Avatar 用のヘイローを作る Unity エディターツールです。3 種類の Halo から選び、色や位置を調整して「Halo を作成」を押すだけで使えます。',
      start: '使い方を見る',
      booth: 'BOOTH 商品ページ',
      badge: 'v1.0.0 · 2026-12-10',
      imageAlt: 'HaloLoom-Next v1.0.0 のメイン画像',
    },
    banner: {
      title: '旧「Halo Loom」をご利用の方へ',
      text: 'この商品は、一から作り直した HaloLoom-Next に変わりました。旧版の Halo は引き継げません。',
      link: 'くわしく見る',
    },
    news: {
      id: 'halos', nav: '3 種類の Halo', title: '3 種類の Halo',
      lead: '現実の「今夜」とつながる、あなただけのヘイローです。Animator を使わず、Halo 1 つにつき Mesh 1 個・Material 1 個の軽い作りです。画像と動画は Unity での実際の描画です。',
      video: '紹介動画（約 50 秒・音楽あり）',
      cards: [
        ['ムーンハロー', '現実の今夜の月の形に合わせて満ち欠けします。満ち欠けをくり返す、形を固定する、も選べます。横から見ても薄く見えないよう、月の面が見る人のほうへ向きます。'],
        ['星空リング', '輪の一周が黄道 360° に対応し、本物の黄道 12 星座の位置に星が並びます。星座の線が 1 本ずつゆっくり描かれ、現実の流星群の時期には流れ星が増えます。'],
        ['魔法陣', 'HaloLoom-Next だけのオリジナル文字で、あなたの名前を外側の輪に刻みます。使える文字は A–Z、0–9、- と . です。'],
        ['共通の機能', '頭を傾けても輪が水平を保つ「浮遊感」、同じインスタンスの全員で動きがそろう同期、メニューで切り替える照明と「霧の中でも光る」。'],
      ],
      more: [
        '<strong>AudioLink：</strong>AudioLink のあるワールドでは、ムーンハローの明るさが音に合わせて変わります。',
        '<strong>霧：</strong>霧のあるワールドでは、霧に合わせて暗くなります。',
        '<strong>数値の調整：</strong>数値は入力欄を左右にドラッグして調整できます。',
      ],
    },
    reinstall: {
      id: 'reinstall', nav: '旧 Halo Loom をご利用の方へ', title: '旧「Halo Loom」をご利用の方へ',
      steps: ['プロジェクトをバックアップ', '旧版ツールで、いまの Halo を外す', '旧版のツール本体（HaloMaker フォルダー）を削除', 'HaloLoom-Next をインポート', 'Halo を新しく作る'],
      keep: '旧版（v0.6.0 まで）の配布は終了しました。手持ち・チャージ・発射、装飾モデル、無料版などの旧機能は、HaloLoom-Next にはありません。旧版で作った Halo は引き継げません。',
      tip: '旧版（製品版）をご購入済みの方は、BOOTH の購入履歴からそのまま HaloLoom-Next をダウンロードできます。',
      after: '作り直したあと、VRChat にアップロードして表示を確認してください。',
    },
    start: {
      id: 'start', nav: '使い方', title: '使い方',
      env: '必要な環境：Windows 版 Unity（作者環境：Unity 2022.3.22f1）· VRChat SDK - Avatars · Modular Avatar（任意。メニューの追加に使います。作者環境：1.19.3）· 頭のボーンがある Humanoid の Avatar。PC 専用です。Quest／Android には対応していません。',
      steps: [
        ['バックアップを取る', '導入前に、プロジェクトのバックアップを取ります。'],
        ['インポートして開く', 'unitypackage をインポートし、Unity 上部メニューの <code>黒猫Dev › HaloLoom-Next</code> を開きます。'],
        ['Avatar を指定して Halo を選ぶ', 'Avatar を指定し、3 種類のカードから Halo を選びます。シーン上にプレビューが出ます。'],
        ['調整して作成', '色・明るさ・動き・位置などを調整して「Halo を作成」を押します。'],
        ['あとから変えたら「更新」', 'あとから設定を変えたときは「更新」を押します。別の Halo に変えるときは「外して選び直す」を押します。'],
        ['アップロード', 'いつもどおり VRChat にアップロードします。'],
      ],
      free: 'ツール画面は日本語／English／繁體中文に対応しています。画面上部で切り替えられます。',
      imageAlt: '使い方 4 ステップ',
    },
    workspace: {
      id: 'workspace', nav: 'ツール画面の見かた', title: 'ツール画面の見かた',
      lead: 'Halo を選ぶと、3 枚のカードが出ます。上から順に決めていけば大丈夫です。',
      tabs: [
        ['見た目', '色、明るさ、大きさ、動きの速さなど。「照明をつける」「霧の中でも光る」のチェックもここにあります。'],
        ['位置と向き', '位置（左右・上下・前後）と向き、「浮遊感」（頭と一緒 ↔ 水平を保つ）。ムーンハローには「月の向き」（そのまま ↔ 見る人へ）もあります。'],
        ['この Halo だけの機能', 'ムーンハロー：「月の形」（今夜の月／満ち欠けをくり返す／形を固定）。星空リング：「正面の星座」と「流星群カレンダー」。魔法陣：「刻む名前（ローマ字）」。'],
      ],
      note: '「シーンで動きを再生」は、エディターが重いときにオフにできます。VRChat の中では常に動きます。',
    },
    menu: {
      id: 'menu', nav: 'VRChat のメニュー', title: 'VRChat のメニューと仕様',
      lead: 'ツール画面でチェックを入れた機能だけ、VRChat の Expression メニューに追加されます。メニューの追加には Modular Avatar が必要です。',
      groups: [
        ['Halo Light', '「照明をつける」をオンにしたとき', [
          ['Light', 'ライトを点けます。全員の画面を照らします。'],
          ['Local', 'オンにすると、自分の画面だけを照らします。'],
          ['Brightness', '明るさをダイヤルで調整します。'],
        ]],
        ['Halo Fog Glow', '「霧の中でも光る」をオンにしたとき', [
          ['Halo Fog Glow', 'オン：霧の中でも光ります。オフ：霧に合わせて暗くなります。'],
        ]],
      ],
      notes: [
        '同期パラメーター：照明 10 bit、霧 1 bit（合計最大 11 bit）。どちらもオフなら 0 bit です。',
        'メニューの状態は、アバターを再読み込みしても保持されます。',
        'Modular Avatar が無い場合、ライトは常に点灯し、霧の設定は固定になります。',
      ],
    },
    notes: {
      id: 'notes', nav: 'ご利用前に', title: 'ご利用前に',
      items: [
        'Halo ごとに Mesh 1 個、Material 1 個を追加します。パーティクルは使いません。',
        '「照明をつける」はライトを 1 個追加するため、パフォーマンスランクが Poor になります。',
        'シェーダーをブロックしている相手には、Halo は表示されません。',
        '月の形・星座・流星群は VRChat 内の時刻をもとに計算します。Unity 上の見た目はプレビューです。',
        '画面全体を覆う演出のあるワールドでは、見え方が変わることがあります。',
        '<code>Assets/黒猫Dev/HaloNext/Generated</code> と <code>Meshes</code> のファイルは、ツールが自動で作成します。',
      ],
      uninstallTitle: 'アンインストール',
      uninstall: ['ツール画面の「外して選び直す」で Halo を外します。', '<code>Assets/黒猫Dev/HaloNext</code> フォルダーを削除します。'],
    },
    faq: {
      id: 'faq', nav: '困ったときは', title: '困ったときは',
      items: [
        ['Shader が見つからない／ピンク色になる', 'unitypackage をまるごとインポートし直してください。ツールの場所は <code>Assets/黒猫Dev/HaloNext</code> です。'],
        ['設定を変えたのに VRChat で変わらない', 'ツール画面で「更新」を押してから、もう一度アップロードしてください。'],
        ['Unity と VRChat で月の形や流れ星が違う', 'Unity 上の見た目はプレビューです。VRChat の中では、VRChat 内の時刻をもとに計算します。'],
        ['VRChat のメニューに Halo Light が出ない', 'Modular Avatar が入っているか確認し、「照明をつける」にチェックを入れて「更新」を押してください。'],
        ['ライトがほかの人に見えない', 'Local がオンだと、自分の画面だけを照らします。相手のセーフティ設定によっては、ライトが表示されないこともあります。'],
        ['ほかの人に Halo が見えない', 'シェーダーをブロックしている相手には、Halo は表示されません。'],
        ['名前に使える文字', 'A–Z、0–9、- と . です。空欄にすると、ランダムな紋様になります。'],
      ],
      support: '解決しない場合は、使用している版・Unity のバージョン・再現手順・Console のエラーを添えて、BOOTH の商品ページからご連絡ください。',
    },
    credits: {
      id: 'credits', nav: '出典・ライセンス', title: '出典・ライセンス',
      lead: 'HaloLoom-Next の Halo は、すべてシェーダーで描いています。外部のテクスチャ・モデル・効果音は同梱していません。',
      items: [
        '<strong>星の位置：</strong>Yale Bright Star Catalog（BSC5）のデータをもとに、黄道座標へ換算しています。',
        '<strong>紹介動画の音楽：</strong>ステラと塔の物語／しゃろう',
        '<strong>画像・動画の文字：</strong>Cinzel、Cinzel Decorative、Shippori Mincho、Noto Sans JP（<a href="' + ofl + '" target="_blank" rel="noopener">SIL Open Font License</a>）。',
        '<strong>Modular Avatar のロゴ：</strong>Modular Avatar プロジェクトのものです。',
      ],
      avatar: '画像・動画のアバター：プラム -Plum-／あまとうさぎ　©komado。アバター・VRChat SDK・Modular Avatar は付属しません。',
    },
    footer: '画像・動画は Unity での実際の描画です。アバター・VRChat SDK・Modular Avatar は付属しません。',
    updatedLabel: '更新',
  },

  en: {
    langName: 'English',
    title: 'HaloLoom-Next User Guide',
    description: 'Official guide for HaloLoom-Next, a Unity editor tool that makes halos showing tonight\'s moon and the real constellations.',
    skip: 'Skip to content',
    toc: 'Contents',
    top: 'Back to top',
    enlarge: 'Click an image to enlarge',
    close: 'Close',
    hero: {
      eyebrow: 'HALOLOOM-NEXT · USER GUIDE',
      headline: 'Tonight\'s moon and<br>the real stars, above you.',
      lead: 'HaloLoom-Next is a Unity editor tool that makes halos for VRChat avatars. Pick one of three halos, adjust its color and position, and press “Create Halo”.',
      start: 'How to use',
      booth: 'BOOTH page',
      badge: 'v1.0.0 · 2026-12-10',
      imageAlt: 'HaloLoom-Next v1.0.0 main image',
    },
    banner: {
      title: 'If you used the old Halo Loom',
      text: 'This product is now HaloLoom-Next, rebuilt from scratch. Halos made with the old version cannot be carried over.',
      link: 'Read more',
    },
    news: {
      id: 'halos', nav: 'The three halos', title: 'The three halos',
      lead: 'A halo of your own that is tied to the real “tonight”. It uses no Animator, and each halo is one mesh and one material. Images and video are actual Unity renders (the text in the images is Japanese).',
      video: 'Intro video (about 50 seconds, with music)',
      cards: [
        ['Moon Halo', 'Waxes and wanes with tonight\'s real moon. You can also loop from new to full, or fix the shape. The face of the moon turns toward the viewer so it never looks thin from the side.'],
        ['Starfield Ring', 'One lap of the ring is the 360° of the ecliptic, with stars placed where the 12 real zodiac constellations are. Constellation lines are drawn slowly one by one, and more meteors fall during real meteor showers.'],
        ['Magic Circle', 'Engraves your name on the outer ring in HaloLoom-Next\'s own original alphabet. Letters: A–Z, 0–9, - and .'],
        ['On every halo', '“Float” keeps the ring level when you tilt your head. Motion is in sync for everyone in the instance. A light and “Glow through fog” can be switched from the menu.'],
      ],
      more: [
        '<strong>AudioLink:</strong> in AudioLink worlds, the Moon Halo\'s brightness follows the sound.',
        '<strong>Fog:</strong> in worlds with fog, the halo dims with the fog.',
        '<strong>Numbers:</strong> drag left or right on a number field to adjust it.',
      ],
    },
    reinstall: {
      id: 'reinstall', nav: 'If you used the old Halo Loom', title: 'If you used the old Halo Loom',
      steps: ['Back up your project', 'Remove your current halo with the old tool', 'Delete the old tool (the HaloMaker folder)', 'Import HaloLoom-Next', 'Create a new halo'],
      keep: 'The old version (up to v0.6.0) is no longer distributed. Its features such as holding, charging and firing, ornament models and the free edition are not in HaloLoom-Next. Halos made with the old version cannot be carried over.',
      tip: 'If you bought the old full version, you can download HaloLoom-Next from your BOOTH purchase history.',
      after: 'After recreating the halo, upload to VRChat and check how it looks.',
    },
    start: {
      id: 'start', nav: 'How to use', title: 'How to use',
      env: 'Requirements: Unity for Windows (tested on Unity 2022.3.22f1) · VRChat SDK - Avatars · Modular Avatar (optional, used to add the menus; tested on 1.19.3) · a Humanoid avatar with a head bone. PC only. Quest/Android is not supported.',
      steps: [
        ['Back up', 'Back up your project first.'],
        ['Import and open', 'Import the unitypackage, then open <code>黒猫Dev › HaloLoom-Next</code> from the Unity menu bar.'],
        ['Set your avatar and pick a halo', 'Set your avatar and pick one of the three cards. A preview appears in the scene.'],
        ['Adjust and create', 'Adjust color, brightness, motion and position, then press “Create Halo”.'],
        ['Press “Update” after changes', 'After changing settings later, press “Update”. To switch to another halo, press “Remove and choose again”.'],
        ['Upload', 'Upload to VRChat as usual.'],
      ],
      free: 'The tool window supports 日本語 / English / 繁體中文. Switch at the top of the window.',
      imageAlt: 'How to use in four steps',
    },
    workspace: {
      id: 'workspace', nav: 'The tool window', title: 'The tool window',
      lead: 'After you pick a halo, three cards appear. Go through them from the top.',
      tabs: [
        ['Look', 'Color, brightness, size, motion speed and so on. The “Add a light” and “Glow through fog” checkboxes are here too.'],
        ['Placement', 'Position (left/right, up/down, front/back), rotation, and “Float” (Follow head ↔ Stay level). The Moon Halo also has “Moon facing” (As placed ↔ To viewer).'],
        ['Only on this halo', 'Moon Halo: “Moon shape” (Tonight\'s moon / Cycle new → full / Fixed shape). Starfield Ring: “Constellation in front” and “Meteor shower calendar”. Magic Circle: “Name to engrave”.'],
      ],
      note: 'Turn off “Play motion in the scene” if the editor feels slow. In VRChat the halo always moves.',
    },
    menu: {
      id: 'menu', nav: 'VRChat menu', title: 'VRChat menu and specs',
      lead: 'Only the features you tick in the tool window are added to the VRChat Expression menu. Adding the menus needs Modular Avatar.',
      groups: [
        ['Halo Light', 'When “Add a light” is on', [
          ['Light', 'Turns the light on. It lights everyone\'s view.'],
          ['Local', 'When on, the light shows only in your own view.'],
          ['Brightness', 'Adjusts brightness with a dial.'],
        ]],
        ['Halo Fog Glow', 'When “Glow through fog” is on', [
          ['Halo Fog Glow', 'On: glows even in fog. Off: dims with the fog.'],
        ]],
      ],
      notes: [
        'Synced parameters: light 10 bits, fog 1 bit (11 bits at most). 0 bits when both are off.',
        'Menu states are kept when the avatar reloads.',
        'Without Modular Avatar, the light is always on and the fog setting is fixed.',
      ],
    },
    notes: {
      id: 'notes', nav: 'Before you use it', title: 'Before you use it',
      items: [
        'Each halo adds one mesh and one material. No particles are used.',
        '“Add a light” adds one light, so the performance rank becomes Poor.',
        'People who block shaders will not see the halo.',
        'Moon shape, constellations and meteor showers are calculated from the time inside VRChat. What you see in Unity is a preview.',
        'In worlds with full-screen effects, the halo may look different.',
        'Files in <code>Assets/黒猫Dev/HaloNext/Generated</code> and <code>Meshes</code> are created by the tool.',
      ],
      uninstallTitle: 'Uninstall',
      uninstall: ['Remove the halo with “Remove and choose again” in the tool window.', 'Delete the <code>Assets/黒猫Dev/HaloNext</code> folder.'],
    },
    faq: {
      id: 'faq', nav: 'Troubleshooting', title: 'Troubleshooting',
      items: [
        ['Shader not found / everything is pink', 'Re-import the whole unitypackage. The tool lives in <code>Assets/黒猫Dev/HaloNext</code>.'],
        ['I changed settings but VRChat looks the same', 'Press “Update” in the tool window, then upload again.'],
        ['The moon or meteors differ between Unity and VRChat', 'What you see in Unity is a preview. In VRChat they are calculated from the time inside VRChat.'],
        ['Halo Light is not in the VRChat menu', 'Check that Modular Avatar is installed, tick “Add a light”, then press “Update”.'],
        ['Others can\'t see the light', 'With Local on, the light shows only in your own view. Depending on the other person\'s safety settings, the light may not be shown either.'],
        ['Others can\'t see the halo', 'People who block shaders will not see the halo.'],
        ['Letters you can use in the name', 'A–Z, 0–9, - and . Leave it empty for random runes.'],
      ],
      support: 'Still stuck? Contact us from the BOOTH page with your version, Unity version, steps to reproduce and any Console errors.',
    },
    credits: {
      id: 'credits', nav: 'Sources and licenses', title: 'Sources and licenses',
      lead: 'Every HaloLoom-Next halo is drawn by shaders. No external textures, models or sounds are included.',
      items: [
        '<strong>Star positions:</strong> calculated from the Yale Bright Star Catalog (BSC5), converted to ecliptic coordinates.',
        '<strong>Music in the intro video:</strong> ステラと塔の物語 by しゃろう',
        '<strong>Text in images and video:</strong> Cinzel, Cinzel Decorative, Shippori Mincho, Noto Sans JP (<a href="' + ofl + '" target="_blank" rel="noopener">SIL Open Font License</a>).',
        '<strong>Modular Avatar logo:</strong> belongs to the Modular Avatar project.',
      ],
      avatar: 'Avatar in images and video: プラム -Plum- by あまとうさぎ ©komado. Avatars, VRChat SDK and Modular Avatar are not included.',
    },
    footer: 'Images and video are actual Unity renders. Avatars, VRChat SDK and Modular Avatar are not included.',
    updatedLabel: 'Updated',
  },

  'zh-Hant': {
    langName: '繁體中文',
    title: 'HaloLoom-Next 使用說明',
    description: 'HaloLoom-Next 的官方說明：能映出今晚月相與真實星座的光環製作工具（Unity 編輯器工具）。',
    skip: '跳到內容',
    toc: '目錄',
    top: '回到頁首',
    enlarge: '點圖片可放大',
    close: '關閉',
    hero: {
      eyebrow: 'HALOLOOM-NEXT · USER GUIDE',
      headline: '把今晚的月亮和<br>真實的星座戴在頭上。',
      lead: 'HaloLoom-Next 是替 VRChat Avatar 製作光環的 Unity 編輯器工具。從 3 種光環裡選一種，調好顏色和位置，按「建立 Halo」就完成。',
      start: '看使用方法',
      booth: 'BOOTH 商品頁',
      badge: 'v1.0.0 · 2026-12-10',
      imageAlt: 'HaloLoom-Next v1.0.0 主圖',
    },
    banner: {
      title: '給用過舊版「Halo Loom」的人',
      text: '這個商品已經換成從頭重做的 HaloLoom-Next，舊版做的 Halo 不能沿用。',
      link: '看詳細說明',
    },
    news: {
      id: 'halos', nav: '3 種光環', title: '3 種光環',
      lead: '和現實的「今晚」連在一起、只屬於你的光環。不使用 Animator，每個光環只有 1 個 Mesh、1 個 Material。圖片和影片都是 Unity 的實際畫面（圖中文字為日文）。',
      video: '介紹影片（約 50 秒，有音樂）',
      cards: [
        ['月相光環', '跟著現實中今晚的月相盈虧，也可以選「新月到滿月循環」或固定形狀。月面會轉向看的人，從側面看也不會變薄。'],
        ['星空環', '環的一圈對應黃道 360°，星星排在真實黃道 12 星座的位置。星座連線會一條一條慢慢畫出來，現實的流星雨期間流星會變多。'],
        ['魔法陣環', '用 HaloLoom-Next 獨有的原創文字，把你的名字刻在外圈。可用的字：A–Z、0–9、- 和 .'],
        ['共通功能', '「浮遊感」讓你歪頭時光環仍保持水平；同一個房間裡所有人看到的動作一致；照明和「在霧裡也發亮」可以從選單切換。'],
      ],
      more: [
        '<strong>AudioLink：</strong>在有 AudioLink 的世界，月相光環的亮度會跟著聲音變化。',
        '<strong>霧：</strong>在有霧的世界，光環會跟著霧變暗。',
        '<strong>調整數值：</strong>在數字欄上按住左右拖曳就能調整。',
      ],
    },
    reinstall: {
      id: 'reinstall', nav: '給舊版 Halo Loom 的使用者', title: '給用過舊版「Halo Loom」的人',
      steps: ['備份專案', '用舊版工具把現在的 Halo 拆掉', '刪除舊版工具本體（HaloMaker 資料夾）', '匯入 HaloLoom-Next', '重新建立 Halo'],
      keep: '舊版（到 v0.6.0）已停止配布。手持、蓄力、發射、裝飾模型、免費版等舊功能，HaloLoom-Next 都沒有。舊版做的 Halo 不能沿用。',
      tip: '買過舊版（製品版）的人，可以從 BOOTH 的購買紀錄直接下載 HaloLoom-Next。',
      after: '重新建立後，上傳到 VRChat 確認顯示。',
    },
    start: {
      id: 'start', nav: '使用方法', title: '使用方法',
      env: '需要的環境：Windows 版 Unity（作者環境：Unity 2022.3.22f1）· VRChat SDK - Avatars · Modular Avatar（可選，用來加入選單；作者環境：1.19.3）· 有頭部骨頭的 Humanoid Avatar。僅支援 PC，不支援 Quest／Android。',
      steps: [
        ['先備份', '匯入前先備份專案。'],
        ['匯入並開啟', '匯入 unitypackage，從 Unity 上方選單開啟 <code>黒猫Dev › HaloLoom-Next</code>。'],
        ['指定 Avatar、選光環', '指定 Avatar，從 3 張卡片裡選一種光環，場景裡會出現預覽。'],
        ['調整後建立', '調整顏色、亮度、動態、位置等，按「建立 Halo」。'],
        ['之後改了就按「更新」', '之後改了設定就按「更新」。想換成別種光環就按「移除並重新選擇」。'],
        ['上傳', '照平常的方式上傳到 VRChat。'],
      ],
      free: '工具畫面支援 日本語／English／繁體中文，在視窗上方切換。',
      imageAlt: '使用方法 4 步驟',
    },
    workspace: {
      id: 'workspace', nav: '工具畫面', title: '工具畫面怎麼看',
      lead: '選好光環後會出現 3 張卡片，由上往下設定就可以。',
      tabs: [
        ['外觀', '顏色、亮度、大小、動態速度等。「加上照明」「在霧裡也發亮」的勾選也在這裡。'],
        ['位置與方向', '位置（左右、上下、前後）與方向，還有「浮遊感」（跟著頭 ↔ 保持水平）。月相光環另外有「月亮朝向」（照擺放 ↔ 面向看的人）。'],
        ['這個 Halo 獨有的功能', '月相光環：「月亮形狀」（今晚的月亮／新月到滿月循環／固定形狀）。星空環：「正面的星座」與「流星雨日曆」。魔法陣環：「刻上的名字（英文字母）」。'],
      ],
      note: '編輯器變慢時可以關掉「在場景中播放動態」。在 VRChat 裡光環一定會動。',
    },
    menu: {
      id: 'menu', nav: 'VRChat 選單', title: 'VRChat 選單與規格',
      lead: '只有在工具畫面勾選的功能，才會加進 VRChat 的 Expression 選單。加入選單需要 Modular Avatar。',
      groups: [
        ['Halo Light', '勾了「加上照明」時', [
          ['Light', '開燈，所有人的畫面都會被照亮。'],
          ['Local', '打開後只有自己的畫面會被照亮。'],
          ['Brightness', '用轉盤調整亮度。'],
        ]],
        ['Halo Fog Glow', '勾了「在霧裡也發亮」時', [
          ['Halo Fog Glow', '開：在霧裡也發亮。關：跟著霧變暗。'],
        ]],
      ],
      notes: [
        '同步參數：照明 10 bit、霧 1 bit（合計最多 11 bit）。兩個都沒勾就是 0 bit。',
        '選單的狀態在 Avatar 重新載入後仍會保留。',
        '沒有 Modular Avatar 時，燈會一直亮著，霧的設定固定不變。',
      ],
    },
    notes: {
      id: 'notes', nav: '使用前請看', title: '使用前請看',
      items: [
        '每個光環會增加 1 個 Mesh、1 個 Material，不使用粒子。',
        '「加上照明」會增加 1 個燈光，Performance Rank 會變成 Poor。',
        '把 Shader 擋掉的人看不到光環。',
        '月相、星座、流星雨是依 VRChat 內的時間計算的，Unity 裡看到的是預覽。',
        '在有全螢幕特效的世界，看起來可能會不一樣。',
        '<code>Assets/黒猫Dev/HaloNext/Generated</code> 和 <code>Meshes</code> 裡的檔案是工具自動產生的。',
      ],
      uninstallTitle: '移除方法',
      uninstall: ['在工具畫面按「移除並重新選擇」把 Halo 拆掉。', '刪除 <code>Assets/黒猫Dev/HaloNext</code> 資料夾。'],
    },
    faq: {
      id: 'faq', nav: '常見問題', title: '常見問題',
      items: [
        ['找不到 Shader／變成粉紅色', '請把 unitypackage 整包重新匯入。工具的位置是 <code>Assets/黒猫Dev/HaloNext</code>。'],
        ['改了設定，VRChat 裡卻沒變', '在工具畫面按「更新」，再重新上傳一次。'],
        ['Unity 和 VRChat 的月相或流星不一樣', 'Unity 裡看到的是預覽。在 VRChat 裡是依 VRChat 內的時間計算的。'],
        ['VRChat 選單裡沒有 Halo Light', '確認有裝 Modular Avatar，勾選「加上照明」後按「更新」。'],
        ['別人看不到燈光', 'Local 打開時只有自己的畫面會被照亮。對方的 Safety 設定也可能讓燈光不顯示。'],
        ['別人看不到光環', '把 Shader 擋掉的人看不到光環。'],
        ['名字可以用哪些字', 'A–Z、0–9、- 和 .。留空就是隨機紋樣。'],
      ],
      support: '還是無法解決時，請附上使用的版本、Unity 版本、重現步驟與 Console 的錯誤，從 BOOTH 商品頁聯絡。',
    },
    credits: {
      id: 'credits', nav: '素材出處與授權', title: '素材出處與授權',
      lead: 'HaloLoom-Next 的光環全部用 Shader 畫出來，沒有附外部的貼圖、模型或音效。',
      items: [
        '<strong>星星位置：</strong>以 Yale Bright Star Catalog（BSC5）的資料換算成黃道座標。',
        '<strong>介紹影片的音樂：</strong>ステラと塔の物語／しゃろう',
        '<strong>圖片與影片的字型：</strong>Cinzel、Cinzel Decorative、Shippori Mincho、Noto Sans JP（<a href="' + ofl + '" target="_blank" rel="noopener">SIL Open Font License</a>）。',
        '<strong>Modular Avatar 標誌：</strong>屬於 Modular Avatar 專案。',
      ],
      avatar: '圖片與影片中的 Avatar：プラム -Plum-／あまとうさぎ　©komado。不附 Avatar、VRChat SDK 與 Modular Avatar。',
    },
    footer: '圖片與影片皆為 Unity 實際畫面。不附 Avatar、VRChat SDK 與 Modular Avatar。',
    updatedLabel: '更新',
  },
};
