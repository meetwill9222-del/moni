import React from "react";

const IPhoneFrame = ({ children }) => {
  return (
    <div className="relative w-[375px] h-[720px] bg-black rounded-[60px] shadow-xl mx-auto p-6">
      {/* Notch */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[150px] h-[30px] bg-gray-900 rounded-b-[30px] z-10 flex justify-center items-center space-x-2">
        <div className="w-12 h-2 bg-gray-700 rounded-full"></div> {/* speaker */}
        <div className="w-4 h-4 bg-gray-700 rounded-full"></div> {/* camera */}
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

const BatteryIndicator = ({ percentage }) => {
  const batteryLevel = Math.min(Math.max(percentage, 0), 100);
  const fillColor =
    batteryLevel > 50
      ? "bg-green-500"
      : batteryLevel > 20
      ? "bg-yellow-400"
      : "bg-red-500";

  return (
    <div className="flex items-center space-x-2" style={{ height: "20px", minWidth: 60 }}>
        {/* Battery body */}
        <div className="relative w-14 h-full border-2 border-gray-400 rounded-sm overflow-hidden">
            {/* Fill */}
            <div
            className={`h-full ${fillColor} transition-all duration-500 flex items-center justify-center`}
            style={{ width: `${batteryLevel}%` }}
            >
            <span className="text-[10px] text-black font-mono font-bold absolute">{batteryLevel}%</span>
            </div>

            {/* Battery head */}
            <div className="absolute right-[-6px] top-[3px] w-1.5 h-[14px] bg-gray-400 rounded-sm"></div>
        </div>
        </div>

  );
};

const ConnectedClients = ({ clients = [], selectedClientId=null, setSelectedClientId, loading=false,micActive = false, micStates=false, toggleMic = () => {} }) => {
//     setselectedNotifications = selectedClientId
//     ? notifications.filter(n => n.clientId === selectedClientId)
//     : [];

//   setselectedCallLogs = selectedClientId
//     ? callLogs.filter(c => c.clientId === selectedClientId)
//     : [];

//console.log("Selected notifications:", setselectedNotifications);
const uniqueClients = Array.from(
  new Map(clients.map(c => [c.id, c])).values()
);
  return (
    <IPhoneFrame>
      {/* iPhone top bar */}
       <div
        className="p-4 text-white flex flex-col h-full">
        <h2 className="text-xl font-semibold mb-4 flex items-center space-x-2">
            <span role="img" aria-label="person">👨🏻‍💼</span>
            <span>Clients</span>
        </h2>

      {/* Scrollable clients list */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {loading ? (
          <p className="text-center text-gray-400 mt-8">Loading...</p>
        ) : clients.length === 0 ? (
          <p className="text-center text-gray-400 mt-8">No clients connected</p>
        ) : (
          uniqueClients.map((client) => (
            <div
              key={client.id}
              onClick={() => {
                    setSelectedClientId(client.id);
                    console.log("Selected Client ID:", client.id);
                }}
              className={`bg-gray-800 p-3 rounded-lg shadow flex flex-col space-y-1 cursor-pointer
                ${selectedClientId === client.id ? "ring-2 ring-blue-400" : ""}
              `}
            >
              <div className="flex justify-between items-center">

                {/* Record button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation(); // prevent selecting client
                      toggleMic(client.id); // pass client.id if needed
                    }}
                    className={`w-6 h-6 rounded-full transition-colors duration-300 
                      ${micStates[client.id] ? 'bg-green-600' : 'bg-red-600'}`}
                    title={micActive ? "Stop Recording" : "Start Recording"}
                  />
                <p className="font-semibold text-white">{client.name}</p>
                <BatteryIndicator percentage={client.batteryPercentage} />
              </div>
              <p className="text-xs text-gray-400">
                ID: {client.id} • Address: {client.address} • A : {client.admin}
              </p>
            </div>
          ))
        )}
      </div>
      </div>
    </IPhoneFrame>
  );
};

export default ConnectedClients;
