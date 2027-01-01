# D-Soul 値

`kit.css` の先頭と同じ値。暗い地が初期。明るい地は、同じ役の値だけを入れ替える。自分の色や字に替える時は、この名前のまま値だけを替える。

```css
:root{color-scheme:dark;
  --g0:#0B0F13;
  --g1:#131A20;
  --g2:#1B242C;
  --g3:#28343F;
  --ink:#DCE4EB;
  --sub:#A6B3BE;
  --gsub:#C6D0D9;
  --edge:#75848F;
  --hair:#2A353F;
  --acc:#8FCBFF;
  --on-acc:#0B1620;
  --main:#F3F8FC;
  --on-main:#0D151C;
  --ok:#7FD3A4;
  --warn:#F0C070;
  --ng:#FF9B87;
  --l0:#143A66;
  --l1:#4E9BEB;
  --l2:#BFE2FF;
  --l3:#FFD3A0;
  --l4:#FF8A5C;
  --gl-rgb:19 26 32;
  --gl-a:.62;
  --gl-blur:24px;
  --gl-sat:1.6;
  --gl-con:1;
  --gl-cap:.6;
  --rim:rgb(255 255 255/.5);
  --rim2:rgb(255 255 255/.1);
  --gbd:rgb(255 255 255/.56);
  --gfill:rgb(255 255 255/.08);
  --sh:0 24px 48px -16px rgb(0 0 0/.7),0 2px 8px rgb(0 0 0/.35);
  --lx:1;
  --f:system-ui,"Hiragino Sans","BIZ UDPGothic","Noto Sans JP",sans-serif;
  --r:28px;
  --p:8px;
  --sp:1;
  --t-tap:83ms;
  --t-out:167ms;
  --t-fx:200ms;
  --t-move:350ms;
  --t-big:500ms;
  --t-wave:2800ms;
  --e-in:cubic-bezier(0,0,0,1);
  --e-move:cubic-bezier(.27,1.06,.18,1);
  --e-p2p:cubic-bezier(.55,.55,0,1);
  --e-out:cubic-bezier(1,0,1,1);
}
:root[data-theme=light]{color-scheme:light;
  --g0:#E6EBF0;
  --g1:#F4F7FA;
  --g2:#FFFFFF;
  --g3:#D3DEE8;
  --ink:#1C2732;
  --sub:#465462;
  --gsub:#33404C;
  --edge:#5F6F7D;
  --hair:#CBD5DE;
  --acc:#0A5C9C;
  --on-acc:#FFFFFF;
  --main:#101A23;
  --on-main:#F4F8FB;
  --ok:#13603A;
  --warn:#6E4300;
  --ng:#9E2612;
  --l0:#A9D2F7;
  --l1:#5AA9F2;
  --l2:#D6ECFF;
  --l3:#FFD9AE;
  --l4:#FF9A70;
  --gl-rgb:255 255 255;
  --gl-a:.62;
  --gl-con:.6;
  --gl-cap:1.25;
  --rim:rgb(255 255 255/.95);
  --rim2:rgb(20 40 60/.14);
  --gbd:rgb(20 32 44/.6);
  --gfill:rgb(20 32 44/.05);
  --sh:0 24px 48px -20px rgb(30 56 84/.45),0 2px 8px rgb(30 56 84/.14);
}
```

| 種類 | 名前 | 値 | 根拠 | 理由 |
|---|---|---|---|---|
| 動き | `--t-tap` | 83ms | 参考 | Windowsアプリ指針の公開値。一番短い段 |
| 動き | `--t-out` | 167ms | 参考 | Windowsアプリ指針の公開値。退場 |
| 動き | `--t-fx` | 200ms | 参考 | Material Design 3の公開値。色と濃さの変化 |
| 動き | `--t-move` | 350ms | 参考 | Material Design 3の公開値。速い位置の動き |
| 動き | `--t-big` | 500ms | 参考 | Material Design 3の公開値。標準の位置の動き |
| 動き | `--t-wave` | 2800ms | 仮の値 | 光の帯が渡る時間 |
| 緩急 | `--e-in` | (0,0,0,1) | 参考 | Windowsアプリ指針の公開値。入場 |
| 緩急 | `--e-move` | (.27,1.06,.18,1) | 参考 | Material Design 3の公開値。位置の動き |
| 緩急 | `--e-p2p` | (.55,.55,0,1) | 参考 | Windowsアプリ指針の公開値。ある物の移動 |
| 緩急 | `--e-out` | (1,0,1,1) | 参考 | Windowsアプリ指針の公開値。退場 |
| 透け | `--gl-a` | 62% | 計算 | 後ろが真っ白でも真っ黒でも、字が4.5:1以上 |
| 透け | `--gl-cap` | 暗い地60%、明るい地125% | 計算 | 後ろの明るさの上限と下限 |
| 透け | `--gl-con` | 明るい地だけ60% | 計算 | 後ろの濃淡の幅を狭める |
| 透け | `--gl-sat` | 1.6倍 | 仮の値 | 後ろの色を生かす |
| ぼかし | `--gl-blur` | 24px | 仮の値 | ガラスの後ろ |
| ぼかし | `aura` | 16px | 仮の値 | 呼んでいる仕事の光 |
| ぼかし | `ink` | 5pxから0 | 仮の値 | 流れる文字 |
| 形 | `--r` | 28px | 仮の値 | 外の丸み。中は calc(外−余白) |
| 形 | `押す所` | 44px以上、主役56px以上 | 参考 | TCH-1。規格と公式の指針 |
| 形 | `間` | 8px以上 | 参考 | TCH-2 |
