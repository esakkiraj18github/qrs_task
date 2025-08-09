import Modal from './Modal'

export default function ConfirmDialog({ open, title = 'Are you sure?', message = '', confirmText = 'Confirm', cancelText = 'Cancel', onConfirm, onCancel }) {
  return (
    <Modal open={open} onClose={onCancel}>
      <h3 className="text-lg font-semibold mb-1">{title}</h3>
      {message ? <p className="text-sm text-gray-600 mb-4">{message}</p> : null}
      <div className="flex items-center justify-end gap-2">
        <button onClick={onCancel} className="px-3 py-1.5 rounded-md border">{cancelText}</button>
        <button onClick={onConfirm} className="px-3 py-1.5 rounded-md bg-red-600 text-white hover:bg-red-700">{confirmText}</button>
      </div>
    </Modal>
  )
}


