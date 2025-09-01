import { Button, ButtonProps } from '@mui/material';

type ButtonVariant = 'text' | 'contained' | 'outlined';

interface MyButtonProps extends Omit<ButtonProps, 'variant'> {
  variant?: ButtonVariant;
}

const MyButton = ({ variant = 'text', children, sx, ...props }: MyButtonProps) => {
  const baseSx = {
    text: {
        minWidth: '50px',
      color: '#333',
      '&:hover': {
        backgroundColor: '#ededed',
      },
    },
    contained: {
      backgroundColor: '#ececec',
      color: '#333',
      '&:hover': {
        backgroundColor: '#e0e0e0',
      },
    },
    outlined: {
      borderColor: '#ddd',
      color: '#333',
      '&:hover': {
        backgroundColor: '#f5f5f5',
      },
    },
  };

  return (
    <Button
      variant={variant}
      sx={{
        minWidth: '120px',
        borderRadius: '8px',
        textTransform: 'none',
        padding: '8px 16px',
        height: '56px',
        ...baseSx[variant],
        ...sx,
      }}
      {...props}
    >
      {children}
    </Button>
  );
};

export default MyButton;
