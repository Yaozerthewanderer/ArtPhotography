import { notFound } from "next/navigation";
import { supabase } from "./supabase";

export async function getShootingArt() {
  const { data, error } = await supabase
    .from("shootArt")
    .select("*")
    .order("id");

  if (error) {
    console.error(error);
    throw new Error("Paintings could not be loaded");
  }

  return data;
}
