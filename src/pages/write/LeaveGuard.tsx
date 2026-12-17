import { useBeforeUnload, useBlocker } from 'react-router'
import { AlertDialog, AlertDialogCancel, AlertDialogContent } from '../../components/ui/alert-dialog'
import { MESSAGE } from '../../constants/Text'
import { DANGER_BUTTON_CLASS, PLAIN_BUTTON_CLASS } from './styles'

// 저장하지 않은 내용이 있을 때 다른 화면으로 나가기 전에 묻는다.
// 저장과 삭제 뒤의 이동은 묻지 않는다(React Router가 redirect에는 blocker를 부르지 않는다).
export default function LeaveGuard({ shouldBlock }: { shouldBlock: () => boolean }) {
  const blocker = useBlocker(({ currentLocation, nextLocation }) => currentLocation.pathname !== nextLocation.pathname && shouldBlock())

  // 새로고침하거나 탭을 닫을 때는 브라우저의 확인 창만 띄울 수 있다.
  useBeforeUnload((event) => {
    if (shouldBlock()) event.preventDefault()
  })

  return (
    <AlertDialog open={blocker.state === 'blocked'} onOpenChange={(isOpen) => !isOpen && blocker.reset?.()}>
      <AlertDialogContent title={MESSAGE.WRITE_LEAVE_TITLE} description={MESSAGE.WRITE_LEAVE_GUIDE}>
        <AlertDialogCancel className={PLAIN_BUTTON_CLASS}>{MESSAGE.WRITE_LEAVE_STAY}</AlertDialogCancel>
        <button type="button" onClick={() => blocker.proceed?.()} className={DANGER_BUTTON_CLASS}>
          {MESSAGE.WRITE_LEAVE}
        </button>
      </AlertDialogContent>
    </AlertDialog>
  )
}
