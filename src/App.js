import React, { useEffect, useState } from 'react';
import './index.css';
import NotificationsComponent from './Module/NotificationsComponent';
import CallLogs from './Module/Call_Logs';
import ConnectedClients from './Module/Connected_Clients';
import { useRef } from 'react';
import MicAudioPlayer from './Module/MicAudioPlayer';
import ContactsView from './Module/Contacts';
import { supabase } from './Module/supabaseClient';
import CallRecordings from './Module/CallRecordings';
import LocationsMap from './Module/LocationsMap';
// import LocationsMap from './Module/LocationsMap';

const base_url="wss://monitor-production-f146.up.railway.app"; //628
const http_url="https://monitor-production-f146.up.railway.app"; //628
// const base_url="ws://localhost:3000";
// const http_url="http://localhost:3000";
const socket = new WebSocket(base_url+"/control");


function App() {
  const hasFetched = useRef(false);
  const [callLogs, setCallLogs] = useState([]);
  const [selectedCallLogs, setselectedCallLogs] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [selectedNotifications, setselectedNotifications] = useState([]);
  const [liveNotification, setLiveNotification] = useState(null);
  const [clients, setClients] = useState([]);
  const [micActive, setMicActive] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedClientId, setSelectedClientId] = useState(null);
  const [micStates, setMicStates] = useState({});
  const [LastMicAudio, setLastMicAudio] = useState({});
  const [contacts, setContacts] = useState([]);
  const [recording, setRecording] = useState([]);
  // const [locations, setLocations] = useState([]);
  
  const locations = [
    {
      clientId: '1',
      clientName: 'Client One',
      lat: 37.4219983,
      long: -122.084,
      last_used: '2025-05-31T12:00:00Z',
    },
    // {
    //   clientId: '2',
    //   clientName: 'Client Two',
    //   lat: 34.0522,
    //   long: -118.2437,
    //   last_used: '2025-05-30T14:30:00Z',
    // },
  ];

  useEffect(() => {
   // const socket = new WebSocket(base_url+"/control");
    if (hasFetched.current) return;
      hasFetched.current = true;

    fetch(http_url+'/api/call-logs')
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        // If status 204 (No Content) or empty body, handle accordingly
        return response.text().then(text => text ? JSON.parse(text) : []);
      })
      .then(data => {
        //console.log(data);
        //setCallLogs(data); commmented this on 31st may to retrieve from supabase
        fetchCallLogs();
        // do something with data
      })
      .catch(err => {
        console.error('Fetch error:', err);
      });

    fetch(http_url+"/api/notifications")
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        // If status 204 (No Content) or empty body, handle accordingly
        return response.text().then(text => text ? JSON.parse(text) : []);
      })
      .then(data => {
        //console.log("noty",data);
        //setNotifications(data);  removed this on 31st may for getting from supabase
        fetchNotifications();
        // Notifications();
        console.log("Here");
        // do something with data
      })
      .catch(err => {
        console.error('Fetch error:', err);
      });

      fetch(http_url + "/api/battery")
        .then(res => res.json())
        .then(data => {
          console.log("Battery Clients:", data);
          // show in UI
           fetch(http_url+"/api/clients")  // Use the correct base URL
            .then((res) => res.json())
            .then((data) => {
              setClients(data);
              setLoading(false);
            })
            .catch((err) => {
              console.error("Failed to fetch clients:", err);
              setLoading(false);
            });
        })
        .catch(err => console.error("Battery fetch error:", err));

      //  fetch(http_url + "/api/contacts")
      //   .then(res => res.json())
      //   .then(
      //   fetchContacts())
      //   .catch(err => console.error('Error loading contacts', err));

      fetch(http_url + "/api/location")
        .then(res => res.json())
        .then(data => {
          // DO here something
        }
        )
        .catch(err => console.error('Error loading locations', err));

         socket.onopen = () => {
          console.log("✅ WebSocket connected - ");
          socket.send("{\"type\":\"ping\"}");
          //socket.send("{\"type\":\"set_admin\",\"remoteAddress\":\"::ffff:100.64.0.3\",\"admin\":\"true\"}");
          //socket.send("{\"type\":\"set_name\",\"name\":\"Admin\"}");
          // socket.send(JSON.stringify({ type: "get_location" }));
          // ws.send(JSON.stringify({ type: "get_location" }));
        };

        fetchRecording();
        fetchContacts();
        

    // socket.onmessage = (event) => {
    //   const data = JSON.parse(event.data);
    //   if (data.type === "notification_live") {
    //     setLiveNotification(data.notification);
    //     setNotifications(prev => [data.notification, ...prev].slice(0, 50));
    //   }
    // };
    //const audioContext = new (window.AudioContext || window.webkitAudioContext)();

    socket.onmessage = (event) => {
      console.log("📩 Raw message received:", event.data);

      try {
        const data = JSON.parse(event.data);
        //console.log("📦 Parsed message:", data);

        if (data.type === "mic_audio") {
          setLastMicAudio(data.data);
        }
        else if (data.type === "notification_response") {
            const newNotifications = Array.isArray(data.notifications)
              ? data.notifications
              : [data.notifications];

            setNotifications(prev => [...newNotifications, ...prev].slice(0, 50));
          }
          else if (data.type === "notification_live") { //received noty
            setLiveNotification(data.notification);
            setNotifications(prev => [data.notification, ...prev].slice(0, 50));
          }
      } catch (e) {
        console.error("❌ JSON parse error:", e);
      }
};

    // socket.onopen = () => {
    //   console.log("✅ WebSocket connected - ",socket.clientId);
    // };
    // socket.onmessage = (event) => {
    //   try{
    //       const data = JSON.parse(event.data);
    //       console.log(data);

    //       if (data.type === "mic_audio") {
    //         <MicAudioPlayer socket={socket} />
    //         console.log("🎙️ RECEIVED MIC AUDIO");
    //         // try {
    //         //   const base64 = data.data;
    //         //   const raw = atob(base64);
    //         //   const buffer = new ArrayBuffer(raw.length);
    //         //   const view = new Uint8Array(buffer);
    //         //   for (let i = 0; i < raw.length; i++) {
    //         //     view[i] = raw.charCodeAt(i);
    //         //   }

    //         //   const sampleCount = view.length / 2;
    //         //   const audioBuffer = audioContext.createBuffer(1, sampleCount, 16000);
    //         //   const floatArray = audioBuffer.getChannelData(0);

    //         //   let nonZero = 0;
    //         //   for (let i = 0; i < sampleCount; i++) {
    //         //     const low = view[i * 2];
    //         //     const high = view[i * 2 + 1];
    //         //     const int16 = (high << 8) | low;
    //         //     const signed = int16 >= 0x8000 ? int16 - 0x10000 : int16;
    //         //     const float = signed / 32768;
    //         //     if (float !== 0) nonZero++;
    //         //     floatArray[i] = float * 2; // Optional gain boost
    //         //   }

    //         //   console.log(`➡️ Bytes: ${view.length}, Samples: ${sampleCount}, Non-zero: ${nonZero}`);

    //         //   const source = audioContext.createBufferSource();
    //         //   source.buffer = audioBuffer;
    //         //   source.connect(audioContext.destination);
    //         //   source.start();
    //         // } catch (e) {
    //         //   console.error("🔇 Error decoding mic_audio:", e);
    //         // }
    //       }
    //       else if (data.type === "notification_response") {
    //         const newNotifications = Array.isArray(data.notifications)
    //           ? data.notifications
    //           : [data.notifications];

    //         setNotifications(prev => [...newNotifications, ...prev].slice(0, 50));
    //       }
    //       else if (data.type === "notification_live") { //received noty
    //         setLiveNotification(data.notification);
    //         setNotifications(prev => [data.notification, ...prev].slice(0, 50));
    //       }
    //     }
    //     catch(e){
    //       console.error("🔇 Error decoding :", e);
    //     }
    // };
    // return () => {
    //   socket.onmessage = null;
    // };
  }, []);

  // const toggleMic = () => {
  //   const command = micActive ? "stop_mic" : "start_mic";
  //   socket.send(JSON.stringify({ type: command }));
  //   setMicActive(!micActive);
  // };
  const toggleMic = (clientId) => {
  const isActive = micStates[clientId] || false;
  const command = isActive ? "stop_mic" : "start_mic";
    console.log(JSON.stringify({ type: command, client: clientId+"" }));
  socket.send(JSON.stringify({ type: command, client: clientId+"" })); // include clientId if needed

  setMicStates(prev => ({
    ...prev,
    [clientId]: !isActive
  }));
};

