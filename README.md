# AI로 동영상 만들기 — 실전 강의 교안

형이 직접 만든 동영상 제작 과정을 강의로 정리한 교안. 7강 + 실전 예시.

- **라이브 사이트**: https://video-lecture-wine.vercel.app
- **교안 원문**: [content.md](content.md)

## 구성

| 파일 | 설명 |
|---|---|
| `index.html` | HTML 슬라이드 사이트 — 하단 페이지 넘기기 (이전/다음, 점, 방향키), 글자 크기 조절 |
| `content.md` | 교안 전체 원문 (7강 + 실전 예시) |
| `assets/cards/` | 정본 메시지 카드 6개 (S03/S05/S07/S10/S12/S14, Jisoo 버전, 무음) + S03 음성 버전 |
| `assets/stills/` | 장면 스틸 (S01/S02/S11) + 콘티 페이지 미리보기 |
| `assets/test_ko_sohee.wav` | 로컬 TTS 샘플 — Qwen3-TTS Sohee, 한국어 5.6초 |

## 강의 목차

1강 필요한 도구 정의 / 2강 콘티짜기 / 3강 AI 영상 생성 / 4강 메시지 카드·모션그래픽 /
5강 소리 / 6강 편집·조립 / 7강 실전·실습 + 실전 예시

## 관리

- GitHub 퍼블릭 레포: https://github.com/kaura24/ai-video-lecture
- Vercel 배포: https://video-lecture-wine.vercel.app (정적 사이트, `vercel --prod`로 재배포)
- 디자인 참고: `NEW_PRESENTATION/storyboard.html`의 웜 페이퍼(#f2efe8)·잉크·KB 노랑(#ffcc00) 팔레트, `native_message_cards/`의 다크 카드 스타일
