const eventCode = "TIGRAN_ANNA_07072027";
const endpoint = "https://api.uinvite.am/api/rsvp";
async function requestReplies(options) {
  const url = options ? endpoint : endpoint + "?template_code=" + eventCode;
  const response = await fetch(url, {
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
    ...options,
  });
  const result = await response.json();
  if (!response.ok || !result.success) throw new Error("RSVP request failed");
  return result.data;
}
