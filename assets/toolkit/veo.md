# Google Veo 실습 — 짧은 대사와 입모양을 한 번에 지시하기

Veo를 제공하는 제작 화면에서 소리 생성을 지원하는 모델과 모드를 고른다. 화면이 제공하는 클립 길이에 맞춰 한 문장으로 연습한다.

## 복사할 지시문

```text
작은도서관의 밝은 실내. 남색 앞치마를 입은 진행자가 카메라를 보고 반납 선반을 손으로 가리킨다. 허리 위까지 보이는 고정 숏.
진행자가 한국어로 또박또박 한 번 말한다. “읽은 책은 여기에 놓아 주세요.” 대사를 다 한 뒤 입을 다물고 선반을 바라본다. 조용한 실내 공기 소리와 책을 놓는 작은 소리가 들린다.
```

## 결과 확인

문장을 받아 적고 원문과 비교한다. 소리를 끄고 입이 멈추는 지점을 확인한 뒤 소리를 켜서 마지막 음절과 맞는지 본다. SDK 링크는 개발용 클라이언트다.

## 관련 자료

- [모델 소개](https://deepmind.google/models/veo/)
- [공식 API용 SDK Git](https://github.com/googleapis/python-genai)
- [강의 예시 Git](https://github.com/kaura24/ai-video-lecture/blob/main/assets/toolkit/veo.md)
