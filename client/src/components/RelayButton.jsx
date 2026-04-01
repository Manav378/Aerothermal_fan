import React, { useContext } from 'react';
import { Appcontent } from '../context/Appcontext';
import { toast } from "react-toastify";
import axios from 'axios';

const RelayButton = () => {

  const { backendUrl, key, IsOnlineDeviceData } = useContext(Appcontent);

  // ✅ SINGLE SOURCE OF TRUTH
  const isOn = IsOnlineDeviceData?.relayState || false;

  const toggleRelay = async () => {
    try {

      if (!IsOnlineDeviceData?.isOnline) {
        toast.error("Device is Offline ❌");
        return;
      }

      if (!key) {
        toast.error("Device not connected");
        return;
      }

      const newState = !isOn;

      await axios.post(
        `${backendUrl}/api/dashboard/relay/${key}`,
        { relayState: newState },
        { withCredentials: true }
      );

      // ❌ NO setState here
      // UI automatically update hoga fetch se

    } catch (error) {
      console.log("Relay error:", error.response?.data || error.message);
    }
  };

  return (
    <div className="flex justify-center items-start w-full px-2 mt-4">

      <div className="w-full max-w-xs 
        bg-gray-100 dark:bg-[#1e293b] 
        rounded-2xl shadow-xl p-4 text-center">

        <h2 className="text-base sm:text-lg font-semibold mb-4">
          Relay Control
        </h2>

        <button
          onClick={toggleRelay}
          className={`mx-auto flex cursor-pointer items-center justify-center 
            w-24 h-24 rounded-full font-bold transition-all duration-300
            ${isOn 
              ? "bg-green-500 shadow-[0_0_25px_rgba(34,197,94,0.6)]" 
              : "bg-red-500 shadow-[0_0_25px_rgba(239,68,68,0.6)]"
            }`}
        >
          {isOn ? "ON" : "OFF"}
        </button>

        <p className="mt-4 text-sm">
          Status:
          <span className={`ml-2 font-semibold 
            ${isOn ? "text-green-500" : "text-red-500"}`}>
            {isOn ? "Active" : "Inactive"}
          </span>
        </p>

      </div>

    </div>
  );
};

export default RelayButton;