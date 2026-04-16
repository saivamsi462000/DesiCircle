import SectionHeader from '../shared/SectionHeader';
import ListingCard from './ListingCard';

export default function ListingsSection({ activeCategory, rideType, filteredPosts, savedKeys, toggleSave, renderListingAction }) {
  const title = activeCategory === 'rides'
    ? rideType === 'need'
      ? 'Available drivers near you'
      : 'Ride seekers near you'
    : `${activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)} across the USA`;

  return (
    <section id="listings-section" className="mx-auto max-w-7xl px-6 py-6">
      <SectionHeader eyebrow="Featured listings" title={title} />

      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredPosts.map((post) => {
            const isSaved = savedKeys.has(`${post.title}-${post.location}`);
            return (
              <ListingCard
                key={`${post.title}-${post.location}`}
                post={post}
                activeCategory={activeCategory}
                isSaved={isSaved}
                onSaveToggle={() => toggleSave(post)}
                actionButton={renderListingAction(post)}
              />
            );
          })}
        </div>
      ) : (
        <div className="rounded-[22px] border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-500">
          No listings found for the selected filters.
        </div>
      )}
    </section>
  );
}
