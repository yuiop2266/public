import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    Button,
  } from '@mui/material';
  import { useTranslation } from 'react-i18next';
  
  interface AlertDialogProps {
    open: boolean;
    title?: string;
    content: string;
    onClose: () => void;
    confirmText?: string;
  }
  
  export default function AlertDialog({
    open,
    title,
    content,
    onClose,
    confirmText,
  }: AlertDialogProps) {
    const { t } = useTranslation();
  
    return (
      <Dialog open={open} onClose={onClose}>
        {title && <DialogTitle>{title}</DialogTitle>}
        <DialogContent>
          <DialogContentText>{content}</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} autoFocus>
            {confirmText ?? t('common.confirm')}
          </Button>
        </DialogActions>
      </Dialog>
    );
  }
  