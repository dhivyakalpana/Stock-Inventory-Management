
import React from 'react';
import { Download } from 'lucide-react';

function ExportButton({
                          data = [],
                          filename = 'stockflow-export.csv',
                          label = 'Export CSV'
                      }) {
    const handleExport = () => {
        if (!data.length) {
            alert('No data available to export.');
            return;
        }

        const headers = Object.keys(data[0]);

        const escapeCSV = (value) => {
            const text = String(value ?? '');
            return `"${text.replace(/"/g, '""')}"`;
        };

        const csvRows = [
            headers.map(escapeCSV).join(','),
            ...data.map((row) =>
                headers
                    .map((header) => escapeCSV(row[header]))
                    .join(',')
            )
        ];

        const csvContent = csvRows.join('\n');

        const blob = new Blob(
            ['\uFEFF' + csvContent],
            { type: 'text/csv;charset=utf-8;' }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');

        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);
    };

    return (
        <button
            type="button"
            className="btn btn-outline-primary export-button"
            onClick={handleExport}
        >
            <Download size={16} />
            {label}
        </button>
    );
}

export default ExportButton;
