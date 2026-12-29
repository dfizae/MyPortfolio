import { useEffect, useRef, useState, type ChangeEvent, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { Form, Link, useNavigation } from 'react-router'
import { Select, SelectContent, SelectItem, SelectTrigger } from '../../components/ui/select'
import { POST_CATEGORIES, POST_SLUG_PATTERN, getThumbnailUrl } from '../../constants/Posts'
import { MESSAGE } from '../../constants/Text'
import { isSamePost, parsePostForm, type PostErrors, type PostValues } from '../../utils/postForm'
import BodyTabs from './BodyTabs'
import DeletePostButton from './DeletePostButton'
import LeaveGuard from './LeaveGuard'
import { FIELD_CLASS, FILE_FIELD_CLASS, LABEL_CLASS, PLAIN_BUTTON_CLASS, PRIMARY_BUTTON_CLASS } from './styles'

type FieldProps = { id: string; label: string; hint?: string; error?: string; children: ReactNode }

// 라벨, 입력칸, 안내 문구, 오류 문구 한 묶음. 안내와 오류는 입력칸의 aria-describedby(describe)로 이어진다.
function Field({ id, label, hint, error, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={LABEL_CLASS}>{label}</label>
      {children}
      {hint && <p id={`${id}-hint`} className="text-sm text-ink-muted">{hint}</p>}
      {error && <p id={`${id}-error`} role="alert" className="text-sm font-bold text-ink">{error}</p>}
    </div>
  )
}

function describe(id: string, error: string | undefined, hasHint = false) {
  const ids = [hasHint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ')
  return { id, name: id, 'aria-invalid': Boolean(error), 'aria-describedby': ids || undefined }
}

// 썸네일 칸: 저장된 그림이나 새로 고른 그림의 미리보기, 파일 고르기, 지우기 (DESIGN.md §7 글쓰기 입력칸).
// 새 그림은 저장할 때 올라간다(write-post 라우트). 저장된 그림이 바뀌면 key가 바뀌어 새로 그려지고 고른 파일도 비워진다.
function ThumbnailField({ saved, error }: { saved: string | null; error?: string }) {
  const [kept, setKept] = useState(saved)
  const [pickedUrl, setPickedUrl] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  // 미리보기 주소는 브라우저 메모리를 잡고 있어, 다른 그림으로 바꾸거나 화면을 떠날 때 놓아 준다.
  useEffect(() => {
    if (!pickedUrl) return
    return () => URL.revokeObjectURL(pickedUrl)
  }, [pickedUrl])

  const pick = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    setPickedUrl(file ? URL.createObjectURL(file) : null)
  }
  const clear = () => {
    if (fileRef.current) fileRef.current.value = ''
    setPickedUrl(null)
    setKept(null)
    // 누른 버튼이 사라지므로 포커스를 파일 칸으로 옮겨 키보드 위치를 잃지 않게 한다.
    fileRef.current?.focus()
  }
  const previewUrl = pickedUrl ?? (kept ? getThumbnailUrl(kept) : null)

  return (
    <Field id="thumbnailFile" label={MESSAGE.WRITE_FIELD_THUMBNAIL} hint={MESSAGE.WRITE_FIELD_THUMBNAIL_HINT} error={error}>
      {previewUrl && (
        <div className="flex flex-wrap items-center gap-4">
          <img src={previewUrl} alt="" width={480} height={320} className="aspect-3/2 w-40 rounded-lg border border-line bg-ink/5 object-cover" />
          <button type="button" onClick={clear} className={PLAIN_BUTTON_CLASS}>
            {MESSAGE.WRITE_THUMBNAIL_REMOVE}
          </button>
        </div>
      )}
      {/* 고른 그림이 있을 때만 이름을 붙여, 고르지 않았을 때 빈 파일 항목이 함께 가지 않게 한다 */}
      <input
        {...describe('thumbnailFile', error, true)}
        name={pickedUrl ? 'thumbnailFile' : undefined}
        ref={fileRef}
        type="file"
        accept="image/*"
        onChange={pick}
        className={FILE_FIELD_CLASS}
      />
      {/* 그대로 둘 그림과, 저장한 뒤 지울 수 있게 바꾸기 전의 그림 */}
      <input type="hidden" name="thumbnail" value={kept ?? ''} />
      <input type="hidden" name="savedThumbnail" value={saved ?? ''} />
    </Field>
  )
}

// 쓰는 차례: 본문을 먼저 쓰고, 다음 단계에서 글 정보(제목, 주소, 날짜, 분류, 요약, 썸네일, 공개 여부)를 정한다.
type Step = 'body' | 'info'
const STEP_ORDER: Step[] = ['body', 'info']
const STEP_TITLE: Record<Step, string> = { body: MESSAGE.WRITE_STEP_BODY, info: MESSAGE.WRITE_STEP_INFO }

type PostEditorProps = { post: PostValues; isNew: boolean; errors: PostErrors }

// 글 하나를 쓰거나 고치는 폼. 본문 단계와 글 정보 단계로 나눠 보인다 (DESIGN.md §7 글쓰기 단계).
// 폼은 하나다. 보이지 않는 단계의 칸도 그대로 남아 있어 저장할 때 두 단계의 값이 함께 간다.
// 초안은 본문 단계에서 "임시저장"으로도 저장한다. 제목과 요약은 공개할 때만 꼭 있어야 한다 (DESIGN.md §7.7).
// 저장과 삭제는 write-post 라우트의 clientAction이 맡는다.
// 입력값을 상태로 들고 있지 않아 저장에 실패해도 쓴 내용이 그대로 남는다.
export default function PostEditor({ post, isNew, errors }: PostEditorProps) {
  const navigation = useNavigation()
  const isBusy = navigation.state !== 'idle'
  const isDeleting = navigation.formData?.get('intent') === 'delete'
  const isSaving = navigation.formData !== undefined && !isDeleting

  // 단계는 이 화면 안에서만 쓴다. 새로고침하면 쓰던 내용이 사라지므로 주소에 남기지 않는다 (DESIGN.md §7.7).
  const [step, setStep] = useState<Step>('body')
  const stepTitleRef = useRef<HTMLHeadingElement>(null)
  const goTo = (next: Step) => {
    // 누른 버튼이 사라지므로 포커스를 단계 제목으로 옮긴다. 바뀐 제목을 읽어 주도록 먼저 그린 뒤에 옮긴다.
    flushSync(() => setStep(next))
    window.scrollTo(0, 0)
    stepTitleRef.current?.focus({ preventScroll: true })
  }

  // 오류가 나는 칸은 모두 글 정보 단계에 있다. 본문 단계에서 보낸 임시저장이 막히면 그 단계를 연다.
  const [shownErrors, setShownErrors] = useState(errors)
  if (errors !== shownErrors) {
    setShownErrors(errors)
    if (Object.keys(errors).length > 0) setStep('info')
  }

  // 저장이 막히면 잘못된 첫 칸으로 옮긴다. 저장 버튼은 화면 맨 아래라 위쪽 칸의 오류가 보이지 않는다.
  const formRef = useRef<HTMLFormElement>(null)
  useEffect(() => {
    if (Object.keys(errors).length > 0) formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }, [errors])

  // 저장하면 post가 저장한 값으로 바뀌므로 지금 입력값과 견주면 된다.
  // 미리보기는 본문 칸에 지금 쓰여 있는 값으로 만든다.
  const bodyRef = useRef<HTMLTextAreaElement>(null)

  const hasUnsavedChanges = () => {
    const form = formRef.current
    if (form === null) return false
    // 새로 고른 그림은 값 비교에 들어가지 않아 파일 칸에서 따로 본다.
    const picked = form.querySelector<HTMLInputElement>('input[type="file"]')?.files?.length ?? 0
    return picked > 0 || !isSamePost(parsePostForm(new FormData(form)).values, post)
  }

  return (
    <div className="flex w-full flex-col gap-8 text-ink">
      <Link to="/write" className="self-start text-sm text-ink-muted">{MESSAGE.WRITE_BACK_TO_LIST}</Link>
      {/* 화면 제목과 지금 단계 */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold md:text-4xl">{isNew ? MESSAGE.WRITE_NEW : MESSAGE.WRITE_EDIT_TITLE}</h1>
        <h2 ref={stepTitleRef} tabIndex={-1} className="text-xl font-bold focus:outline-none">
          <span className="text-ink-muted tabular-nums">{STEP_ORDER.indexOf(step) + 1}/{STEP_ORDER.length}</span> {STEP_TITLE[step]}
        </h2>
      </div>

      {/* 썸네일 그림 파일을 함께 보내려고 multipart로 보낸다 */}
      <Form id="post-form" ref={formRef} method="post" encType="multipart/form-data">
        {/* 1단계: 본문. 편집과 미리보기를 탭으로 바꿔 본다 */}
        <div hidden={step !== 'body'}>
          <BodyTabs getMarkdown={() => bodyRef.current?.value ?? ''}>
            <Field id="body" label={MESSAGE.WRITE_FIELD_BODY} hint={MESSAGE.WRITE_FIELD_BODY_HINT}>
              <textarea {...describe('body', undefined, true)} ref={bodyRef} rows={20} defaultValue={post.body} className={`${FIELD_CLASS} font-mono leading-normal`} />
            </Field>
          </BodyTabs>
        </div>

        {/* 2단계: 글 정보 */}
        <div hidden={step !== 'info'} className="flex flex-col gap-6">
          <Field id="title" label={MESSAGE.WRITE_FIELD_TITLE} error={errors.title}>
            <input {...describe('title', errors.title)} type="text" autoComplete="off" defaultValue={post.title} className={FIELD_CLASS} />
          </Field>

          {/* 주소, 날짜, 분류 */}
          <div className="grid gap-6 md:grid-cols-3">
            <Field id="slug" label={MESSAGE.WRITE_FIELD_SLUG} hint={MESSAGE.WRITE_FIELD_SLUG_HINT} error={errors.slug}>
              {/* 비워 둔 주소는 저장할 때 날짜로 채워진다(write-post 라우트). 저장된 주소가 바뀌면 칸을 새로 그려 채워진 주소를 보여 준다. */}
              <input
                key={post.slug}
                {...describe('slug', errors.slug, true)}
                type="text"
                pattern={POST_SLUG_PATTERN}
                title={MESSAGE.WRITE_FIELD_SLUG_HINT}
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                defaultValue={post.slug}
                className={FIELD_CLASS}
              />
            </Field>
            <Field id="date" label={MESSAGE.WRITE_FIELD_DATE} error={errors.date}>
              <input {...describe('date', errors.date)} type="date" required defaultValue={post.date} className={FIELD_CLASS} />
            </Field>
            <Field id="category" label={MESSAGE.WRITE_FIELD_CATEGORY} error={errors.category}>
              <Select name="category" defaultValue={post.category}>
                <SelectTrigger id="category" />
                <SelectContent>
                  {POST_CATEGORIES.map((c) => (
                    <SelectItem key={c.id} value={c.id}>{c.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>

          <Field id="summary" label={MESSAGE.WRITE_FIELD_SUMMARY} hint={MESSAGE.WRITE_FIELD_SUMMARY_HINT} error={errors.summary}>
            <textarea {...describe('summary', errors.summary, true)} rows={2} defaultValue={post.summary} className={`${FIELD_CLASS} leading-normal`} />
          </Field>

          <ThumbnailField key={post.thumbnail ?? ''} saved={post.thumbnail} error={errors.thumbnailFile} />

          {/* 공개 여부, 대표 글 */}
          <div className="flex flex-wrap gap-6">
            {[
              { name: 'published', label: MESSAGE.WRITE_FIELD_PUBLISHED, checked: !post.draft },
              { name: 'pinned', label: MESSAGE.WRITE_FIELD_PINNED, checked: post.pinned },
            ].map(({ name, label, checked }) => (
              <label key={name} className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  name={name}
                  defaultChecked={checked}
                  className="size-5 accent-brand focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:outline-none"
                />
                {label}
              </label>
            ))}
          </div>
        </div>
      </Form>

      <LeaveGuard shouldBlock={hasUnsavedChanges} />

      {/* 단계 이동, 삭제, 저장. 삭제는 따로 보내는 폼이라 저장 폼 밖에 둔다. 저장 버튼은 form 속성으로 이어진다. */}
      <div className="flex flex-wrap gap-3">
        {step === 'info' && (
          <button type="button" onClick={() => goTo('body')} disabled={isBusy} className={PLAIN_BUTTON_CLASS}>
            {MESSAGE.WRITE_PREV}
          </button>
        )}
        <div className="ml-auto flex gap-3">
          {!isNew && <DeletePostButton isBusy={isBusy} isDeleting={isDeleting} />}
          {/* key로 두 버튼을 다른 요소로 둔다. 같은 요소면 "다음"을 누르는 동안 type이 submit으로 바뀌어 폼이 바로 저장된다. */}
          {step === 'body' ? (
            <>
              {/* 공개한 글에는 두지 않는다: 초안으로 저장하면 글이 내려간다. 보이지 않는 단계의 칸은 브라우저가 검사하지 않게 하고 clientAction이 본다. */}
              {post.draft && (
                <button type="submit" form="post-form" name="intent" value="draft" formNoValidate disabled={isBusy} className={PLAIN_BUTTON_CLASS}>
                  {isSaving ? MESSAGE.WRITE_SAVING : MESSAGE.WRITE_SAVE_DRAFT}
                </button>
              )}
              <button key="next" type="button" onClick={() => goTo('info')} disabled={isBusy} className={PRIMARY_BUTTON_CLASS}>
                {MESSAGE.WRITE_NEXT}
              </button>
            </>
          ) : (
            <button key="save" type="submit" form="post-form" disabled={isBusy} className={PRIMARY_BUTTON_CLASS}>
              {isSaving ? MESSAGE.WRITE_SAVING : MESSAGE.WRITE_SAVE}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
