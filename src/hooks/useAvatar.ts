import { useState, useEffect, useCallback } from 'react';

const AVATAR_SERVICES = [
  (name: string) => `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&size=120&background=3498db&color=fff`,
  (name: string) => `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
  (name: string) => `https://robohash.org/${encodeURIComponent(name)}?size=120x120`,
];

export function useAvatar(name: string, initialAvatar?: string) {
  const [avatar, setAvatar] = useState<string>('');
  const [error, setError] = useState(false);

  const getFallbackAvatar = useCallback((userName: string) => {
    const initials = userName
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
      <rect width="120" height="120" fill="#3498db"/>
      <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="40" 
            text-anchor="middle" dy=".3em" fill="white">${initials}</text>
    </svg>`;

    return `data:image/svg+xml;base64,${window.btoa(svg)}`;
  }, []);

  useEffect(() => {
    if (!name.trim()) {
      setAvatar('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEyMCAxMjAiIGZpbGw9IiNmMGYwZjAiPjxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIi8+PC9zdmc+');
      return;
    }

    if (initialAvatar) {
      setAvatar(initialAvatar);
      return;
    }

    const serviceIndex = Math.floor(Math.random() * AVATAR_SERVICES.length);
    const avatarUrl = AVATAR_SERVICES[serviceIndex](name);
    setAvatar(avatarUrl);
    setError(false);
  }, [name, initialAvatar]);

  const handleError = useCallback(() => {
    if (error) return; 
    
    const fallbackAvatar = getFallbackAvatar(name);
    setAvatar(fallbackAvatar);
    setError(true);
  }, [name, error, getFallbackAvatar]);

  return { avatar, error, handleError };
}