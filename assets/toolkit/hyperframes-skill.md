# HyperFrames 스킬 실습 — 10초 카드의 등장 순서 지시하기

도서관 이용 안내를 예로 든다. HyperFrames 스킬을 불러올 수 있는 에이전트에 아래 문장을 보낸다.

## 복사할 지시문

```text
HyperFrames 스킬로 도서관에서 읽은 책을 어디에 놓는지 알려 주는 16:9 메시지 카드 L02를 만들어 줘.
처음 2초에는 제목 ‘읽은 책은 어디에?’만 보이게 해. 2초가 되면 작은 책 그림을 선반으로 옮기고, 3초부터는 ‘반납 선반에 놓아 주세요’가 한눈에 보이게 해.
10초가 될 때까지 답을 같은 자리에 유지해. 카드에는 나중에 내레이션을 붙일 거야. 편집 가능한 프로젝트와 무음 MP4, 5초 지점의 스틸 한 장을 줘.
```

## 결과 확인

첫 프레임에는 질문이, 5초 스틸에는 답이 보여야 한다. MP4를 끝까지 재생하며 답을 한 번 소리 내어 읽어 본다.

## 관련 자료

- [스킬 안내](https://hyperframes.heygen.com/quickstart)
- [스킬 원본 Git](https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes/SKILL.md)
