# Qwen3-TTS 실습 — Sohee로 한 문장을 로컬 WAV로 만들기

Qwen3-TTS를 실행할 수 있는 로컬 환경에서 진행한다. 강의의 `test_ko_sohee.wav`는 같은 프리셋으로 만든 소리 예시다.

## 복사할 지시문

```text
Qwen/Qwen3-TTS-12Hz-0.6B-CustomVoice를 사용해 “읽은 책은 반납 선반에 놓아 주세요.”를 읽어 줘.
generate_custom_voice의 화자는 Sohee, 언어는 Korean으로 지정해. 생성기가 돌려준 샘플레이트로 L02_sohee.wav를 저장하고, 실제 음성 길이와 합성에 걸린 시간을 따로 적어 줘.
```

## 결과 확인

파일을 재생해 ‘반납 선반’이 들리는지 확인한다. 합성에 걸린 시간과 재생 길이를 비교해야 내 컴퓨터에서 다음 카드를 만드는 데 걸릴 시간을 가늠할 수 있다.

## 관련 자료

- [공식 모델 카드](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-0.6B-CustomVoice)
- [추론 코드 Git](https://github.com/QwenLM/Qwen3-TTS)
