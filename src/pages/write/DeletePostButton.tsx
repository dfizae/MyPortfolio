import { Form } from 'react-router'
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogTrigger } from '../../components/ui/alert-dialog'
import { MESSAGE } from '../../constants/Text'
import { DANGER_BUTTON_CLASS, PLAIN_BUTTON_CLASS } from './styles'

// 글 삭제 버튼. 한 번 더 확인한 뒤에 지운다.
export default function DeletePostButton({ isBusy, isDeleting }: { isBusy: boolean; isDeleting: boolean }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger disabled={isBusy} className={PLAIN_BUTTON_CLASS}>
        {MESSAGE.WRITE_DELETE}
      </AlertDialogTrigger>
      <AlertDialogContent title={MESSAGE.WRITE_DELETE_TITLE} description={MESSAGE.WRITE_DELETE_GUIDE}>
        <AlertDialogCancel disabled={isBusy} className={PLAIN_BUTTON_CLASS}>
          {MESSAGE.WRITE_DELETE_CANCEL}
        </AlertDialogCancel>
        <Form method="post">
          <button type="submit" name="intent" value="delete" disabled={isBusy} className={DANGER_BUTTON_CLASS}>
            {isDeleting ? MESSAGE.WRITE_DELETING : MESSAGE.WRITE_DELETE}
          </button>
        </Form>
      </AlertDialogContent>
    </AlertDialog>
  )
}
