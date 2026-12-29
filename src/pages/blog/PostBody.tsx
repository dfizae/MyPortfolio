// md로 만든 글 본문. 글 상세와 글쓰기 화면의 미리보기가 함께 쓴다. 스타일은 App.css의 .post-body (DESIGN.md §3.3).
// HTML을 그대로 넣는 곳은 여기 하나다. html에는 주인만 쓸 수 있는 글의 md를 renderMarkdown으로 바꾼 것만 넘긴다.
export default function PostBody({ html }: { html: string }) {
  return <div className="post-body" dangerouslySetInnerHTML={{ __html: html }} />
}
