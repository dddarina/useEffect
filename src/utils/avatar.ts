// utils/avatar.ts

export const createAvatar = (name: string, externalAvatar?: string): string => {
  // Всегда используем локальный SVG аватар для надежности
  const initials = name
    .split(' ')
    .map(part => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
    <rect width="120" height="120" fill="#3498db" rx="60"/>
    <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="42" 
          text-anchor="middle" dy=".3em" fill="white" font-weight="600">${initials}</text>
  </svg>`;

  return `data:image/svg+xml;base64,${btoa(svg)}`;
};