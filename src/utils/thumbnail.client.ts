// 글 썸네일 그림을 줄여서 Storage에 올리고, 쓰지 않게 된 그림을 지운다. 브라우저의 /write에서만 쓴다.
// 그림은 post-images 버킷에 쌓인다. 글을 저장할 때 바뀌기 전의 그림을, 글을 지울 때 그 글의 그림을 지운다(src/routes/write-post.tsx).
import { POST_IMAGE_BUCKET } from '../constants/Posts'
import { supabase } from './supabase.client'

// 올리는 그림의 긴 쪽(px). 목록에서 가장 크게 보일 때(너비 160px)의 다섯 배라 고해상도 화면과 세로로 긴 그림에도 남는다.
const MAX_SIDE = 800
const QUALITY = 0.8
// 파일 이름이 겹치지 않아 같은 주소의 내용은 바뀌지 않는다. 브라우저가 1년 동안 다시 받지 않게 한다.
const CACHE_SECONDS = '31536000'

// 가로세로 비율을 지키며 긴 쪽을 max 안으로 줄인 크기. 이미 작으면 그대로다.
export function fitWithin(width: number, height: number, max = MAX_SIDE): { width: number; height: number } {
  const scale = Math.min(1, max / Math.max(width, height))
  return { width: Math.round(width * scale), height: Math.round(height * scale) }
}

// 사진 원본(수 MB)을 그대로 올리면 글 목록이 무거워지므로 브라우저에서 줄여 WebP로 내보낸다.
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file)
  const { width, height } = fitWithin(bitmap.width, bitmap.height)
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  if (!context) throw new Error('canvas를 쓸 수 없다')
  // 투명한 곳은 JPEG에서 검게 나오므로 밝은 면의 바탕색을 먼저 깐다.
  context.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--color-surface')
  context.fillRect(0, 0, width, height)
  context.drawImage(bitmap, 0, 0, width, height)
  bitmap.close()

  const encode = (type: string) => new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, QUALITY))
  // Safari는 WebP로 내보내지 못하고 PNG를 돌려준다. 사진은 PNG가 커서 그때는 JPEG로 내보낸다.
  const webp = await encode('image/webp')
  const blob = webp?.type === 'image/webp' ? webp : await encode('image/jpeg')
  if (!blob) throw new Error('그림을 내보내지 못했다')
  return blob
}

// 그림을 줄여 올리고 저장된 파일 이름을 돌려준다. 그림으로 읽을 수 없는 파일이거나 올리지 못하면 오류를 던진다.
export async function uploadThumbnail(file: File): Promise<string> {
  const blob = await shrink(file)
  const fileName = `${crypto.randomUUID()}.${blob.type === 'image/webp' ? 'webp' : 'jpg'}`
  const { error } = await supabase.storage.from(POST_IMAGE_BUCKET).upload(fileName, blob, { contentType: blob.type, cacheControl: CACHE_SECONDS })
  if (error) throw error
  return fileName
}

// 더 쓰지 않는 그림을 지운다. 지우지 못해도 글은 이미 저장됐으므로 기록만 남기고 넘어간다(파일 하나가 저장소에 남을 뿐이다).
export async function removeThumbnail(fileName: string): Promise<void> {
  const { error } = await supabase.storage.from(POST_IMAGE_BUCKET).remove([fileName])
  if (error) console.error('쓰지 않는 썸네일을 지우지 못했다', error)
}
