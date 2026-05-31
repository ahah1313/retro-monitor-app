# VM-1401 RetroMemo

> [English](README.md) | 한국어

레트로 CRT 모니터 디자인의 항상 위에 떠있는 메모 앱. 성격 있는 로봇이 함께 삽니다.

> Electron 기반 macOS / Windows 앱

---

## 스크린샷

| 부팅 | 기본 화면 (GREEN) | AMBER | ICE |
|---|---|---|---|
| ![boot](assets/boot.png) | ![main](assets/main.png) | ![amber](assets/amber.png) | ![ice](assets/ice.png) |

| 수면 모드 | 팩맨 장난 | 디가우스 장난 |
|---|---|---|
| ![sleep](assets/sleep.png) | ![pacman](assets/pacman.png) | ![degauss](assets/Degauss.png) |

---

## 설치 & 실행

```bash
git clone https://github.com/ahah1313/retro-monitor-app.git
cd retro-monitor-app
npm install
npm start
```

빌드:

```bash
# macOS
npm run build:mac

# Windows
npm run build:win
```

`dist/` 폴더에 앱이 생성됩니다.

---

## 주요 기능

- **부팅 시퀀스** — 레트로 터미널 스타일 부팅 애니메이션 + Prank Mode 선택
- **인광 색상 테마** — `Cmd+K` / `Ctrl+K`로 GREEN / AMBER / ICE 전환
- **로봇 반응** — 타이핑, 붙여넣기, 방치, 글자 수 마일스톤마다 반응
- **수면 모드** — 1분 30초 방치 시 EKG 파형 → 플랫라인 시퀀스
- **팩맨 장난** — Prank Mode 활성화 시 로봇이 텍스트를 잡아먹음
- **디가우스 장난** — EMO 로봇 캐릭터가 화면을 떠다님
- **영수증 프린트** — `Cmd+P` / `Ctrl+P`로 dot-matrix 프린터 사운드와 함께 클립보드 복사
- **자동 저장** — 입력 멈춘 후 0.6초 뒤 자동 저장

단축키 및 전체 기능 설명은 [FEATURES.md](FEATURES.md)를 참고하세요.

---

## 기술 스택

| | |
|---|---|
| Electron | 항상 위에 떠있는 프레임리스 창 |
| Web Audio API | 타이핑 / 프린터 / 심박동 사운드 (실시간 생성) |
| Canvas API | 픽셀 로봇, EMO 캐릭터, EKG 파형 |
| CSS Variables | 인광 색상 테마 시스템 |

---

## 저장 위치

| OS | 경로 |
|---|---|
| macOS | `~/Library/Application Support/RetroMemo/memo.txt` |
| Windows | `%APPDATA%\RetroMemo\memo.txt` |
