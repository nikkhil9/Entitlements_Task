import React, { useEffect, useState } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Checkbox, Typography } from '@mui/material';

interface Props {
  activeTab: string;
  entitlements: any;
}

export default function EntitlementTable({ activeTab, entitlements }: Props) {
  const [rows, setRows] = useState<any[]>([]);
  const [visibleColumns, setVisibleColumns] = useState<string[]>([]);

  useEffect(() => {
    if (entitlements && entitlements.tabs && entitlements.tabs[activeTab]) {
      const tabConfig = entitlements.tabs[activeTab];
      setVisibleColumns(tabConfig.columns || []);
    }
  }, [entitlements, activeTab]);

  return (
    <TableContainer
      sx={{
        backgroundColor: '#2d2d2d',
        border: '1px solid #444',
        borderRadius: '8px',
      }}
    >
      <Table>
        <TableHead>
          <TableRow>
            <TableCell
              sx={{
                color: '#fff',
                borderBottom: '1px solid #444',
                borderRight: '1px solid #444', // Added right border for the first cell
                backgroundColor: '#1c1c1c',
              }}
            ></TableCell>
            {visibleColumns.map((col, index) => (
              <TableCell
                key={col}
                sx={{
                  color: '#fff',
                  borderBottom: '1px solid #444',
                  // Add border to all but the last column
                  borderRight: index < visibleColumns.length - 1 ? '1px solid #444' : 'none',
                  backgroundColor: '#1c1c1c',
                }}
              >
                {col}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={visibleColumns.length + 1}
                sx={{
                  color: '#ccc',
                  borderBottom: '1px solid #444',
                }}
              >
                <Typography align="center">No Rows To Show</Typography>
              </TableCell>
            </TableRow>
          ) : (
            rows.map((r) => (
              <TableRow
                key={r.id}
                sx={{
                  // Ensures the bottom border is visible for all rows except the last
                  '& td': { borderBottom: '1px solid #444' },
                  '&:last-child td': { borderBottom: 'none' }
                }}
              >
                <TableCell padding="checkbox" sx={{ color: '#fff', borderRight: '1px solid #444' }}>
                  <Checkbox sx={{ color: '#fff' }} />
                </TableCell>
                {visibleColumns.map((col, index) => (
                  <TableCell
                    key={col}
                    sx={{
                      color: '#ccc',
                      // Add border to all but the last column
                      borderRight: index < visibleColumns.length - 1 ? '1px solid #444' : 'none',
                    }}
                  >
                    {r[col]}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}