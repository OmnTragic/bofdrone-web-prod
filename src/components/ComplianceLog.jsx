import React, { useState, useEffect } from 'react';

const ComplianceLog = () => {
  const [logs, setLogs] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const response = await fetch('/api/compliance');
        if (!response.ok) throw new Error('Failed to fetch logs');
        const data = await response.json();
        setLogs(data.logs);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchLogs();
    const interval = setInterval(fetchLogs, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="compliance-log-container">
      <div className="log-header">
        <span className="log-title">SYSTEM.DAEMON // COMPLIANCE_LOG</span>
        <span className="log-status">LIVE</span>
      </div>
      <div className="log-content">
        {error ? (
          <div className="log-error">ERR: {error}</div>
        ) : (
          logs.map((log, index) => (
            <div key={index} className="log-line">
              <span className="prompt">&gt; </span>
              <span className="log-time">[{log.timestamp}]</span>{' '}
              <span className="log-action">{log.action}</span>{' '}
              <span className={`log-status-badge status-${log.status ? log.status.toLowerCase() : 'unknown'}`}>
                {log.status}
              </span>{' '}
              <span className="log-pilot">({log.pilot})</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ComplianceLog;
