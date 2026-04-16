import { useMemo } from 'react';

export function useSavedPosts(posts, savedKeys) {
  return useMemo(() => {
    const all = Object.values(posts).flat();
    return all.filter((post) => savedKeys.has(`${post.title}-${post.location}`));
  }, [posts, savedKeys]);
}
