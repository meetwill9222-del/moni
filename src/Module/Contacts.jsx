import React from 'react';

const IPhoneFrame = ({ children }) => {
  return (
    <div className="relative w-[375px] h-[720px] bg-black rounded-[60px] shadow-xl mx-auto p-6">
      {/* Notch */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[150px] h-[30px] bg-gray-900 rounded-b-[30px] z-10 flex justify-center items-center space-x-2">
        <div className="w-12 h-2 bg-gray-700 rounded-full"></div>
        <div className="w-4 h-4 bg-gray-700 rounded-full"></div>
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

const ContactsView = ({ contacts = [], selectedClientId }) => {
  const filteredContacts = selectedClientId
    ? contacts.filter(c => String(c.client_id) === String(selectedClientId))
    : contacts;

  return (
    <IPhoneFrame>
      {/* Top bar */}
      <div className="h-10 bg-gray-800 text-white flex items-center justify-center px-4 font-semibold border-b border-gray-700">
        <span>Contacts</span>
      </div>

      {/* Scrollable contact list */}
      <div className="flex-1 overflow-y-auto p-4">
        {filteredContacts.length === 0 ? (
          <p className="text-center text-gray-500 mt-8">No contacts found</p>
        ) : (
          filteredContacts.map((contact, i) => (
            <div
              key={i}
              className="flex items-center justify-between px-4 py-3 border-b border-gray-700"
            >
              <div>
                <div className="font-medium text-white">
                  {contact.name || 'Unknown'}
                </div>
                <div className="text-xs text-gray-400">{contact.phone}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </IPhoneFrame>
  );
};

export default ContactsView;
