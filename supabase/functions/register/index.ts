// Save as supabase/functions/register/index.ts
import { createClient } from "npm:@supabase/supabase-js@2";
import { decodeBase64 } from "jsr:@std/encoding/base64";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};
const reply = (success: boolean, message: string) =>
  Response.json({ success, message }, { headers: cors });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });

  const admin = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SECRET_KEYS")!,
    { auth: { persistSession: false } },
  );

  try {
    const {
      email,
      password,
      badge_number,
      rank_id,
      unit_id,
      fcm_token,
      photo_base64,
    } = await req.json();

    if (
      !email ||
      !badge_number ||
      !rank_id ||
      !unit_id ||
      (password ?? "").length < 8
    ) {
      return reply(
        false,
        "Missing details, or password shorter than 8 characters.",
      );
    }
    if (photo_base64 && photo_base64.length > 2_000_000) {
      return reply(false, "Photo is too large.");
    }

    // Only a record that nobody has claimed yet can be registered
    const { data: person, error: findError } = await admin
      .from("personnel")
      .select("id")
      .eq("badge_number", badge_number)
      .eq("rank_id", rank_id)
      .eq("unit_id", unit_id)
      .is("user_id", null)
      .maybeSingle();
    if (findError) throw findError;
    if (!person)
      return reply(false, "Personnel record not found or already registered.");

    const { data: created, error: authError } =
      await admin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
      });
    if (authError) return reply(false, authError.message);
    const userId = created.user.id;

    const { data: claimed, error: claimError } = await admin
      .from("personnel")
      .update({
        user_id: userId,
        email,
        fcm_token: fcm_token ?? null,
        is_approved: false,
      })
      .eq("id", person.id)
      .is("user_id", null)
      .select("id");
    if (claimError || !claimed?.length) {
      await admin.auth.admin.deleteUser(userId); // don't leave an orphan login
      return reply(false, "Could not link your account. Please try again.");
    }

    // A photo problem should not undo a successful registration
    if (photo_base64) {
      try {
        const path = `${person.id}/profile-${Date.now()}.jpg`;
        const { error: uploadError } = await admin.storage
          .from("personnel-photos")
          .upload(path, decodeBase64(photo_base64), {
            contentType: "image/jpeg",
          });
        if (uploadError) throw uploadError;

        const { data } = admin.storage
          .from("personnel-photos")
          .getPublicUrl(path);
        const { error: saveError } = await admin
          .from("personnel")
          .update({
            photo_url: data.publicUrl,
            photo_bucket: "personnel-photos",
          })
          .eq("id", person.id);
        if (saveError) throw saveError;
      } catch (photoError) {
        console.error(photoError);
        return reply(true, "Registered, but the photo was not saved.");
      }
    }

    return reply(true, "Registration successful. Wait for approval.");
  } catch (e) {
    console.error(e);
    return reply(false, "Registration failed. Please try again.");
  }
});
