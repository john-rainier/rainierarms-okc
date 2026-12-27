import { Suspense } from "react";
import { connection } from "next/server";
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

async function DynamicMarker() {
  await connection();
  return null;
}

export default function StudioPage() {
  return (
    <>
      <NextStudio config={config} />
      <Suspense fallback={null}>
        <DynamicMarker />
      </Suspense>
    </>
  );
}
