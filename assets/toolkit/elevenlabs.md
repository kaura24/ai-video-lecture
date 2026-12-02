# ElevenLabs 실습 — 카드 길이에 맞는 한국어 내레이션 고르기

ElevenLabs의 Text to Speech에서 한국어를 지원하는 모델과 사용 가능한 목소리를 하나 고른다. 아래 두 문장을 한 번씩 별도로 합성해 같은 조건으로 비교한다.

## 복사할 지시문

첫 번째 낭독

```text
읽은 책은 반납 선반에 놓아 주세요.
```

두 번째 낭독

```text
다 읽은 책은, 이쪽 반납 선반에 놓아 주세요.
```

## 결과 확인

두 파일을 각각 10초 카드 시작 0.3초 뒤에 놓고 들어 본다. ‘반납 선반’이 분명하게 들리고 끝에 읽을 여유가 남는 쪽을 고른다. 재사용을 위해 문장, 목소리, 모델 이름을 기록한다.

## 관련 자료

- [공식 TTS 문서](https://elevenlabs.io/docs/overview/capabilities/text-to-speech)
- [공식 Python SDK Git](https://github.com/elevenlabs/elevenlabs-python)
- [강의 예시 Git](https://github.com/kaura24/ai-video-lecture/blob/main/assets/toolkit/elevenlabs.md)
