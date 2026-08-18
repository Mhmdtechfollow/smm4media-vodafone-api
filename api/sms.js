export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      ok: false,
      message: "POST only"
    });
  }

  try {
    const response = await fetch(
      "https://smm4media.kesug.com/vodafone/api/sms.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Device-Key": req.headers["x-device-key"] || ""
        },
        body: JSON.stringify(req.body)
      }
    );

    const text = await response.text();

    return res.status(response.status).send(text);

  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: "Proxy error",
      error: error.message
    });
  }
}
