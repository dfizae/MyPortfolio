// md를 글 본문 HTML로 바꾼다. 글 상세(서버의 getPost)와 글쓰기 화면의 미리보기(브라우저)가 함께 써서 두 화면의 결과가 같다.
// 파서와 하이라이터가 커서, 쓰는 곳에서 쓰는 순간에 import()로 불러온다. 파일 맨 위에서 불러오면 서버는 글 목록 같은 다른 화면도
// 새로 뜰 때 언어 문법 파일 190여 개를 읽고(색을 넣는 언어는 그중 기본 37개), 브라우저는 방문자 모두가 파서를 받는다.
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeHighlight from 'rehype-highlight'
import rehypeStringify from 'rehype-stringify'

// md 안의 HTML 태그는 remark-rehype가 버리므로 화면에 들어가지 않는다.
// 언어를 적은 코드 블록은 rehype-highlight가 낱말마다 문법 클래스(hljs-*)를 붙인다. 색은 App.css의 .post-body가 정한다(DESIGN.md §3.3).
// 모르는 언어는 오류 없이 글자 그대로 둔다.
export async function renderMarkdown(markdown: string): Promise<string> {
  return String(
    await unified()
      .use(remarkParse)
      .use(remarkGfm)
      .use(demoteTopHeadings)
      .use(remarkRehype)
      .use(rehypeHighlight)
      .use(rehypeStringify)
      .process(markdown),
  )
}

type MarkdownNode = { type: string; depth?: number; children?: MarkdownNode[] }

// 본문에 쓴 `#`(h1)을 `##`(h2)로 그린다. 페이지의 h1은 글 제목 하나만 둔다(DESIGN.md §3.3).
function demoteTopHeadings() {
  return function demote(node: MarkdownNode) {
    if (node.type === 'heading' && node.depth === 1) node.depth = 2
    node.children?.forEach(demote)
  }
}
