import { useState, useRef } from "react";
import Device from "@/services/Device";

const useDevice = () => {
  // TODO: Consider using static factory method in Device class
  const deviceRef = useRef<Device>(new Device());

  const connect = async () => {
    await deviceRef.current.connect();
  };
  const disconnect = () => {};

  // TODO: should return device info stuff
  return [connect, disconnect];
};

export default useDevice;
