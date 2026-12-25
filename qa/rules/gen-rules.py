# 產生 firestore.rules：訪客能改的欄位逐格檢查（Firestore 規則沒有迴圈，只能照位置展開）
def per(name, n, fn): return ' && '.join(f'{fn}({i})' for i in range(n))
def chain(fn, n): return ' && '.join(f'{fn}(a, b, {i})' for i in range(n))
plots = chain('plotOk', 21); animals = chain('aniOk', 16); ponds = chain('pondOk', 11); stall = chain('slotOk', 6)
R = f"""rules_version = '2';
service cloud.firestore {{
  match /databases/{{database}}/documents {{
    match /usernames/{{name}} {{
      // 只能用帳號名稱查單一筆（不能整批列出），避免綁定的 Email 被大量撈走
      allow get: if true;
      allow create: if request.auth != null && request.resource.data.uid == request.auth.uid;
      // 綁定 Email：只能改自己帳號的 mail 欄位
      allow update: if request.auth != null && resource.data.uid == request.auth.uid
        && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['mail']);
    }}
    match /farms/{{uid}} {{
      // ---------- 共用小函式 ----------
      function o() {{ return resource.data; }}
      function n() {{ return request.resource.data; }}
      function same(a, b, k) {{ return a.get(k, null) == b.get(k, null); }}
      function keysOnly(a, b, ks) {{ return b.diff(a).affectedKeys().hasOnly(ks); }}
      // ---------- 自己的農場（V3.2 收緊）----------
      // 金幣一定是 0 以上的數字；一次存檔最多增加 500 萬（擋掉直接改成天文數字）；帳號名稱不能改；土地最多 21 塊
      function ownerOk() {{
        return n().coins is number && n().coins >= 0
          && (!('coins' in o()) || !(o().coins is number) || n().coins - o().coins <= 5000000)
          && same(o(), n(), 'username')
          && (!('plotCount' in n()) || (n().plotCount is number && n().plotCount <= 21));
      }}
      // 新建農場：起始金幣和經驗不能自己填大數字
      function newFarmOk() {{
        return n().coins is number && n().coins >= 0 && n().coins <= 5000 && n().get('exp', 0) <= 100 && n().get('plotCount', 6) <= 6;
      }}
      // ---------- 別人來訪（偷菜、幫忙、餵食、加速、惡作劇、按讚、市集購買、捐獻蓋廟、加好友）----------
      // 田：塊數不能變，每一塊的狀態、作物種類、種下時間都不能改（只能動偷菜、除草、除蟲、澆水的欄位）
      // 每一格只允許改「訪客會動的欄位」；Firestore 一次寫入最多算 1000 個運算式，所以每格只做一次比對
      // 田：偷菜（th、st）、除草除蟲（w、b）、澆水（d）。狀態、作物種類、種下時間都不能動。
      // 舊存檔只有 18 塊：遊戲會自動補成 21 塊，所以允許「補上去的是空地」
      function plotOk(a, b, i) {{ return (a.size() > i && b[i].diff(a[i]).affectedKeys().hasOnly(['th', 'st', 'w', 'b', 'd'])) || (a.size() <= i && (b.size() <= i || b[i] == {{'s': 'empty'}})); }}
      function plotsOk() {{ return !('plots' in n().diff(o()).affectedKeys()) || plotList(o().plots, n().plots); }}
      function plotList(a, b) {{ return b is list && b.size() >= a.size() && b.size() <= 21 && {plots}; }}
      // 牧場：偷產品（th、s）、餵食（p、fu）；動物的種類、出生時間不能改，數量不能變
      function aniOk(a, b, i) {{ return a.size() <= i || b[i].diff(a[i]).affectedKeys().hasOnly(['th', 's', 'p', 'fu']); }}
      function ranchOk() {{ return !('ranch' in n().diff(o()).affectedKeys()) || (keysOnly(o().ranch, n().ranch, ['animals', 'poop']) && (!('animals' in n().ranch.diff(o().ranch).affectedKeys()) || aniList(o().ranch.animals, n().ranch.animals))); }}
      function aniList(a, b) {{ return b is list && b.size() == a.size() && a.size() <= 16 && {animals}; }}
      // 魚塭：偷撈（th、st）、撈垃圾（g）；池子的狀態、魚種、放養時間不能改。舊存檔池子較少時允許補空池
      function pondOk(a, b, i) {{ return (a.size() > i && b[i].diff(a[i]).affectedKeys().hasOnly(['th', 'st', 'g'])) || (a.size() <= i && (b.size() <= i || b[i] == {{'s': 'empty'}})); }}
      function fishOk() {{ return !('fish' in n().diff(o()).affectedKeys()) || (keysOnly(o().fish, n().fish, ['ponds']) && pondList(o().fish.ponds, n().fish.ponds)); }}
      function pondList(a, b) {{ return b is list && b.size() >= a.size() && b.size() <= 11 && {ponds}; }}
      // 加工廠：只能動排程（幫忙加速），不能動擁有的機器、等級、自動排程
      function facOk() {{ return !('fac' in n().diff(o()).affectedKeys()) || (keysOnly(o().get('fac', {{}}), n().fac, ['q', 'own']) && n().fac.get('own', {{}}) == o().get('fac', {{}}).get('own', {{}})); }}
      // 裝飾：只能按讚（還沒有裝飾資料的農場，遊戲會補上空的擺設清單，內容必須是空的）
      function decoOk() {{ return !('deco' in n().diff(o()).affectedKeys()) || (keysOnly(o().get('deco', {{}}), n().deco, ['likeBy', 'likes', 'inv', 'at'])
        && n().deco.get('inv', {{}}) == o().get('deco', {{}}).get('inv', {{}}) && n().deco.get('at', []) == o().get('deco', {{}}).get('at', [])); }}
      // 小鎮：只能買市集攤位的東西（只能改賣出數量，商品、價格、總數不能改）和捐獻蓋廟
      function slotOk(a, b, i) {{ return a.size() <= i || b[i].diff(a[i]).affectedKeys().hasOnly(['s']); }}
      function stallOk() {{ return !('stall' in n().town.diff(o().get('town', {{}})).affectedKeys()) || (keysOnly(o().town.stall, n().town.stall, ['sl', 'pend']) && slotList(o().town.stall.sl, n().town.stall.sl)); }}
      function slotList(a, b) {{ return b is list && b.size() == a.size() && a.size() <= 6 && {stall}; }}
      function townOk() {{ return !('town' in n().diff(o()).affectedKeys()) || (keysOnly(o().get('town', {{}}), n().town, ['tp', 'stall']) && stallOk()); }}
      // 好友名單：訪客只能加入或移除「自己」
      function friendsOk() {{ return !('friends' in n().diff(o()).affectedKeys()) || (n().friends is list
        && n().friends.toSet().difference(o().get('friends', []).toSet()).hasOnly([request.auth.uid])
        && o().get('friends', []).toSet().difference(n().friends.toSet()).hasOnly([request.auth.uid])); }}
      // 留言紀錄：一定是清單，最多 100 筆
      function logOk() {{ return !('log' in n().diff(o()).affectedKeys()) || (n().log is list && n().log.size() <= 100); }}
      function visitorOk() {{
        return n().diff(o()).affectedKeys().hasOnly(['plots', 'log', 'friends', 'ranch', 'fish', 'fac', 'deco', 'town'])
          && plotsOk() && ranchOk() && fishOk() && facOk() && decoOk() && townOk() && friendsOk() && logOk();
      }}
      allow read: if request.auth != null;
      allow create: if request.auth != null && request.auth.uid == uid && newFarmOk();
      allow update: if request.auth != null && ((request.auth.uid == uid && ownerOk()) || (request.auth.uid != uid && visitorOk()));
    }}
    match /requests/{{id}} {{
      allow read, delete: if request.auth != null && (resource.data.to == request.auth.uid || resource.data.from == request.auth.uid);
      allow create: if request.auth != null && request.resource.data.from == request.auth.uid;
    }}
    match /presence/{{uid}} {{
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == uid;
    }}
    // 好友送禮
    match /gifts/{{id}} {{
      allow read, delete: if request.auth != null && (resource.data.to == request.auth.uid || resource.data.from == request.auth.uid);
      allow create: if request.auth != null && request.resource.data.from == request.auth.uid
        && request.resource.data.n is int && request.resource.data.n > 0 && request.resource.data.n <= 999;
    }}
    // 好友合作大訂單：只有成員看得到、能交貨；發起人才能刪除
    match /coops/{{id}} {{
      allow read: if request.auth != null && request.auth.uid in resource.data.members;
      allow create: if request.auth != null && request.resource.data.owner == request.auth.uid
        && request.resource.data.members is list && request.auth.uid in request.resource.data.members
        && request.resource.data.members.size() <= 8;
      allow update: if request.auth != null && request.auth.uid in resource.data.members
        && request.resource.data.owner == resource.data.owner
        && request.resource.data.members == resource.data.members
        && request.resource.data.need == resource.data.need;
      allow delete: if request.auth != null && resource.data.owner == request.auth.uid;
    }}
  }}
}}
"""
open(__import__('os').path.join(__import__('os').path.dirname(__file__), '..', '..', 'firestore.rules'),'w').write(R); print(len(R))
