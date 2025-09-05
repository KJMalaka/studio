// This is a mock service to simulate backend API calls for authentication.
// In a real application, this would be replaced with actual API calls to your backend.

export const login = async (walletAddress: string, signature: string): Promise<{ success: boolean, token?: string }> => {
    console.log('Attempting login for wallet:', walletAddress);
  
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
  
    // Simulate a call to the backend /api/auth/login endpoint
    // In a real app, you would use fetch() to make a POST request
    if (walletAddress && signature) {
      console.log('Mock API call successful');
      // Simulate receiving a JWT token from the backend
      const mockJwtToken = 'fake-jwt-token-' + Math.random().toString(36).substr(2);
      return { success: true, token: mockJwtToken };
    } else {
      console.error('Mock API call failed: Missing wallet address or signature');
      return { success: false };
    }
  };
  