import React, { useEffect, useState } from 'react';

const IPhoneFrame = ({ children }) => {
  return (
    <div className="relative w-[375px] h-[720px] bg-black rounded-[60px] shadow-xl mx-auto p-6">
      {/* Top speaker + camera notch */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[150px] h-[30px] bg-gray-900 rounded-b-[30px] z-10 flex justify-center items-center space-x-2">
        <div className="w-12 h-2 bg-gray-700 rounded-full"></div> {/* speaker */}
        <div className="w-4 h-4 bg-gray-700 rounded-full"></div>   {/* camera */}
      </div>

      {/* Screen area */}
      <div className="absolute top-14 left-6 right-6 bottom-6 bg-gray-900 rounded-3xl overflow-hidden shadow-inner">
        {children}
      </div>

      {/* Bottom home indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-gray-700 rounded-full"></div>
    </div>
  );
};

const NotificationsComponent = ({ notifications, selectedClientId }) => {
const filteredNotifications = selectedClientId
  ? notifications.filter(n => Number(n.clientId) === Number(selectedClientId))
  : [];

const notificationsToShow = filteredNotifications.length > 0 ? filteredNotifications : notifications;

return (
  <IPhoneFrame>
    <div className="p-4 text-white flex flex-col h-full">
      <h2 className="text-xl font-semibold mb-4 flex items-center space-x-2">
        <span role="img" aria-label="bell">🔔</span>
        <span>Notifications</span>
      </h2>

      {notificationsToShow.length === 0 ? (
        <p className="text-gray-400 text-center mt-6">No notifications</p>
      ) : (
        <ul className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-800">
          {notificationsToShow.map((note, idx) => (
            <li
              key={idx}
              className="bg-gray-800 rounded-lg p-3 shadow-sm hover:bg-gray-700 transition-colors cursor-pointer"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-medium truncate max-w-[70%]">{note.title || 'No Title'}</h3>
                <time className="text-gray-400 text-xs whitespace-nowrap">
                  {formatPostTime(note.postTime)}
                </time>
              </div>
              <p className="text-gray-300 mt-1 text-sm line-clamp-2">{note.text || 'No message'}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  </IPhoneFrame>
);
};

function formatPostTime(timestamp) {
  if (!timestamp) return '-';
  const date = new Date(timestamp);
  return date.toLocaleString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  }).replace(',', '');
}

export default NotificationsComponent;
