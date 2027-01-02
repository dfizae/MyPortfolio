// Supabase가 만든 DB 타입에서 쓰는 부분만 남겼다. 테이블을 바꾸면(supabase/migrations) 같이 고친다.
export type Database = {
  __InternalSupabase: { PostgrestVersion: '17.2' }
  public: {
    Tables: {
      posts: {
        Row: {
          id: string
          slug: string
          title: string
          date: string
          category: string
          summary: string
          body: string
          pinned: boolean
          draft: boolean
          thumbnail: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          slug: string
          title: string
          date: string
          category: string
          summary: string
          body?: string
          pinned?: boolean
          draft?: boolean
          thumbnail?: string | null
        }
        Update: Partial<Database['public']['Tables']['posts']['Insert']>
        Relationships: []
      }
      // 글의 조회수와 좋아요 수. 표는 직접 읽지 못하고 아래 함수로만 읽고 올린다.
      post_stats: {
        Row: { post_id: string; views: number; likes: number }
        Insert: { post_id: string; views?: number; likes?: number }
        Update: { views?: number; likes?: number }
        Relationships: []
      }
    }
    Views: Record<never, never>
    Functions: {
      is_owner: { Args: Record<PropertyKey, never>; Returns: boolean }
      get_post_stats: { Args: { post_slug: string }; Returns: { views: number; likes: number }[] }
      record_post_view: { Args: { post_slug: string }; Returns: { views: number; likes: number }[] }
      like_post: { Args: { post_slug: string; liked: boolean }; Returns: { views: number; likes: number }[] }
    }
    Enums: Record<never, never>
    CompositeTypes: Record<never, never>
  }
}
