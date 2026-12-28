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
    }
    Views: Record<never, never>
    Functions: {
      is_owner: { Args: Record<PropertyKey, never>; Returns: boolean }
    }
    Enums: Record<never, never>
    CompositeTypes: Record<never, never>
  }
}
