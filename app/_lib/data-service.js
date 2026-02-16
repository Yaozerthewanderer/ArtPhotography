import { notFound } from "next/navigation";
import { supabase } from "./supabase";

export async function getPainting(id) {
  const { data, error } = await supabase
    .from("painting")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    notFound();
  }
  return data;
}

export async function getInstallations() {
  const { data, error } = await supabase
    .from("painting")
    .select(
      "id, created_at, title, medium, year, collection, status, type, available, website, thumbnail, highres, dimensions, show_title, exhibited, info, inventory"
    )
    .eq("type", "installation");

  if (error) {
    console.error(error);
    notFound();
  }
  return data;
}

export async function getPaintings() {
  const { data, error } = await supabase
    .from("painting")
    .select("*")
    .order("title");

  if (error) {
    console.error(error);
    throw new Error("Cabins could not be loaded");
  }

  return data;
}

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
/////////////
// CREATE

export async function createGuest(newGuest) {
  const { data, error } = await supabase.from("guests").insert([newGuest]);

  if (error) {
    console.error(error);
    throw new Error("Guest could not be created");
  }

  return data;
}

export async function createBooking(newBooking) {
  const { data, error } = await supabase
    .from("bookings")
    .insert([newBooking])
    // So that the newly created object gets returned!
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking could not be created");
  }

  return data;
}

/////////////
// UPDATE

// The updatedFields is an object which should ONLY contain the updated data
// export async function updateGuest(id, updatedFields) {
//   const { data, error } = await supabase
//     .from("guests")
//     .update(updatedFields)
//     .eq("id", id)
//     .select()
//     .single();

//   if (error) {
//     console.error(error);
//     throw new Error("Guest could not be updated");
//   }
//   return data;
// }

export async function updateBooking(id, updatedFields) {
  const { data, error } = await supabase
    .from("bookings")
    .update(updatedFields)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking could not be updated");
  }
  return data;
}

/////////////
// DELETE

export async function deleteBooking(id) {
  const { data, error } = await supabase.from("bookings").delete().eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("Booking could not be deleted");
  }
  return data;
}
