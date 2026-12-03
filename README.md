# Listening Studio

음원과 스크립트로 **발음 · 어휘 · 듣기**를 공부하는 웹앱(PWA)입니다. 폰·태블릿·PC 브라우저에서 열고 홈 화면에 설치해 쓸 수 있어요.

**앱 열기:** https://alwayssei.github.io/listening-studio/

## 주요 기능
- **자료 추가:** 웹 주소(NPR 등), 내 음원 파일 + 스크립트(.txt), 직접 녹음
- **AI 받아쓰기:** 스크립트가 없는 음원이나 녹음을 브라우저 안에서 Whisper로 받아써요
- **스크립트 싱크:** 음원에 맞춰 단어 / 구 / 문장 단위로 스크립트가 나타나요 (AI 정밀 싱크 지원)
- **수준별 학습**
  - 초급: 발음 주의 단어·구(원음 / 발음 듣기) + 주요 단어·구문 → 스크립트 듣기
  - 중급: 주요 단어·구문 → 스크립트 듣기
  - 고급: 음원만 듣기 / 스크립트 동시 표시
- **학습:** 단어·구문 카드, 따라 읽기 + 발음 평가, 문법, 빈칸 퀴즈, 받아쓰기, 내 단어장(CSV)
- **AI 해설(선택):** 설정에 Claude API 키를 넣으면 한국어 뜻·발음 기호·문법 설명·요약을 채워요

## 설치
- Android(Chrome): 화면의 "앱으로 설치" 버튼, 또는 메뉴 ⋮ → 앱 설치
- iPhone·iPad(Safari): 공유 버튼 → "홈 화면에 추가"

한 번 연 뒤에는 오프라인에서도 열리고, 음성 인식 모델(약 100MB)은 처음 쓸 때 한 번 받아 기기에 저장돼요.

## 데이터와 백업
자료·단어장·API 키는 모두 사용자의 브라우저(IndexedDB/localStorage)에만 저장되고, 이 저장소나 서버로 전송되지 않아요.
기기·브라우저마다 따로 저장되므로, 라이브러리 화면의 **백업 · 불러오기**로 옮기세요.
- **백업 파일 만들기:** 음원·스크립트·싱크·수정 이력·AI 해설·단어장·학습 기록을 `.zip` 하나로 저장 (API 키 제외)
- **백업 파일 불러오기:** *합치기*(같은 자료는 더 최근 것을 유지) 또는 *전체 바꾸기*

## 사용한 오픈소스
- [transformers.js](https://github.com/huggingface/transformers.js) 3.5.1 (Apache-2.0) · onnxruntime-web (MIT) — `lib/`
- [subtlex-word-frequencies](https://github.com/words/subtlex-word-frequencies) (ISC) — `lib/wordfreq.js`
- 음성 인식 모델: [onnx-community/whisper-base_timestamped](https://huggingface.co/onnx-community/whisper-base_timestamped)
