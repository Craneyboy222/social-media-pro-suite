import React from 'react';

interface TableProps {
  headers: string[];
  data: Record<string, any>[];
}

const Table: React.FC<TableProps> = ({ headers, data }) => (
  <table className="table-auto w-full">
    <thead>
      <tr>
        {headers.map(header => (
          <th key={header} className="px-4 py-2">{header}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {data.map((row, index) => (
        <tr key={index}>
          {headers.map(header => (
            <td key={header} className="border px-4 py-2">{row[header]}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

export default Table;