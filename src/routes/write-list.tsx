import { useOutletContext } from 'react-router'
import type { Route } from './+types/write-list'
import type { PostCategory } from '../constants/Posts'
import { supabase } from '../utils/supabase.client'
import WritePostList from '../pages/write/WritePostList'

// 글쓰기 첫 화면(/write). 초안을 포함한 모든 글을 최근 날짜 순으로 읽는다.
export async function clientLoader() {
  const { data, error } = await supabase.from('posts').select('id, title, date, category, draft').order('date', { ascending: false }).order('slug')
  if (error) throw new Error(`글 목록을 읽지 못했다: ${error.message}`)
  return { posts: data.map((post) => ({ ...post, category: post.category as PostCategory })) }
}

export default function WriteListRoute({ loaderData }: Route.ComponentProps) {
  const { logout } = useOutletContext<{ logout: () => void }>()
  return <WritePostList posts={loaderData.posts} onLogout={logout} />
}
