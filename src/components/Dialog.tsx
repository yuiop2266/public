import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    Button,
  } from '@mui/material';
  import { useTranslation } from 'react-i18next';
  
  interface ConfirmDialogProps {
    open: boolean;
    title?: string;
    content: string;
    onConfirm: () => void;
    onCancel: () => void;
    confirmText?: string;
    cancelText?: string;
  }
  
  export default function ConfirmDialog({
    open,
    title,
    content,
    onConfirm,
    onCancel,
    confirmText,
    cancelText,
  }: ConfirmDialogProps) {

    // 다국어 처리
    const { t } = useTranslation();
  
    return (
      <Dialog open={open} onClose={onCancel}>
        {title && <DialogTitle>{title}</DialogTitle>}
        <DialogContent>
          <DialogContentText>{content}</DialogContentText>
        </DialogContent>
        <DialogActions>
          {/* 취소 버튼 - 기본 : 취소 */}
          <Button onClick={onCancel}>{cancelText ?? t('common.cancel')}</Button>
          {/* 확인 버튼 - 기본 : 확인 */}
          <Button onClick={onConfirm} autoFocus color="error">
          {confirmText ?? t('common.confirm')}
          </Button>
        </DialogActions>
      </Dialog>
    );
  }
  