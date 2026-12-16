/// <reference types="node" />
// content/posts/*.md를 읽는다. 서버(빌드, 요청을 받는 loader)에서만 실행되고 브라우저 번들에는 들어가지 않는다.
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeStringify from 'rehype-stringify'
import { POST_CATEGORIES, POST_CATEGORY_IDS, type Post, type PostCategory, type PostSummary } from '../constants/Posts'

// 글 원문(키: 파일 경로, 값: md 텍스트). Vite가 서버 번들에 넣는다.
// 요청 때 렌더링하는 서버(Vercel 함수)에는 content/ 폴더가 함께 올라간다는 보장이 없어 fs로 읽지 않는다.
const BUNDLED_POSTS = import.meta.glob<string>(['../../content/posts/*.md', '!../../content/posts/_*.md'], {
  query: '?raw',
  import: 'default',
  eager: true,
})

type ReadOptions = {
  // 주면 번들에 든 글 대신 이 폴더의 md를 읽는다 (테스트용).
  dir?: string
  // true면 draft: true인 글도 포함한다. loader는 import.meta.env.DEV를 넘긴다.
  includeDrafts?: boolean
}

type ParsedPost = { summary: PostSummary; draft: boolean; body: string }

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const DATE = /^\d{4}-\d{2}-\d{2}$/

function fail(file: string, message: string): never {
  throw new Error(`content/posts/${file}: ${message}`)
}

// YAML은 따옴표 없는 2026-11-23을 Date로 읽으므로 문자열로 되돌린다.
function toDateString(file: string, value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value.toISOString().slice(0, 10)
  if (typeof value === 'string' && DATE.test(value)) return value
  return fail(file, 'date는 YYYY-MM-DD로 쓴다')
}

function requireText(file: string, data: Record<string, unknown>, key: string): string {
  const value = data[key]
  if (typeof value !== 'string' || value.trim() === '') fail(file, `${key}가 비어 있다`)
  return value.trim()
}

function optionalFlag(file: string, data: Record<string, unknown>, key: string): boolean {
  const value = data[key]
  if (value === undefined) return false
  if (typeof value !== 'boolean') fail(file, `${key}는 true 또는 false로 쓴다`)
  return value
}

// md 원문 하나의 frontmatter를 검증한다. 형식이 틀리면 파일 이름과 함께 오류를 던져 빌드를 멈춘다.
function parseFile(file: string, raw: string): ParsedPost {
  const slug = file.slice(0, -'.md'.length)
  if (!SLUG.test(slug)) fail(file, '파일 이름은 영문 소문자, 숫자, 하이픈만 쓴다 (주소가 된다)')

  const { data, content } = matter(raw)
  const category = data.category
  if (typeof category !== 'string' || !POST_CATEGORY_IDS.includes(category)) {
    fail(file, `category는 ${POST_CATEGORY_IDS.join(', ')} 중 하나로 쓴다`)
  }

  return {
    summary: {
      slug,
      title: requireText(file, data, 'title'),
      date: toDateString(file, data.date),
      category: category as PostCategory,
      summary: requireText(file, data, 'summary'),
      pinned: optionalFlag(file, data, 'pinned'),
    },
    draft: optionalFlag(file, data, 'draft'),
    body: content,
  }
}

// _로 시작하는 파일(_template.md 등)은 글로 읽지 않는다.
function readAll({ dir, includeDrafts = false }: ReadOptions): ParsedPost[] {
  const sources: [file: string, raw: string][] = dir
    ? fs.readdirSync(dir).filter((file) => file.endsWith('.md')).map((file) => [file, fs.readFileSync(path.join(dir, file), 'utf8')])
    : Object.entries(BUNDLED_POSTS).map(([filePath, raw]) => [path.basename(filePath), raw])
  return sources
    .filter(([file]) => !file.startsWith('_'))
    .map(([file, raw]) => parseFile(file, raw))
    .filter((post) => includeDrafts || !post.draft)
    .sort((a, b) => b.summary.date.localeCompare(a.summary.date) || a.summary.slug.localeCompare(b.summary.slug))
}

// 글 요약 목록. 최근 날짜 순.
export function getPostSummaries(options: ReadOptions = {}): PostSummary[] {
  return readAll(options).map((post) => post.summary)
}

// 글 주소(slug) 목록. 라우트 등록(routes.ts)과 미리 만들 주소 목록(react-router.config.ts)에 쓴다.
export function getPostSlugs(options: ReadOptions = {}): string[] {
  return readAll(options).map((post) => post.summary.slug)
}

// 위쪽 메뉴에 보일 분류. 분류마다 글이 minPostsForNav편 이상일 때만 넣는다.
export function getNavCategoryIds(options: ReadOptions = {}): PostCategory[] {
  const posts = getPostSummaries(options)
  return POST_CATEGORIES.filter((c) => posts.filter((p) => p.category === c.id).length >= c.minPostsForNav).map((c) => c.id)
}

// 글 하나를 본문 HTML, md 원문과 함께 돌려준다. 없으면 null.
export async function getPost(slug: string, options: ReadOptions = {}): Promise<Post | null> {
  const found = readAll(options).find((post) => post.summary.slug === slug)
  if (!found) return null
  const html = String(
    await unified().use(remarkParse).use(remarkGfm).use(remarkRehype).use(rehypeStringify).process(found.body),
  )
  return { ...found.summary, html, markdown: found.body.trim() }
}
