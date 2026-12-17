// 글쓰기 화면의 입력칸과 버튼 모양 (DESIGN.md §7 글쓰기 입력칸, 글쓰기 버튼). 밝은 면에 놓인다.
const FOCUS_CLASS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand'

export const FIELD_CLASS = `w-full rounded border border-line bg-surface px-4 py-3 leading-tight text-ink ${FOCUS_CLASS}`
export const LABEL_CLASS = 'text-sm font-bold text-ink'

const BUTTON_CLASS = `cursor-pointer rounded-lg px-6 py-3 font-bold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_CLASS} focus-visible:ring-offset-2 focus-visible:ring-offset-canvas`
export const PRIMARY_BUTTON_CLASS = `${BUTTON_CLASS} bg-brand text-brand-ink hover:bg-brand-hover`
export const PLAIN_BUTTON_CLASS = `${BUTTON_CLASS} border border-line bg-surface text-ink hover:bg-ink/5`
export const DANGER_BUTTON_CLASS = `${BUTTON_CLASS} bg-ink text-night-ink hover:bg-night`
