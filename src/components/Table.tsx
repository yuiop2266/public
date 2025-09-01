import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Box,
    Typography,
    Pagination,
    FormControl,
    Select,
    MenuItem,
    SelectChangeEvent,
  } from '@mui/material';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import { ReactNode, useState } from 'react';
import { useSearchStore } from '../store/useSearchStore';
import { useAuthStore } from '../store/useAuthStore';
import { useTranslation } from 'react-i18next';
   
  interface Column {
    id: string;
    label: string;
    minWidth?: number;
    align?: 'right' | 'left' | 'center';
    render?: (row: any) => ReactNode;
  }
  
  interface MyTableProps {
    columns: Column[];
    rows: any[];
    rowsPerPage: number;
    setRowsPerPage: (rowsPerPage: number) => void;
    rowsPerPageOptions?: number[];
    initialRowsPerPage?: number;
    onRowClick?: (row: any) => void;
    onDelete?: (e: React.MouseEvent, row: any) => void
  }
  
  const MyTable = ({
    columns,
    rows,
    rowsPerPage = 10,
    setRowsPerPage,
    rowsPerPageOptions = [5, 10],
    onRowClick,
    onDelete,
  }: MyTableProps) => {
    const {
        page,
        setPage,
      } = useSearchStore();
    const { userInfo } = useAuthStore();

    // 다국어 처리
    const {t} = useTranslation();

    // hover 상태 관리용 state
    const [hoveredRowIndex, setHoveredRowIndex] = useState<number | null>(null);
  
    // 페이지당 보일 컨텐츠 초기화
    const handleChangeRowsPerPage = (event: SelectChangeEvent<number>) => {
      setRowsPerPage(Number(event.target.value));
      setPage(0);
    };
  
    // 현재 페이지에 보여줄 데이터만 추출
    const visibleRows = rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  
    return (
      <Paper sx={{ width: '100%', overflow: 'hidden', boxShadow: 'none', mt:2 }}>
        {/* 게시물 수 선택 */}
        <Box sx={{ px: 2, pt: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2" sx={{ whiteSpace: 'nowrap' }}>
            {t('board.rowsPerPageLabel', `${t("board.header.selectLabel")}: `)}
          </Typography>
          <FormControl size="small" sx={{ minWidth: 80 }}>
            <Select
              value={rowsPerPage}
              onChange={handleChangeRowsPerPage}
              autoWidth
            >
              {rowsPerPageOptions.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}{t("board.header.selectOption")}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
        {/* PC용 */}
        <TableContainer sx={{ display: { xs: 'none', md: 'block' }}}>
          <Table stickyHeader>
            <TableHead>
              <TableRow sx={{borderBottom: '1px solid #ddd'}}>
                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    align={column.align ?? 'left'}
                    style={{ minWidth: column.minWidth }}
                  >
                    {column.label}
                  </TableCell>
                ))}
                {/* admin일떄 삭제버튼 공간 정렬 위해 추가 */}
                {userInfo?.role === 'admin' && (
                  <TableCell align="right" sx={{ width: 80 }} />
                )}
              </TableRow>
            </TableHead>
  
            <TableBody>
              {visibleRows.map((row, index) => (
                <TableRow hover 
                key={index}
                onMouseEnter={() => setHoveredRowIndex(index)}
                onMouseLeave={() => setHoveredRowIndex(null)}
                >
                  {columns.map((column) => (
                    <TableCell 
                        key={column.id} 
                        align={column.align ?? 'left'}
                        onClick={() => onRowClick?.(row)}                        
                        sx={{ 
                          cursor: onRowClick ? 'pointer' : 'default',
                          maxWidth: '300px',
                          overflow: 'hidden',
                          whiteSpace: 'nowrap',
                          textOverflow: 'ellipsis'
                        }}
                    >
                      {column.render ? column.render(row) : row[column.id]}
                    </TableCell>
                    
                  ))}
                  {/* 삭제 버튼 셀 (오른쪽 끝) */}
                  {userInfo?.role === 'admin' && (
                    <TableCell align="right" sx={{padding: '6px 0px'}}>
                      {hoveredRowIndex === index && (
                        <button
                        className='inline-block mr-2'
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete?.(e, row);
                        }}
                        >
                        <DeleteForeverIcon/>
                        </button>
                      )}
                    </TableCell>
                  )}
                </TableRow>
              ))}
  
              {visibleRows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={columns.length} align="center">
                    데이터가 없습니다.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
  
        {/* 모바일용 */}
        <Box sx={{ display: { xs: 'block', md: 'none' }, px: 1 }}>
          {visibleRows.map((row, index) => (
            <Box
              key={index}
              sx={{
                width: '100%',
                borderBottom: '1px solid #ccc',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 2,
                px: 2,
                py: 1.5,
              }}
              onClick={() => onRowClick?.(row)}
            >
              {/* 왼쪽: 제목 + 내용 */}
              <Box sx={{ flex: 1, pr: 2 }}>
                <Typography variant="subtitle1" fontWeight="bold">
                  {row.title}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    display: '-webkit-box',
                    WebkitLineClamp: 3, // 최대 3줄
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'normal',
                  }}
                >
                  {row.body}
                </Typography>
              </Box>

              {/* 오른쪽: 삭제 버튼 */}
              {userInfo?.role === 'admin' && (
                 <button
                 className='inline-block mr-2'
                 onClick={(e) => {
                    e.stopPropagation();
                    onDelete?.(e, row);
                  }}
                 >
                 <DeleteForeverIcon/>
                 </button>
              )}
            </Box>
          ))}

          {visibleRows.length === 0 && (
            <Typography align="center" sx={{ mt: 2 }}>
              데이터가 없습니다.
            </Typography>
          )}
        </Box>

         {/* 페이지네이션 */}
        <Box
          sx={{ py: 2, display: 'flex', justifyContent: 'center' }}
        >
          <Pagination
            count={Math.ceil(rows.length / rowsPerPage)}
            page={page + 1}
            onChange={(_e, value) => setPage(value - 1)}
            color="primary"
            size="small"
            shape="rounded"
          />
        </Box>
      </Paper>
    );
  };
  
  export default MyTable;
  