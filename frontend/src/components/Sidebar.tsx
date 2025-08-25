import React from 'react';
import { Drawer, List, ListItem, ListItemText, ListItemButton, Toolbar, Divider } from '@mui/material';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  tabs: { key: string; label: string }[];
}

export default function Sidebar({ activeTab, setActiveTab, tabs }: SidebarProps) {

  return (
    <Drawer
      variant="permanent"
      anchor="left"
      sx={{
        width: 220,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 220,
          boxSizing: 'border-box',
          backgroundColor: '#2d2d2d', // Dark background for the sidebar
          borderRight: '1px solid #444', // Subtle border
        },
      }}
    >
      <Toolbar />
      <Divider sx={{ backgroundColor: '#444' }} />
      <List>
        {Array.isArray(tabs) && tabs.map(tab => (
          <ListItem key={tab.key} disablePadding>
            <ListItemButton
              selected={activeTab === tab.key}
              onClick={() => setActiveTab(tab.key)}
              sx={{
                '&.Mui-selected': {
                  backgroundColor: '#4a4a4a', // Darker background for the active item
                  color: '#7F7F7F', // Light blue text for active item
                  borderLeft: '4px solid #7F7F7F', // Highlight with a left border
                  '&:hover': {
                    backgroundColor: '#fff', // Keep the same color on hover
                  },
                },
                '&:hover': {
                  backgroundColor: '#3a3a3a', // Darker background on hover
                  transition: 'background-color 0.2s ease-in-out', // Smooth transition
                },
                color: '#fff', // White text for inactive items
              }}
            >
              <ListItemText primary={tab.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider sx={{ backgroundColor: '#444' }} />
    </Drawer>
  );
}