# 줄공이 야구일기 인계 문서

"불러와"라고 하면 이 파일부터 읽고 이어서 작업한다.

- 저장소: GTTMTrader/Tigers_Diary, 주소: https://gttmtrader.github.io/Tigers_Diary/
- 화면: 순수 HTML/CSS/JS (빌드 없음). index.html, app.css, app.js(화면), pet.js(키우기·오각형), duo.js(질문·찌르기), store.js(저장), firebase.js(둘이 쓰는 모드), data.js(경기·선수 기록), questions.js(질문)
- 저장: Firebase 프로젝트 study-duo-dae68 (우리의 공부와 공용), 경로 tiger/main/{members,diary,answers,shared}. 규칙은 firestore.rules 전체를 게시한다. 우리의 공부 규칙이 함께 들어 있으므로 지우면 안 된다.
- github.io 주소에서만 로그인 모드로 동작. 그 밖의 주소는 혼자 보는 미리보기.
- 버전을 올릴 때: config.js, version.json, sw.js 세 곳을 같은 숫자로.
- questions.js는 반드시 맨 뒤에만 추가. 앞 순서가 바뀌면 질문이 어긋난다.
- 경험치는 두 사람의 기록에서 계산한다(pet.js의 pets). 저장된 레벨 값은 없다.
- 남은 일: 경기 결과·라인업 자동 수집, 앱이 꺼져 있을 때 찌르기 알림(푸시 서버 필요), 일기 사진, 안드로이드 APK(PWA를 TWA로 감싸기)
- 그림 원본: art/ 폴더의 char.js, layers.js, scene.js
