#!/bin/sh
# 跑 V3 各階段的自動測試（需要先在專案根目錄開靜態伺服器：python3 -m http.server 8766）
# 例：PLAYWRIGHT=/path/to/node_modules/playwright sh qa/tests/run-all.sh
cd "$(dirname "$0")"; fail=0
for t in removed bigorders orders2 stage2 stage3 v32-machines v32-build v32-industry v32-art park-fix logi-trucks logi-park air air-standby no-jump; do echo "== $t"; node $t.test.js || fail=1; done
echo "== no-jump（桌機）"; VW=d node no-jump.test.js || fail=1
echo "== bigorders（模擬網路延遲 1.5 秒）"; node bigorders.test.js "&lag=1500" || fail=1
exit $fail
