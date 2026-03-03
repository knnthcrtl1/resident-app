import { useRouter } from "expo-router";
import React from "react";

export default function PassDetails() {
  const { query } = useRouter();
  const { id } = query;

  return <div>Pass details for {id}</div>;
}
