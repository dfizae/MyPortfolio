import { getThumbnailUrl } from '../../constants/Posts'

// 글의 썸네일 그림 (DESIGN.md §7 글 목록 행): 3:2로 잘라 채운다. 너비는 쓰는 자리가 className으로 정한다.
// 꾸밈이라 읽지 않게 한다(빈 alt). 글의 이름은 옆의 제목이 맡는다.
// 화면 아래쪽에 놓이는 목록과 카드에서는 가까워질 때 받고(lazy), 글 상세의 제목 옆처럼 처음부터 보이는 자리는 바로 받는다.
export default function PostThumbnail({ fileName, className, lazy = true }: { fileName: string; className: string; lazy?: boolean }) {
  return (
    <img
      src={getThumbnailUrl(fileName)}
      alt=""
      width={480}
      height={320}
      loading={lazy ? 'lazy' : undefined}
      decoding="async"
      className={`aspect-3/2 shrink-0 rounded-lg border border-line bg-ink/5 object-cover ${className}`}
    />
  )
}
