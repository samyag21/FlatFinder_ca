"use client";
import dynamic from "next/dynamic";

const AreaMap = dynamic(() => import("@/components/AreaMap"), {
  ssr: false,
  loading: () => <p>Loading...</p>,
});

export default function MapBox({ area }: { area: string }) {
  return <AreaMap area={area} />;
}
