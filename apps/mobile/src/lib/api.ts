// Use the development machine's LAN address for a physical device.
export const apiBaseUrl = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:8000";

export async function getApiHealth(): Promise<{ status: string }> {
  const response = await fetch(`${apiBaseUrl}/api/v1/health`);
  if (!response.ok) throw new Error(`API request failed: ${response.status}`);
  return response.json();
}
