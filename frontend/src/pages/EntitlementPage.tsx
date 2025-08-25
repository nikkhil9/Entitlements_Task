// // src/pages/EntitlementPage.tsx
// import React, { useState } from 'react';
// import { Box, Container, Paper, Typography } from '@mui/material';
// import FilterBar from '../components/FilterBar';
// import EntitlementTable from '../components/EntitlementTable';
// import EntitlementConfigPanel from '../components/EntitlementConfigPanel';

// interface Props {
//   activeTab: string;
// }

// export default function EntitlementPage({ activeTab }: Props) {
//   const [tabs, setTabs] = useState<{key: string; label: string}[]>([]);
// const [filters, setFilters] = useState<any[]>([]);
// const [entitlements, setEntitlements] = useState<any[]>([]);

//   return (
//     <Container maxWidth={false} sx={{ mt: 2 }}>
//       <Typography variant="h5" sx={{ mb: 2 }}>
//         {activeTab.replace(/([A-Z])/g, " $1").trim()}
//       </Typography>

//       {/* Search / Filter Bar */}
//       <Paper sx={{ p: 2, mb: 2 }}>
//         <FilterBar
//           setEntitlements={setEntitlements}
//           setTabs={setTabs}
//           setFilters={setFilters}
//         />
//       </Paper>

//       {/* Data Table */}
//       <Paper sx={{ p: 2 }}>
//         <EntitlementTable activeTab={activeTab} entitlements={entitlements} />
//       </Paper>

//       {/* Config panel (if needed) */}
//       <EntitlementConfigPanel />
//     </Container>
//   );
// }




// src/pages/EntitlementPage.tsx
import React from 'react';
import { Container, Paper, Typography } from '@mui/material';
import EntitlementTable from '../components/EntitlementTable';

interface Props {
  activeTab: string;
  entitlements: any[];
}

export default function EntitlementPage({ activeTab, entitlements }: Props) {
  return (
    <Container maxWidth={false} sx={{ mt: 2 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        {activeTab.replace(/([A-Z])/g, " $1").trim()}
      </Typography>

      <Paper sx={{ p: 2 }}>
        <EntitlementTable activeTab={activeTab} entitlements={entitlements} />
      </Paper>
    </Container>
  );
}
