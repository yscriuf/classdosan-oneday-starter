# classdosan-oneday-starter

바이브코딩 원데이 클래스 진행용 스타터 패키지입니다. 이 폴더를 Claude Code에서 열면, Claude가 `CLAUDE.md`를 읽고 수업을 단계별로 안내합니다.

## 시작하는 법
1. Claude Code Desktop을 설치하고 로그인합니다.
2. 빈 `my-service` 폴더를 만들고, 새 Claude Code 세션에서 그 폴더를 엽니다.
3. Claude에 이렇게 부탁하세요:
   > 이 폴더에 수업 패키지를 받아줘. 폴더에 자동 생성된 숨김 파일이 남아 clone이 안 되면 그것들을 정리하고 현재 폴더에 그대로 flat하게 받아줘: https://github.com/yscriuf/classdosan-oneday-starter.git
   > 다 받으면 이 폴더의 CLAUDE.md를 읽고, 거기 적힌 안내대로 수업을 첫 단계부터 시작해줘.

   Claude가 `git clone https://github.com/yscriuf/classdosan-oneday-starter.git .` 로 **현재 폴더에 flat하게** 받아 수업을 시작합니다. (끝의 `.`이 "현재 폴더로"라는 뜻 — 하위 폴더를 만들지 않아야 루트 `CLAUDE.md`가 자동 로드됩니다.)

   > ⚠️ `git clone … .`은 **폴더가 비어 있어야** 됩니다. Finder로 폴더를 열어봤거나 편집기가 파일을 만들어 `.DS_Store`·`.claude/` 등이 있으면 `destination path '.' already exists and is not an empty directory`로 거부됩니다 — 위처럼 부탁하면 Claude가 정리 후 받습니다.
4. 이후 Claude의 안내를 따라가면 됩니다. (Claude가 받기만 하고 멈췄다면 "CLAUDE.md 읽고 수업 시작해줘"라고 한 줄 보내세요 — 같은 세션에서 새로 받은 `CLAUDE.md`는 자동으로 읽히지 않습니다.)

> `steps/`, `PROGRESS.md`, 진행 규칙, 이 안내는 수업이 끝나면 정리(삭제)됩니다.

## 들어 있는 것
- 첫 화면(`/`)이 곧 내 업무 도구입니다. 비밀번호 화면(`/login`)을 뺀 사이트 전체가 임시 비밀번호로 잠겨 있습니다(`proxy.ts`). 비밀번호를 달고 싶지 않으면 Claude에게 그렇게 말하면 잠금 없이 올려 줍니다(`lib/service.ts`의 `LOCKED`).
- `.claude/skills/` — Claude가 따르는 틀입니다. `pretty-design`은 화면 디자인, `visualize-prd`는 "아티팩트로 시각화해줘"라고 했을 때 그리는 틀입니다.
- `service-prd.md` — 수업 중에 만드는 기획서입니다. 만들 것은 전부 이 문서를 근거로 합니다.
- `.env` — 배포 토큰(`VERCEL_TOKEN`)과 임시 비밀번호(`APP_PASSWORD`)를 적는 파일입니다. 수업 첫 단계에서 Claude가 빈 파일로 만들어 줍니다. 내 컴퓨터에만 있고 git과 Vercel에는 올라가지 않습니다.
