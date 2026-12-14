const SPHERO_UUIDS = {
  BLE_SERVICE: { UUID: "" },
  CONTROL_SERVICE: { UUID: "" },
} as const;

export default class Device {
  private server?: BluetoothRemoteGATTServer;
  private commandChar?: BluetoothRemoteGATTCharacteristic;

  async connect(): Promise<void> {
    try {
      const device = await navigator.bluetooth.requestDevice({
        filters: [{ namePrefix: "SK-" }],
        optionalServices: [
          SPHERO_UUIDS.CONTROL_SERVICE.UUID,
          SPHERO_UUIDS.BLE_SERVICE.UUID,
        ],
      });

    //   TODO: finish remaining implementation
    } catch (error) {
      alert(error);
    }
  }
}
