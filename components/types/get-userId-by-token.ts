export async function getUserIdByToken(): Promise<string | null> {
  // Em produção, isso viria de um cookie ou token JWT
  const mockUserId = '27064356-b549-4619-af81-bb4bf58e3d80';
  return mockUserId;
}