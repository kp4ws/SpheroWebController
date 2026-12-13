import { Button } from "@/components/ui/button";
import useDevice from "@/hooks/useDevice";
import { useState } from "react";

export default function Home() {
  const [connect, disconnect] = useDevice();

  return (
    <div className="mt-5 p-6">

      <section className="mb-10">
        <div className=""></div>
        <div>
          <h1>Sphero Controller</h1>
        </div>

        <div className="mb-2">
          <Button onClick={connect}>Connect</Button>
        </div>

        <div className="">
          <div>Device connected:</div>
        </div>

      </section>

      {/* CONTROLS SECTION */}
      <section>
        <div>
          <p className="font-bold">Controls</p>
        </div>
        <div>
          {/* TODO: add callbacks for these buttons */}
          <Button >Forward</Button>
          <Button >Left</Button>
          <Button >Right</Button>
          <Button >Back</Button>
        </div>
        <div>
          <Button >Read Value</Button>
        </div>
      </section>

    </div>
  );
}
