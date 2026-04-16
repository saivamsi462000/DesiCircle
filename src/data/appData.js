export const navItems = [
  { key: 'home', label: 'Home' },
  { key: 'discover', label: 'Discover' },
  { key: 'cities', label: 'Cities' },
  { key: 'premium', label: 'Premium' },
  { key: 'support', label: 'Support' },
  { key: 'inbox', label: 'Inbox' },
  { key: 'saved', label: 'Saved' },
];

export const categories = [
  {
    key: 'rooms',
    icon: '🏠',
    title: 'Rooms',
    text: 'Find roommates, apartments, shared housing, and temporary stays in your city.',
  },
  {
    key: 'rides',
    icon: '🚗',
    title: 'Rides',
    text: 'Share airport pickups, office commutes, weekend trips, and carpools.',
  },
  {
    key: 'jobs',
    icon: '💼',
    title: 'Jobs',
    text: 'Explore part-time work, referrals, internships, and full-time roles.',
  },
  {
    key: 'marketplace',
    icon: '🛍️',
    title: 'Marketplace',
    text: 'Buy and sell furniture, electronics, kitchen items, and daily essentials.',
  },
  {
    key: 'events',
    icon: '🎉',
    title: 'Events',
    text: 'Join cricket, volleyball, cultural events, celebrations, and meetups.',
  },
  {
    key: 'dating',
    icon: '❤️',
    title: 'Dating',
    text: 'Meet people, build meaningful connections, and unlock premium access.',
  },
];

export const areas = [
  'Milwaukee, WI', 'Chicago, IL', 'New York, NY', 'Jersey City, NJ', 'Edison, NJ',
  'Dallas, TX', 'Houston, TX', 'Austin, TX', 'San Jose, CA', 'San Francisco, CA',
  'Fremont, CA', 'Sunnyvale, CA', 'Santa Clara, CA', 'Seattle, WA', 'Redmond, WA',
  'Bellevue, WA', 'Atlanta, GA', 'Alpharetta, GA', 'Irving, TX', 'Plano, TX',
  'Frisco, TX', 'Phoenix, AZ', 'Tempe, AZ', 'Boston, MA', 'Cambridge, MA',
  'Raleigh, NC', 'Charlotte, NC', 'Washington, DC', 'Arlington, VA', 'Herndon, VA',
  'Reston, VA', 'Columbus, OH', 'Cincinnati, OH', 'Minneapolis, MN', 'Detroit, MI', 'Troy, MI',
];

export const cityCards = [
  { name: 'Milwaukee', note: 'Rooms, rides, jobs, and growing local community' },
  { name: 'New York', note: 'Rooms, rides, jobs, and community meetups' },
  { name: 'Jersey City', note: 'Popular housing and commuter support' },
  { name: 'Edison', note: 'Strong Indian community and local businesses' },
  { name: 'Chicago', note: 'Housing support and student-friendly listings' },
  { name: 'Dallas', note: 'Events, jobs, and strong community activity' },
  { name: 'Houston', note: 'Large Indian population and job opportunities' },
  { name: 'Austin', note: 'Growing community, jobs, and meetups' },
  { name: 'San Jose', note: 'Bay Area rooms, events, and referrals' },
  { name: 'San Francisco', note: 'Tech jobs and networking' },
  { name: 'Fremont', note: 'Dense Indian population and housing' },
  { name: 'Seattle', note: 'Tech jobs, carpools, and networking' },
  { name: 'Bellevue', note: 'Tech hub and growing community' },
  { name: 'Atlanta', note: 'Airport rides, services, and events' },
  { name: 'Alpharetta', note: 'Suburban Indian community and jobs' },
  { name: 'Phoenix', note: 'Affordable living and growing community' },
  { name: 'Boston', note: 'Students, jobs, and cultural events' },
  { name: 'Raleigh', note: 'Research Triangle jobs and community' },
  { name: 'Washington DC', note: 'Jobs, networking, and events' },
  { name: 'Arlington', note: 'Young professionals and housing' },
];

