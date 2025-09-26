import React from 'react';

const IPhoneFrame = ({ children }) => {
  return (
    <div className="relative w-[375px] h-[720px] bg-black rounded-[60px] shadow-xl mx-auto p-6">
      {/* Notch */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[150px] h-[30px] bg-gray-900 rounded-b-[30px] z-10 flex justify-center items-center space-x-2">
        <div className="w-12 h-2 bg-gray-700 rounded-full"></div> {/* speaker */}
        <div className="w-4 h-4 bg-gray-700 rounded-full"></div>   {/* camera */}
      </div>

      {/* Screen */}
      <div className="absolute top-14 left-6 right-6 bottom-6 bg-gray-900 rounded-3xl overflow-hidden shadow-inner flex flex-col">
        {children}
      </div>

      {/* Home indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-gray-700 rounded-full"></div>
    </div>
  );
};

const CallLogs = ({ callLogs = [], selectedClientId }) => {
  const filteredCallLogs = selectedClientId
    ? callLogs.filter(log => Number(log.clientId) === Number(selectedClientId))
    : [];

  const logsToShow = filteredCallLogs.length > 0 ? filteredCallLogs : callLogs;
  
 return (
    <IPhoneFrame>
      {/* iPhone top bar */}
      <div className="h-10 bg-gray-800 text-white flex items-center justify-between px-4 font-semibold border-b border-gray-700">
        <span>Recents</span>
        <div className="space-x-4 text-sm">
          <button className="text-blue-400 hover:text-blue-500">All</button>
          <button className="text-gray-400 hover:text-gray-500">Missed</button>
        </div>
      </div>

      {/* Scrollable call log or no calls message */}
      <div className="flex-1 overflow-y-auto p-4">
        {logsToShow.length === 0 ? (
          <p className="text-center text-gray-500 mt-8">No recent calls</p>
        ) : (
          logsToShow.map((log, i) => (
            <div
              key={i}
              className="flex items-center justify-between px-4 py-3 border-b border-gray-700"
            >
              <div>
                <div className="font-medium text-white">
                  {log.name || log.number || 'Unknown'}
                </div>
                <div className="text-xs text-gray-400">
                  {log.type === 1
                    ? 'Incoming'
                    : log.type === 2
                    ? 'Outgoing'
                    : 'Missed'}{' '}
                  • {log.duration ? `${log.duration} secs` : 'Phone'}
                </div>
              </div>
              <div className="text-xs text-gray-500">{log.time}</div>
            </div>
          ))
        )}
      </div>
    </IPhoneFrame>
  );
};

export default CallLogs;
