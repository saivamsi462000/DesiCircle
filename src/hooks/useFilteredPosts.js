import { useMemo } from 'react';

export function useFilteredPosts(posts, activeCategory, selectedArea, rideType) {
  return useMemo(() => {
    let currentPosts = posts[activeCategory] || [];

    if (activeCategory === 'rides') {
      currentPosts = currentPosts.filter((post) => post.rideMode === rideType);
    }

    if ((activeCategory === 'rooms' || activeCategory === 'rides') && selectedArea) {
      return currentPosts.filter((post) => post.area === selectedArea);
    }

    return currentPosts;
  }, [posts, activeCategory, selectedArea, rideType]);
}
