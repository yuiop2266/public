import * as React from 'react';
import { Tabs, Tab, Box } from '@mui/material';

interface TabItem {
  label: string;
}

interface TabMenuProps {
  tabs: TabItem[];
  value: number;
  onChange: (index: number) => void;
}

const TabMenu = ({ tabs, value, onChange }: TabMenuProps) => {
  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    onChange(newValue); // 외부에서 index 처리
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} centered>
          {tabs.map((tab, index) => (
            <Tab key={index} label={tab.label} />
          ))}
        </Tabs>
      </Box>
    </Box>
  );
};

export default TabMenu;