async function fetchNotifications() {
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .order('post_time', { ascending: false });

    if (error) {
      console.error('❌ Error fetching notifications:', error);
    } else {
      setNotifications(data || []); // ✅ Always set to array
    }

  }

async function fetchCallLogs() {
    const { data, error } = await supabase
      .from('call_logs')
      .select('*')
      .order('id', { ascending: false });

    if (error) {
      console.error('❌ Error fetching notifications:', error);
    } else {
      setCallLogs(data || []); // ✅ Always set to array
    }

  }
async function fetchContacts() {
    const { data, error } = await supabase
      .from('contacts')
      .select('*')
      .order('synced_at', { ascending: false });

    if (error) {
      console.error('❌ Error fetching notifications:', error);
    } else {
      setContacts(data || []); // ✅ Always set to array
    }

  }
async function fetchRecording() {
    const { data, error } = await supabase
      .from('call_recordings')
      .select('*')
      .order('recorded_at', { ascending: false });

    if (error) {
      console.error('❌ Error fetching notifications:', error);
    } else {
      setRecording(data || []); // ✅ Always set to array
    }

  }
async function fetchLocation() {
    const { data, error } = await supabase
      .from('call_recordings')
      .select('*')
      .order('recorded_at', { ascending: false });

    if (error) {
      console.error('❌ Error fetching notifications:', error);
    } else {
      setRecording(data || []); // ✅ Always set to array
    }

  }
  return (
    <div className="bg-black min-h-screen text-white flex flex-col items-center">
      <div className="max-w-7xl w-full px-6 mt-6">
        <div className="bg-gray-800 rounded-xl p-4 shadow-md text-center mb-6">
          <h1 className="text-2xl font-bold text-white">WELCOME 2 ADMIN PANEL</h1>
        </div>
      </div>
      
     <MicAudioPlayer base64={LastMicAudio} />
    

     <div className="max-w-full w-full p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {/* Under Development */}
        <ConnectedClients
            clients={clients}
            selectedClientId={selectedClientId}
            setSelectedClientId={setSelectedClientId}
            loading={loading}
            micActive={!!micStates[selectedClientId]} 
            micStates={micStates}
            toggleMic={toggleMic}
          />
        {/* <div className="bg-gray-900 text-white p-4 rounded-xl shadow-md min-h-[600px]">

          <h2 className="text-lg font-bold mb-4">Connected Clients</h2>
          {loading ? (
            <p className="text-gray-400">Loading...</p>
          ) : clients.length === 0 ? (
            <p className="text-gray-400">No clients connected</p>
          ) : (
            <ul className="space-y-2 max-h-72 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-800">
              {clients.map((client) => (
                <li key={client.id} className="bg-gray-800 p-3 rounded-md">
                  <p className="font-semibold">{client.name}</p>
                  <p className="text-xs text-gray-400">ID: {client.id} • Address: {client.address}</p>
                  <BatteryIndicator percentage={client.batteryPercentage} />

                </li>
              ))}
            </ul>
          )}
        </div> */}
        
         {/* Notifications */}
        <NotificationsComponent 
        notifications={notifications} 
        selectedClientId={selectedClientId}
        />
        
       
        {/* Call Logs */}
        <CallLogs 
        callLogs={callLogs} 
        selectedClientId={selectedClientId}
        />

         {/* Call Logs */}
        <ContactsView 
         contacts={contacts} selectedClientId={selectedClientId}
        />
      </div>
      <div className="max-w-full w-full p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
         {/* Mic Control
        <div className="bg-gray-800 rounded-xl p-4 shadow-md">
          <h2 className="text-xl font-semibold mb-2">🎙️ Mic Control</h2>
         <button
            onClick={toggleMic}
            className={`w-full px-4 py-2 rounded text-white ${micActive ? 'bg-red-600' : 'bg-green-600'}`}
          >
            {micActive ? "Stop Mic" : "Start Mic"}
          </button>
          {/* <p className="mt-2 text-center">{micActive ? "Listening..." : "Mic is off"}</p> */}
        {/* </div> */} 
         {/* Call Logs */}
        
        <CallRecordings recordings={recording} selectedClientId={selectedClientId} />

        {/*<LocationsMap locations={locations} />*/}
        <LocationsMap locations={locations} selectedClientId="1" />
        </div>

    </div>
  );
}

function BatteryIndicator({ percentage }) {
  const batteryLevel = Math.min(Math.max(percentage, 0), 100);
  const fillColor =
    batteryLevel > 50 ? "bg-green-500" :
    batteryLevel > 20 ? "bg-yellow-400" :
    "bg-red-500";

  return (
    <div className="flex items-center space-x-1" style={{ height: '24px' }}>
      <div className="relative w-10 h-full border-2 border-gray-400 rounded-sm flex items-center">
        <div
          className={`${fillColor} h-full rounded-sm transition-all duration-500`}
          style={{ width: `${batteryLevel}%` }}
        />
        <div className="w-1 h-3 bg-gray-400 absolute right-[-6px] top-1 rounded-sm"></div>
      </div>
      <span className="text-xs text-gray-400 font-mono leading-none">{batteryLevel}%</span>
    </div>
  );
}


export default App;
