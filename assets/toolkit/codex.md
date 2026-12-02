# OpenAI Codex 실습 — 콘티에 적힌 버전과 실제 파일 맞춰 보기

콘티와 클립이 들어 있는 연습 폴더에서 Codex를 연다. 예를 들어 콘티 `edit-list.csv`에는 `scene_id,version,file` 세 열을 둔다.

## 복사할 지시문

```text
edit-list.csv의 순서대로 파일을 찾아서 검수표를 만들어 줘. 각 행에 신 ID, 지정 버전과 파일명, 실제 파일 유무, 읽어 본 재생 길이를 적어 줘.
같은 L02 신의 이전 버전이 폴더에 있어도 콘티에 지정한 파일을 기준으로 해. 지정 파일이 없으면 그 행에 ‘누락’이라고 써 줘. 원본을 그대로 보존하고 결과는 review.md에 써 줘.
```

## 결과 확인

검수표의 첫 행과 마지막 행을 콘티에 직접 대조한다. 이름이 비슷한 이전 버전이 지정 파일 자리를 채우지 않았는지 확인한다.

## 관련 자료

- [CLI 안내](https://developers.openai.com/codex/cli/)
- [CLI 원본 Git](https://github.com/openai/codex)
