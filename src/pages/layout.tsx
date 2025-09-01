// src/layout/Layout.tsx
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { logout, loginCheck } from '../util/firebaseAuth';
import MyButton from '../components/ui/Button';
import { useTranslation } from 'react-i18next';
import { Box, Switch, Typography } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import { usePosts } from '../data/usePostData';


function Layout() {
  const { isLoggedIn, userInfo } = useAuthStore();
  const navigate = useNavigate();

  // 게시글 데이터 가져오기
  const { data: posts, refetch } = usePosts();
  

  // 다국어 처리
  const { i18n, t } = useTranslation();

  // 한국어 영어 스위치
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newLang = event.target.checked ? 'en' : 'ko';
    i18n.changeLanguage(newLang);
  };

  const location = useLocation();

  //  firebase 로그인 감지 → zustand로 반영
  useEffect(() => {
    loginCheck();
  }, []);

  // 게시글 데이터 로딩
  useEffect(() => {
    if (posts?.length === 0) {
      refetch();
    }
  }, [posts?.length]);

  // 로그아웃
  const handleLogout = async () => {
    await logout(); // firebase 로그아웃
    navigate('/auth'); // 로그인 페이지로 이동
  };

  return (
    <div>
      <header className="px-4 py-2 bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10 bg-white">
      <div style={{ display: 'flex', gap: 8 }}>
       <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Typography color={i18n.language === 'ko' ? 'primary' : 'text.secondary'}>
          한국어
        </Typography>
        <Switch
          checked={i18n.language === 'en'}
          onChange={handleChange}
          sx={{
            '& .MuiSwitch-switchBase.Mui-checked': {
              color: '#2196f3',
            },
            '& .MuiSwitch-switchBase':{
              color: '#2196f3',
            },
            '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
              backgroundColor: '#2196f3',
            },
            '& .MuiSwitch-track': {
              backgroundColor: '#2196f3',
            },
          }}
        />
        <Typography color={i18n.language === 'en' ? 'primary' : 'text.secondary'}>
          English
        </Typography>
      </Box>
      </div>
      {location.pathname !== '/auth' && (
        <nav className="w-full block flex justify-between items-center">
          <Link to="/"><HomeIcon sx={{width: '30px', height: '30px'}}/></Link>
          {
            i18n.language === 'en' ? (
              <p>{t("header.title")}, {userInfo?.name ?? userInfo?.role}</p>
            ) :
            <p>{userInfo?.name ?? userInfo?.role} {t("header.title")}</p>
          }
          

          {isLoggedIn ? (
            <MyButton onClick={handleLogout}>{t("header.logout")}</MyButton>
          ) : (
            <Link to="/auth">
              <MyButton>{t("header.login")}</MyButton>
            </Link>
          )}
        </nav>
      )}
      </header>

      <main className="px-4 pb-8">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