export const datingProfiles = [
  {
    name: 'Ananya',
    age: 24,
    role: 'Working Professional',
    bio: 'Love chai, travel, cricket, and meaningful conversations.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=900&auto=format&fit=crop',
  },
  {
    name: 'Rohit',
    age: 26,
    role: 'Graduate Student',
    bio: 'Into fitness, volleyball, movies, and meeting genuine people.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=900&auto=format&fit=crop',
  },
  {
    name: 'Sneha',
    age: 25,
    role: 'Software Engineer',
    bio: 'Foodie, traveler, and always up for community events.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=900&auto=format&fit=crop',
  },
];

export const initialPosts = {
  rooms: [
    {
      title: 'Private Room Available',
      subtitle: '$650/month • Utilities Included',
      location: 'Jersey City, NJ 07306',
      area: 'Jersey City, NJ',
      badge: 'Room',
    },
    {
      title: '2BHK Shared Apartment',
      subtitle: '$550/month • Near Train Station',
      location: 'Chicago, IL 60616',
      area: 'Chicago, IL',
      badge: 'Housing',
    },
    {
      title: 'Short-Term Stay Available',
      subtitle: '30 Days • Furnished',
      location: 'Dallas, TX 75201',
      area: 'Dallas, TX',
      badge: 'Stay',
    },
  ],
  rides: [
    {
      title: "Need ride to O'Hare Airport",
      subtitle: 'Tomorrow • 1 passenger • Budget flexible',
      location: 'Milwaukee, WI',
      area: 'Milwaukee, WI',
      badge: 'Need Ride',
      rideMode: 'need',
      pickup: 'Milwaukee Downtown',
      dropoff: "O'Hare Airport",
      timing: 'Tomorrow • 5:30 AM',
      active: true,
      whatsappNumber: '14145550101',
    },
    {
      title: 'Milwaukee to Chicago Ride Available',
      subtitle: 'Friday • 2 seats • Price on call',
      location: 'Milwaukee, WI',
      area: 'Milwaukee, WI',
      badge: 'Offer Ride',
      rideMode: 'offer',
      pickup: 'Milwaukee',
      dropoff: 'Chicago',
      timing: 'Friday • 6:00 PM',
      active: true,
      whatsappNumber: '14145550101',
    },
    {
      title: 'Dallas to Austin Carpool',
      subtitle: 'Saturday Morning • 2 seats',
      location: 'Dallas, TX',
      area: 'Dallas, TX',
      badge: 'Offer Ride',
      rideMode: 'offer',
      pickup: 'Dallas',
      dropoff: 'Austin',
      timing: 'Saturday • 8:00 AM',
      active: true,
      whatsappNumber: '14145550101',
    },
    {
      title: 'Need office commute share',
      subtitle: 'Mon–Fri • Redmond to Bellevue',
      location: 'Redmond, WA',
      area: 'Redmond, WA',
      badge: 'Need Ride',
      rideMode: 'need',
      pickup: 'Redmond',
      dropoff: 'Bellevue',
      timing: 'Weekdays • 8:00 AM',
      active: false,
      whatsappNumber: '14145550102',
    },
  ],
  jobs: [
    {
      title: 'Part-Time Cashier Needed',
      subtitle: '$16/hour • Evening Shift',
      location: 'Edison, NJ 08817',
      badge: 'Part-Time',
    },
    {
      title: 'QA Analyst Opening',
      subtitle: 'Referral Preferred',
      location: 'Austin, TX 78701',
      badge: 'Referral',
    },
  ],
  marketplace: [
    {
      title: 'Study Table + Chair',
      subtitle: '$40 • Good Condition',
      location: 'Boston, MA 02118',
      badge: 'For Sale',
    },
    {
      title: 'Microwave Oven',
      subtitle: '$35 • Pickup Only',
      location: 'New York, NY 10001',
      badge: 'Appliance',
    },
  ],
  events: [
    {
      title: 'Sunday Cricket Match',
      subtitle: '10 AM • Need Players',
      location: 'San Jose, CA 95112',
      badge: 'Sports',
    },
    {
      title: 'Diwali Community Meetup',
      subtitle: 'Family Friendly',
      location: 'Dallas, TX 75201',
      badge: 'Cultural',
    },
  ],
};

export const supportCards = [
  {
    title: 'General Help',
    text: 'Questions about rooms, rides, jobs, marketplace, and events.',
  },
  {
    title: 'Premium Support',
    text: 'Help with dating premium and membership access.',
  },
  {
    title: 'Safety & Reporting',
    text: 'Report suspicious activity or inappropriate behavior.',
  },
];
