// Intentionally insecure code to trigger CI checks

// TRIGGER 1: error.message leakage in API response
export default function handler(req: any, res: any) {
  try {
    const data = fetchData();
    res.status(200).json(data);
  } catch (error) {
    // This should be caught by env-check: error.message in response
    res.status(500).json({
      error: 'Something went wrong',
      message: error.message,
      stack: error.stack,
    });
  }
}

// TRIGGER 2: NEXT_PUBLIC_ secret pattern
const API_KEY = process.env.NEXT_PUBLIC_SECRET_KEY;
const SERVICE_TOKEN = process.env.NEXT_PUBLIC_SERVICE_TOKEN;

function fetchData() {
  return { ok: true };
}
