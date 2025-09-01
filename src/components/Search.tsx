import React from 'react';
import MyButton from './ui/Button';
import { Box, IconButton, InputAdornment, TextField } from '@mui/material';
import { useTranslation } from 'react-i18next';
import SearchIcon from '@mui/icons-material/Search';

function Search({value, onChange, onClick}: 
    {
        value?: string, 
        onChange?: (e:React.ChangeEvent<HTMLInputElement>) => void
        onClick?: (e:React.MouseEvent<HTMLButtonElement>) => void
    }) {

    // 다국어처리
    const {t} = useTranslation();

    return (
        <>
          {/* PC 버전 */}
          <Box sx={{ display: { xs: 'none', md: 'flex' } }} className="items-center gap-2">
            <TextField
              id="search_box"
              label={t('board.search.label')}
              variant="outlined"
              sx={{ minWidth: '160px', flex: 1 }}
              value={value}
              onChange={onChange}
            />
            <MyButton variant="outlined" onClick={onClick}>
              {t('board.search.button')}
            </MyButton>
          </Box>
    
          {/* 모바일 버전 */}
          <Box sx={{ display: { xs: 'flex', md: 'none' } }} className="items-center gap-2">
            <TextField
              id="search_box_mobile"
              label={t('board.search.label')}
              variant="outlined"
              fullWidth
              value={value}
              onChange={onChange}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={onClick} edge="end">
                      <SearchIcon />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Box>
        </>
      );
}

export default Search