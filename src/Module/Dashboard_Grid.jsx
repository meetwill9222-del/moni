import React from 'react';

const DashboardGrid = ({ websocketClients = [], micStatus, callLogs, notifications }) => {
  return (
    <div className="max-w-full w-full p-6 grid grid-cols-4 gap-6">
      
      {/* 1. Mic Controls */}
      <div className="bg-gray-800 p-4 rounded-lg text-white">
        <h2 className="text-lg font-semibold mb-4">Mic Controls</h2>
        {/* Replace with your actual mic start/stop controls */}
        <button className="px-4 py-2 bg-blue-600 rounded">Start Mic</button>
        <button className="px-4 py-2 bg-red-600 rounded ml-2">Stop Mic</button>
        <p className="mt-2">Status: {micStatus}</p>
      </div>

      {/* 2. Call Logs */}
      <div className="bg-gray-800 p-4 rounded-lg text-white overflow-auto">
        <h2 className="text-lg font-semibold mb-4">Call Logs</h2>
        {/* Example simple call logs display */}
        {callLogs.length === 0 ? (
          <p>No recent calls</p>
        ) : (
          <ul className="space-y-2 max-h-48 overflow-auto">
            {callLogs.map((call, i) => (
              <li key={i}>
                {call.name || call.number} - {call.type === 1 ? 'Incoming' : call.type === 2 ? 'Outgoing' : 'Missed'}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* 3. Notifications */}
      <div className="bg-gray-800 p-4 rounded-lg text-white overflow-auto">
        <h2 className="text-lg font-semibold mb-4">Notifications</h2>
        {notifications.length === 0 ? (
          <p>No notifications</p>
        ) : (
          <ul className="space-y-2 max-h-48 overflow-auto">
            {notifications.map((note, i) => (
              <li key={i}>{note.title || 'No Title'}</li>
            ))}
          </ul>
        )}
      </div>

      {/* 4. Under Development: WebSocket Clients List */}
      <div className="bg-gray-800 p-4 rounded-lg text-white overflow-auto">
        <h2 className="text-lg font-semibold mb-4">Clients List</h2>
        {websocketClients.length === 0 ? (
          <p>No WebSocket clients connected</p>
        ) : (
          <ul className="space-y-2 max-h-48 overflow-auto">
            {websocketClients.map((client, i) => (
              <li key={i}>
                Client #{i + 1} - ID: {client.id || 'Unknown'} {/* Customize based on your client info */}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default DashboardGrid;
