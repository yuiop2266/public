import React, { useEffect, useMemo, useState } from 'react';
import Search from '../../components/Search';
import MyTable from '../../components/Table';
import { useSearchStore } from '../../store/useSearchStore';
import { useNavigate } from 'react-router-dom';
import CircularProgress from '@mui/material/CircularProgress';
import MyButton from '../../components/ui/Button';
import { useAuthStore } from '../../store/useAuthStore';
import { FormControl, InputLabel, MenuItem, Select, SelectChangeEvent } from '@mui/material';
import { useTranslation } from 'react-i18next';
import ConfirmDialog from '../../components/Dialog';
import { useDeletePost, usePosts } from '../../data/usePostData';

function Main() {
    const {
        searchInput,
        searchResult,
        scrollY,
        rowsPerPage,
        setPage,
        setSearchInput,
        setSearchResult,
        setScrollY,
        setRowsPerPage
    } = useSearchStore();

    // zustand에 저장된 유저정보
    const {userInfo} = useAuthStore();
    
    // 게시글 데이터 가져오기
    const { data: posts, refetch } = usePosts();
    // 게시글 삭제
    const deletePost = useDeletePost();
        
    const navigate = useNavigate();
    const [postCount, setPostCount] = useState(posts?.length ?? 0);
    
    // 검색어, 검색 범위 상태 추가
    const [searchField, setSearchField] = useState<'all' | 'title' | 'body'>('all');

    // 다국어 처리
    const {t} = useTranslation();

    // 삭제 관련 모달
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [selectedRow, setSelectedRow] = useState<any | null>(null);


    // 검색 필터링
    const filteredPosts = useMemo(() => {
        if (!searchResult) return posts;

        const searchWord = searchResult.toLowerCase();

        return posts?.filter(post => {
        switch (searchField) {
            case 'title':
            return post.title.toLowerCase().includes(searchWord);
            case 'body':
            return post.body.toLowerCase().includes(searchWord);
            case 'all':
            return (
                post.title.toLowerCase().includes(searchWord) ||
                post.body.toLowerCase().includes(searchWord)
            );
            default:
            return (
                post.title.toLowerCase().includes(searchWord) ||
                post.body.toLowerCase().includes(searchWord)
            );
        }
        });
    }, [posts, searchResult, searchField]);

    // 테이블 컬럼 정의
    const columns = [
      { id: 'id', label: t("board.columns.id"), minWidth: 50, widthPercent: 15 },
      { id: 'title', label: t("board.columns.title"), minWidth: 150, widthPercent: 20 },
      { id: 'userId', label: t("board.columns.author"), minWidth: 100, widthPercent: 15 },
      {
        id: 'body',
        label: t("board.columns.contents"),
        minWidth: 300,
        widthPercent: 50,        
        render: (row: any) => row.body,
      }
    ];
      
    // 테이블 행 데이터
    const rows = filteredPosts?.map((post: { 
        id: number; title: string; userId: string|null; body: string;}) => ({
        id: post.id,
        title: post.title,
        userId: post.userId,
        body: post.body,
    })).sort((a, b) => b.id - a.id) ?? [];

    // 검색 범위 변경 핸들러
    const handleSearchFieldChange = (event: SelectChangeEvent) => {
        setSearchField(event.target.value as 'all' | 'title' | 'body');
    };

    // 삭제 버튼 클릭 핸들러
    const handleDeleteClick = (e: React.MouseEvent, row: any) => {
        e.stopPropagation();
        setSelectedRow(row);
        setConfirmOpen(true);
      };
      
    // 삭제 확인 핸들러 
    const handleConfirmDelete = () => {
        if (selectedRow) {
            // deletePost(selectedRow.id);
            deletePost.mutate(selectedRow.id, {
                onSuccess: () => {
                    setPage(0);
                    setSearchInput('');
                    setSearchResult('');
                    setScrollY(0);
                }
            })
            setSelectedRow(null);
        }
        setConfirmOpen(false);
    };

    // 필터 된 전체 글 갯수
    useEffect(() => {
        setPostCount(filteredPosts?.length ?? 0);
    }, [filteredPosts?.length]);
    
    // 데이터 로딩
    useEffect(() => {
        if (posts?.length === 0) {
            refetch();
        }
      }, [posts?.length]);

    // 스크롤 위치 복구
    useEffect(() => {
        if (scrollY) {
          window.scrollTo(0, scrollY);
        }
      }, []);
    
    // 스크롤 위치 저장
    useEffect(() => {
        const onScroll = () => {
            setScrollY(window.scrollY);
        };
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <div className='w-full pt-6'>
            <div>
                <div className='flex flex-wrap gap-y-2 gap-x-4 justify-between items-center'>
                    <div className='mb-2'> 
                        <span className='inline-block mr-2'>{t("board.total")}</span>
                        <span className='font-semibold'>{postCount}</span>
                    </div>
                    <div className='flex flex-wrap justify-end items-center gap-4'>
                        {/* 검색 범위 설정 select */}
                        <FormControl size="small" sx={{ minWidth: 140, ml: 2 }}>
                            <InputLabel id="search-field-label">{t("board.search.boundary.label")}</InputLabel>
                            <Select
                                labelId="search-field-label"
                                id="search-field"
                                value={searchField}
                                label={t("board.search.boundary.label")}
                                onChange={handleSearchFieldChange}
                                sx={{ height: '56px' }}
                            >
                                <MenuItem value="all">{t("board.search.boundary.all")}</MenuItem>
                                <MenuItem value="title">{t("board.search.boundary.title")}</MenuItem>
                                <MenuItem value="body">{t("board.search.boundary.body")}</MenuItem>
                            </Select>
                        </FormControl>
                        {/* 검색 input + button */}
                        <div className='flex w-auto justify-start items-center gap-2'>
                            <Search value={searchInput}
                                onChange={(e: { target: { value: string; }; }) => 
                                {
                                    setSearchInput(e.target.value);
                                    e.target.value.length === 0 && setSearchResult('');
                                }}
                                onClick={() => {setSearchResult(searchInput)
                                    setPage(0);
                                }}/>
                        </div>                        
                    </div>                                          
                </div>
                {/* 관리자, 일반 계정만 글작성 가능 */}
                {                            
                    userInfo && 
                    (userInfo?.role === 'admin' || userInfo?.role === 'user') &&
                    <div className='w-full flex justify-end mt-4'>
                        <MyButton
                            variant="contained"
                            color="primary"
                            onClick={() => navigate('/write')}                    
                            >
                            {t("board.write")}
                        </MyButton>
                    </div>
                }             
            </div>
            {/* 테이블 컨텐츠 */}
            <div>
                {
                    filteredPosts?.length === 0 ?
                    <div className='w-full h-full min-h-[200px] flex justify-center items-center'>                        
                        {t("board.search.notFound")}
                    </div>     
                :
                    <MyTable 
                    columns={columns} 
                    rows={rows} 
                    rowsPerPage={rowsPerPage}
                    setRowsPerPage={setRowsPerPage}
                    onRowClick={(row) => navigate(`/${row.id}`)}
                    onDelete={handleDeleteClick}
                    />                               
                }                      
            </div>
                {/* 삭제 확인 다이얼로그 */}
                <ConfirmDialog
                    open={confirmOpen}
                    content={t('delete.alert.confirm')}
                    onConfirm={handleConfirmDelete}
                    onCancel={() => setConfirmOpen(false)}
                    confirmText={t("delete.button.confirm")}
                    cancelText={t("delete.button.cancel")}
                />
        </div>
    )
}

export default Main;