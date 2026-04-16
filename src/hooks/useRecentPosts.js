import { useMemo } from 'react';

export function useRecentPosts(posts) {
  return useMemo(() => Object.values(posts).flat().slice(0, 5), [posts]);
}
