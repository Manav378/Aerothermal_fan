import React, { useState, useEffect, useContext } from "react";
import { Appcontent } from "../context/Appcontext";
import { toast } from "react-toastify";
import axios from "axios";

const RelayButton = () => {
  const { backendUrl, key, IsOnlineDeviceData } = useContext(Appcontent);

  // 🔥 null initially → avoid wrong UI on refresh
  const [isOn, setIsOn] = useState(null);

  // ✅ SYNC WITH BACKEND (MAIN FIX)
  useEffect(() => {
    if (IsOnlineDeviceData?.relayState !== undefined) {
      setIsOn(IsOnlineDeviceData.relayState);
    }
  }, [IsOnlineDeviceData]);

  // 🔥 TOGGLE FUNCTION
  const toggleRelay = async () => {
    try {
      // ❌ Offline check
      if (!IsOnlineDeviceData?.isOnline) {
        toast.error("Device is Offline ❌");
        return;
      }

      // ❌ Key check
      if (!key) {
        toast.error("Device not connected");
        return;
      }

      const newState = !isOn;

      // ⚡ Optimistic UI (fast feel)
      setIsOn(newState);

      const response = await axios.post(
        `${backendUrl}/api/dashboard/relay/${key}`,
        { relayState: newState },
        { withCredentials: true }
      );

      if (!response.data.success) {
        throw new Error("Relay update failed");
      }

    } catch (error) {
      toast.error("Relay failed ❌");
      console.log("Relay error:", error.response?.data || error.message);

      // ❗ rollback UI if API fails
      setIsOn(prev => !prev);
    }
  };

  return (
    <div className="flex justify-center items-start w-full px-2 mt-4">

      <div className="w-full max-w-xs 
        bg-gray-100 dark:bg-[#1e293b] 
        rounded-2xl shadow-xl p-4 text-center h-fit">

        {/* Title */}
        <h2 className="text-base sm:text-lg font-semibold 
          text-gray-800 dark:text-white mb-4">
          Relay Control
        </h2>

        {/* Button */}
        <button
          onClick={toggleRelay}
          disabled={isOn === null || !IsOnlineDeviceData?.isOnline}
          className={`mx-auto flex items-center cursor-pointer justify-center 
            w-20 h-20 sm:w-24 sm:h-24 
            rounded-full text-sm sm:text-lg font-bold 
            transition-all duration-300 transform 
            ${isOn 
              ? "bg-green-500 shadow-[0_0_25px_rgba(34,197,94,0.6)]" 
              : "bg-red-500 shadow-[0_0_25px_rgba(239,68,68,0.6)]"
            }
            ${!IsOnlineDeviceData?.isOnline 
              ? "opacity-50 cursor-not-allowed" 
              : "hover:scale-105 active:scale-95"
            }`}
        >
          {isOn === null ? "Offline" : isOn ? "ON" : "OFF"}
        </button>

        {/* Status */}
        <p className="mt-4 text-xs sm:text-sm 
          text-gray-600 dark:text-gray-300">
          Status:
          <span className={`ml-2 font-semibold 
            ${isOn 
              ? "text-green-600 dark:text-green-400" 
              : "text-red-600 dark:text-red-400"
            }`}>
            {isOn === null ? "Loading..." : isOn ? "Active" : "Inactive"}
          </span>
        </p>

      </div>

    </div>
  );
};

export default RelayButton;