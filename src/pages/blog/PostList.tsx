import type { PostSummary } from '../../constants/Posts'
import PostListItem from './PostListItem'

// 글을 선으로 나눈 행 목록으로 보여 준다. 글 목록 화면과 홈의 최근 글이 함께 쓴다.
export default function PostList({ posts }: { posts: PostSummary[] }) {
  return (
    <ul className="w-full divide-y divide-line border-b border-line">
      {posts.map((post) => (
        <PostListItem key={post.slug} post={post} />
      ))}
    </ul>
  )
}
