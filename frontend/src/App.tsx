// src/App.tsx
import React, { useState, useEffect } from 'react';
import { Box, Paper } from '@mui/material';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import EntitlementPage from './pages/EntitlementPage';
import FilterBar from './components/FilterBar';
import FiltersRenderer from './components/FiltersRenderer';

export default function App() {
  const [activeTab, setActiveTab] = useState("LoanDocuments"); 
  const [tabs, setTabs] = useState<{ key: string; label: string }[]>([]);
  const [filters, setFilters] = useState<any[]>([]);
  const [entitlements, setEntitlements] = useState<any>(null);

  // ⬇️ whenever activeTab or entitlements change → update filters
  useEffect(() => {
    if (!entitlements || !entitlements.tabs) return;

    const tabConfig = entitlements.tabs[activeTab];
    if (!tabConfig) {
      setFilters([]);
      return;
    }

    const filtersObj = tabConfig.filters || {};
    const filtersArray = Object.entries(filtersObj).map(([key, value]) => ({
      key,
      label: key,
      type: "text", // fallback type
      options: Array.isArray(value) ? value : undefined
    }));

    setFilters(filtersArray);
  }, [activeTab, entitlements]);

  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} tabs={tabs} />

      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column'}}>
        <Topbar />

        {/* Search Bar */}
        <Paper sx={{ p: 2, mb: 2}}>
          <FilterBar 
            setEntitlements={setEntitlements} 
            setTabs={setTabs} 
            setFilters={setFilters} // still sets initial filters
          />
        </Paper>

        {/* Dynamic Filters */}
        {filters.length > 0 && (
          <Paper sx={{ p: 2, mb: 2 }}>
            <FiltersRenderer filters={filters} />
          </Paper>
        )}

        {/* Table */}
        <EntitlementPage activeTab={activeTab} entitlements={entitlements} />
      </Box>
    </Box>
  );
}
