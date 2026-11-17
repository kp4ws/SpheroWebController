import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Home() {
  const device = {
    name: "Test"
  }
  
  const handleConnect = () => {};
  const handleDisconnect = () => {};

  return (
    <>
      <section>
        <div className="hero"></div>
        <div>
          <h1>Sphero Controller</h1>
        </div>
        {!device ? (
          <Button onClick={handleConnect}>Connect</Button>
        ) : (
          <Button onClick={handleDisconnect}>Disconnect</Button>
        )}
      </section>

      <section>
      {
        !device ? (<div>Device connected: {device.name}</div>) : (<div></div>)
      }
        {device ? (
          <div>Device connected: {device.name}</div>
        ) : (
          <div>Device not connected ...</div>
        )}
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}
