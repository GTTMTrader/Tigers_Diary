# 줄공이 야구일기 인계 문서

"불러와"라고 하면 이 파일부터 읽고 이어서 작업한다.

- 저장소: GTTMTrader/Tigers_Diary, 주소: https://gttmtrader.github.io/Tigers_Diary/
- 화면: 순수 HTML/CSS/JS (빌드 없음). index.html, app.css, app.js(화면), pet.js(키우기·오각형), duo.js(질문·찌르기), store.js(저장), firebase.js(둘이 쓰는 모드), data.js(경기·선수 기록), questions.js(질문)
- 저장: 전용 Firebase 프로젝트 tigers-diary-e7b84, 경로 tiger/main/{members,diary,answers,shared}. 규칙은 firestore.rules 형식이고, 실제 이메일은 콘솔에만 있다 (저장소 파일을 그대로 붙여넣으면 로그인이 막히니 EMAIL_1, EMAIL_2를 바꿀 것).
- github.io 주소에서만 로그인 모드로 동작. 그 밖의 주소는 혼자 보는 미리보기.
- 버전을 올릴 때: config.js, version.json, sw.js 세 곳을 같은 숫자로.
- questions.js는 모두 야구 질문(커플 질문은 넣지 않는다). 201개를 다 쓰면(2027-07-13부터) 87번째부터 다시 돈다. 반드시 맨 뒤에만 추가. 앞 순서가 바뀌면 질문이 어긋난다.
- 경험치는 두 사람의 기록에서 계산한다(pet.js의 pets). 저장된 레벨 값은 없다.
- 남은 일: 경기 결과·라인업 자동 수집, 앱이 꺼져 있을 때 찌르기 알림(푸시 서버 필요), 일기 사진, 안드로이드 APK(PWA를 TWA로 감싸기)
- 그림 원본: art/ 폴더의 char.js, layers.js, scene.js

## 선수 기록 출처 (2026 최종)
- data.js의 BAT(타자)·PIT(KIA 투수)·OPIT(상대 투수)는 손으로 옮긴 값. 자동 갱신은 아직 없다.
- BAT.slg가 없으면 오각형을 그리지 않고, sb가 없으면 주루만 비운다. n은 화면에 보이는 기준 설명.
- PIT·OPIT의 bb는 볼넷만(몸에 맞는 공 제외). 수비·송구는 공개 기록이 없어 직접 매긴다.

## 스토브리그 (stove.js)
- STOVE.at이 바뀌면 홈 배너에 "새 소식"이 다시 뜬다. 소식을 고칠 때 at과 news(다섯 개)를 같이 바꾼다.
- 홈의 넓은 배너는 STOVE.end까지만 보이고, 그 뒤에는 작은 난로 아이콘만 남는다. 기록은 순위 탭의 "이적"에도 있다.
- 새로고침 버튼(stoveRefresh)은 구글 뉴스 RSS를 rss2json.com(키 없는 무료)으로 읽어 기사 제목을 보여주고, 올라와 있는 stove.js도 다시 읽는다. 기사 제목은 정리된 기록에 자동으로 섞지 않는다. 그래서 stove.js는 실행만으로 STOVE와 AWAY가 나와야 하고, 다른 파일의 함수를 바로 부르면 안 된다.
- AWAY에 있는 선수는 2027년 일기의 선수 고르기에서 빠진다. 지난 기록은 그대로 둔다.
- 자료: 구단 발표 기사와 나무위키 스토브리그 문서.

## 굿즈 (goods.js)
- 유니폼, 호통이(노란 응원 막대), V13 배지, 깃발, 타월, 사인볼. 그림은 art/layers.js의 i_g_*이고 구단 로고와 마스코트는 쓰지 않는다. python3 art/one.py i_g_uni 처럼 뽑는다.
- 홈에 거는 유니폼 선수는 pet.uni에 저장되고 둘이 같이 쓴다. 고를 수 있는 선수는 UNI 목록.
- 화면마다 붙는 소품은 DEC에서 정한다.

## 미니 야구 (mini.js, minidata.js)
- minidata.js: 9개 팀 선수(2026 기록)와 타구 계산(MP). 화면과 따로라 node로 수천 경기 돌려 비율을 맞출 수 있다.
- mini.js: 화면·입력. 그림은 캔버스에 직접 그리고 배경만 img/day.webp·night.webp를 쓴다.
- 스윙은 공이 홈에 닿기 0.07초 전이 정확한 타이밍. 쉬움은 타이밍만, 보통은 조준까지.
- 기록은 mem.mg에 최댓값으로 합쳐진다(s 연습 최고점, d 최장 비거리, w/l/e 승패무). 경험치는 care.m, 하루 두 판까지 10씩.

## 훈련 게임 (train.js)
- 능력마다 두 개씩 10개. 하루 5번까지 능력치가 오르고(LIM.t) 그 뒤는 연습. 점수 60% 이상이면 2, 아니면 1이 care.t에 쌓인다.
- 반응은 반드시 pointerdown으로 받는다(click은 손을 뗄 때 와서 늦게 느껴진다). 채점은 화면에 보이던 위치로 한다.
- 능력치는 48쯤부터 천천히 오른다(pet.js의 pets).
