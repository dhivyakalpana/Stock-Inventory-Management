
import React from 'react';

function DataTable({
                       columns = [],
                       data = [],
                       loading = false,
                       emptyMessage = 'No records found',
                       rowKey = 'id'
                   }) {
    return (
        <div className="data-table-wrapper">
            <div className="table-responsive">
                <table className="table data-table">
                    <thead>
                    <tr>
                        {columns.map((column) => (
                            <th key={column.key}>
                                {column.label}
                            </th>
                        ))}
                    </tr>
                    </thead>

                    <tbody>
                    {loading ? (
                        <tr>
                            <td colSpan={columns.length} className="text-center py-4">
                                Loading data...
                            </td>
                        </tr>
                    ) : data.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="text-center py-4">
                                {emptyMessage}
                            </td>
                        </tr>
                    ) : (
                        data.map((row, index) => (
                            <tr key={row[rowKey] ?? index}>
                                {columns.map((column) => (
                                    <td key={column.key}>
                                        {column.render
                                            ? column.render(row)
                                            : row[column.key] ?? '-'}
                                    </td>
                                ))}
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default DataTable;
