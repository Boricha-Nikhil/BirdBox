import { SuccessConfirmModal } from '../features/products/SuccessConfirmModal'
import { ItemDetailsModal } from '../features/send-item/ItemDetailsModal'
import { ItemGrid } from '../features/send-item/ItemGrid'
import { SendGiftModal } from '../features/send-item/SendGiftModal'
import { SendItemFilters } from '../features/send-item/SendItemFilters'
import { SendItemTopBar } from '../features/send-item/SendItemTopBar'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import {
  closeSuccess,
  selectSuccessOpen,
} from '../store/send-item/sendItemSlice'

/**
 * Composer. All persistent state lives in Redux (`sendItemSlice`); each
 * child component subscribes to only what it needs. The modal-flow order is:
 *   ItemGrid card → ItemDetailsModal → SendGiftModal → SuccessConfirmModal
 */
export function SendItemPage() {
  const dispatch = useAppDispatch()
  const successOpen = useAppSelector(selectSuccessOpen)

  return (
    <div className="send-item-page">
      <SendItemTopBar />

      <div className="send-item-page__body">
        <aside className="send-item-page__sidebar">
          <SendItemFilters />
        </aside>
        <main className="send-item-page__content">
          <ItemGrid />
        </main>
      </div>

      <ItemDetailsModal />
      <SendGiftModal />
      <SuccessConfirmModal
        open={successOpen}
        onClose={() => dispatch(closeSuccess())}
        title="Order Sent Successfully!"
        description="Your Order has been successfully created."
      />
    </div>
  )
}
