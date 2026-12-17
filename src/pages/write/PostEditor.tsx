import { useEffect, useRef, type ReactNode } from 'react'
import { Form, Link, useNavigation } from 'react-router'
import { Select, SelectContent, SelectItem, SelectTrigger } from '../../components/ui/select'
import { POST_CATEGORIES, POST_SLUG_PATTERN } from '../../constants/Posts'
import { MESSAGE } from '../../constants/Text'
import { isSamePost, parsePostForm, type PostErrors, type PostValues } from '../../utils/postForm'
import DeletePostButton from './DeletePostButton'
import LeaveGuard from './LeaveGuard'
import { FIELD_CLASS, LABEL_CLASS, PRIMARY_BUTTON_CLASS } from './styles'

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

type PostEditorProps = { post: PostValues; isNew: boolean; errors: PostErrors }

// 글 하나를 쓰거나 고치는 폼. 저장과 삭제는 write-post 라우트의 clientAction이 맡는다.
// 입력값을 상태로 들고 있지 않아 저장에 실패해도 쓴 내용이 그대로 남는다.
export default function PostEditor({ post, isNew, errors }: PostEditorProps) {
  const navigation = useNavigation()
  const isBusy = navigation.state !== 'idle'
  const isDeleting = navigation.formData?.get('intent') === 'delete'
  const isSaving = navigation.formData !== undefined && !isDeleting

  // 저장이 막히면 잘못된 첫 칸으로 옮긴다. 저장 버튼은 화면 맨 아래라 위쪽 칸의 오류가 보이지 않는다.
  const formRef = useRef<HTMLFormElement>(null)
  useEffect(() => {
    if (Object.keys(errors).length > 0) formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }, [errors])

  // 저장하면 post가 저장한 값으로 바뀌므로 지금 입력값과 견주면 된다.
  const hasUnsavedChanges = () => {
    const form = formRef.current
    return form !== null && !isSamePost(parsePostForm(new FormData(form)).values, post)
  }

  return (
    <div className="flex w-full flex-col gap-8 text-ink">
      <Link to="/write" className="self-start text-sm text-ink-muted">{MESSAGE.WRITE_BACK_TO_LIST}</Link>
      <h1 className="text-3xl font-bold md:text-4xl">{isNew ? MESSAGE.WRITE_NEW : MESSAGE.WRITE_EDIT_TITLE}</h1>

      <Form id="post-form" ref={formRef} method="post" className="flex flex-col gap-6">
        <Field id="title" label={MESSAGE.WRITE_FIELD_TITLE} error={errors.title}>
          <input {...describe('title', errors.title)} type="text" required autoComplete="off" defaultValue={post.title} className={FIELD_CLASS} />
        </Field>

        {/* 주소, 날짜, 분류 */}
        <div className="grid gap-6 md:grid-cols-3">
          <Field id="slug" label={MESSAGE.WRITE_FIELD_SLUG} hint={MESSAGE.WRITE_FIELD_SLUG_HINT} error={errors.slug}>
            <input
              {...describe('slug', errors.slug, true)}
              type="text"
              required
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
          <textarea {...describe('summary', errors.summary, true)} required rows={2} defaultValue={post.summary} className={`${FIELD_CLASS} leading-normal`} />
        </Field>

        <Field id="body" label={MESSAGE.WRITE_FIELD_BODY} hint={MESSAGE.WRITE_FIELD_BODY_HINT}>
          <textarea {...describe('body', undefined, true)} rows={20} defaultValue={post.body} className={`${FIELD_CLASS} font-mono leading-normal`} />
        </Field>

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
      </Form>

      <LeaveGuard shouldBlock={hasUnsavedChanges} />

      {/* 삭제는 따로 보내는 폼이라 저장 폼 밖에 둔다. 저장 버튼은 form 속성으로 이어진다. */}
      <div className="flex justify-end gap-3">
        {!isNew && <DeletePostButton isBusy={isBusy} isDeleting={isDeleting} />}
        <button type="submit" form="post-form" disabled={isBusy} className={PRIMARY_BUTTON_CLASS}>
          {isSaving ? MESSAGE.WRITE_SAVING : MESSAGE.WRITE_SAVE}
        </button>
      </div>
    </div>
  )
}
