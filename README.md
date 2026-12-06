# Clearance Level: [REDACTED] · 보안 등급: [편집됨]

**Play / 플레이: https://clearance-redacted.github.io/**

An unofficial SCP Foundation fan game. You are drawn at random into the Foundation — most likely as Class-D, sometimes as a researcher or a Mobile Task Force operative, very rarely as an O5 Council member or a cooperative anomaly — and play from the day that connection begins until the day it ends. What you can read depends on your clearance: low-clearance personnel see `█████`; the personnel file is declassified at the end.

SCP 재단 세계관 기반 비공식 팬 게임. 무작위 신분(대개 D계급, 가끔 연구원·기동특무부대원, 아주 드물게 O5 평의회 위원이나 재단 협력 SCP)으로 재단과 연결된 날부터 그 연결이 끊기는 날까지를 진행합니다. 보안 등급이 낮으면 기록의 일부가 `█████`로 가려지고, 끝나면 기밀 해제된 인사 기록이 나옵니다.

- Korean / English, no sign-up, no server, nothing sent anywhere. 한국어·영어, 가입·서버 없음.
- `?seed=XXXX-XXXX` replays the same file; the share text includes it.

## Run locally / 실행

It is a static site with no build step. Serve this folder with any static file server and open it in a browser, for example:
빌드 단계가 없는 정적 사이트입니다. 아무 정적 파일 서버로 이 폴더를 열면 됩니다.

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```


## License / 라이선스

- Game content (`content/`, `CREDITS.md`, all narrative and interface text): **CC BY-SA 3.0** (`LICENSE-CONTENT`). Based on the SCP Foundation (https://scpwiki.com) and its authors; article credits are in `CREDITS.md` and on the in-game Credits screen.
- Code: **MIT** (`LICENSE`).
- Not affiliated with, endorsed by, or sponsored by the SCP Wiki or its staff.
