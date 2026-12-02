# ffmpeg-skill 실습 — 대사가 끝난 뒤에 카드를 붙이기

작업 폴더에 진행자가 말하는 영상 `L01.mp4`, 무음 카드 `L02.mp4`, 카드 내레이션 `L02_voice.wav`를 넣는다. 세 이름은 내 파일에 맞춰 바꾼다.

## 복사할 지시문

```text
ffmpeg-skill로 진행자 영상 뒤에 안내 카드를 붙여 줘. 먼저 세 파일의 길이와 음성 트랙을 읽어 알려 줘.
L01의 마지막 음절이 끝난 뒤 L02로 넘어가고, 카드 시작 0.3초 뒤부터 L02_voice.wav가 들리게 해. 목소리가 카드보다 길면 얼마나 모자란지 먼저 짚고 문장을 줄일 곳을 제안해 줘.
원본을 보존하고 조립한 MP4를 새 이름으로 저장해. 두 신의 경계 시각과 마지막 음성이 끝나는 시각도 적어 줘.
```

## 결과 확인

경계 1초 전부터 이어 들어 본다. 진행자의 마지막 음절과 카드 내레이션의 첫 음절이 각각 들리는지 확인한다.

## 관련 자료

- [스킬 안내](https://github.com/kajisho5/ffmpeg-skill/blob/main/skills/ffmpeg-skill/SKILL.md)
- [스킬 원본 Git](https://github.com/kajisho5/ffmpeg-skill)
