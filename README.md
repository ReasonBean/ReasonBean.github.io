# Personal homepage

## 구조
```
index.html          about + news + selected publications
documents.html      learning material 목록 (검색 + 태그 필터)
notes/*.md          Markdown 노트 → 자동으로 notes/*.html 페이지가 됨
files/              PDF, 슬라이드 등 업로드
_layouts/note.html  노트 페이지 디자인 (수정 불필요)
assets/style.css    전체 디자인 (--accent 한 줄로 색 변경)
assets/main.js      다크 모드, 초록 펼치기, 문서 검색
_config.yml         Jekyll 설정 (수정 불필요)
profile.jpg, cv.pdf 직접 추가
```

## 새 노트 올리기
1. `notes/` 에 `my-note.md` 를 만들고 맨 위에 아래 헤더를 붙인다.
   ```
   ---
   layout: note
   title: "노트 제목"
   date: 2026-12-01
   tags: [notes, R]
   ---
   ```
2. 본문은 Markdown. 수식은 `$$...$$` (문장 안/별도 줄 모두), 코드는 ```` ```r ```` 블록.
3. `documents.html` 에서 `<li>` 블록 하나를 복사해 링크를 `notes/my-note.html` 로 바꾼다.

## PDF / 슬라이드 올리기
`files/` 에 업로드하고 `documents.html` 에서 링크를 `files/파일명.pdf` 로 건다.
