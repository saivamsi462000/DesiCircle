import { useState } from 'react';
import Header from './components/layout/Header';
import HeroSection from './components/home/HeroSection';
import ServicesSection from './components/home/ServicesSection';
import CitiesSection from './components/home/CitiesSection';
import AreaFilterSection from './components/listings/AreaFilterSection';
import ListingsSection from './components/listings/ListingsSection';
import DatingSection from './components/dating/DatingSection';
import QuickMessageBanner from './components/home/QuickMessageBanner';
import SavedSection from './components/home/SavedSection';
import InboxSection from './components/home/InboxSection';
import SupportSection from './components/home/SupportSection';
import PostModal from './components/modals/PostModal';
import RideRequestModal from './components/modals/RideRequestModal';
import AuthModal from './components/modals/AuthModal';
import PremiumModal from './components/modals/PremiumModal';
import { navItems, categories, areas, cityCards, datingProfiles, initialPosts, supportCards } from './data/appData';
import { useFilteredPosts } from './hooks/useFilteredPosts';
import { useSavedPosts } from './hooks/useSavedPosts';
import { useRecentPosts } from './hooks/useRecentPosts';

export default function App() {
  const [activeTab, setActiveTab] = useState('discover');
  const [activeCategory, setActiveCategory] = useState('rooms');
  const [selectedArea, setSelectedArea] = useState('');
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [showPostModal, setShowPostModal] = useState(false);
  const [showRideRequestModal, setShowRideRequestModal] = useState(false);
  const [selectedRidePost, setSelectedRidePost] = useState(null);
  const [messageText, setMessageText] = useState('');
  const [messages, setMessages] = useState([]);
  const [profileIndex] = useState(0);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('signup');
  const [userAccount, setUserAccount] = useState(null);
  const [rideType, setRideType] = useState('need');
  const [savedKeys, setSavedKeys] = useState(new Set());
  const [posts, setPosts] = useState(initialPosts);
  const [authForm, setAuthForm] = useState({ fullName: '', emailOrPhone: '', password: '' });
  const [rideRequestForm, setRideRequestForm] = useState({ riderName: '', pickup: '', dropoff: '', date: '', time: '', people: '1', notes: '' });
  const [quickPostForm, setQuickPostForm] = useState({ category: 'rooms', title: '', description: '', address: '', city: '', state: '', zipCode: '' });

  const filteredPosts = useFilteredPosts(posts, activeCategory, selectedArea, rideType);
  const savedPosts = useSavedPosts(posts, savedKeys);
  const recentPosts = useRecentPosts(posts);
  const currentProfile = datingProfiles[profileIndex];

  const isRideFormValid = rideRequestForm.riderName && rideRequestForm.pickup && rideRequestForm.dropoff && rideRequestForm.date && rideRequestForm.time && rideRequestForm.people;

  const resetQuickPostForm = () => setQuickPostForm({ category: 'rooms', title: '', description: '', address: '', city: '', state: '', zipCode: '' });

  const handlePostSubmit = () => {
    if (!quickPostForm.title || !quickPostForm.city || !quickPostForm.state) return;

    const area = `${quickPostForm.city}, ${quickPostForm.state}`;
    const location = `${quickPostForm.address ? `${quickPostForm.address}, ` : ''}${quickPostForm.city}, ${quickPostForm.state}${quickPostForm.zipCode ? ` ${quickPostForm.zipCode}` : ''}`;

    const newPost = {
      title: quickPostForm.title,
      subtitle: quickPostForm.description || 'New community post',
      location,
      area,
      badge:
        quickPostForm.category === 'rooms'
          ? 'Room'
          : quickPostForm.category === 'rides'
            ? 'Ride'
            : quickPostForm.category === 'jobs'
              ? 'Job'
              : quickPostForm.category === 'events'
                ? 'Event'
                : 'Post',
    };

    setPosts((prev) => ({ ...prev, [quickPostForm.category]: [newPost, ...(prev[quickPostForm.category] || [])] }));
    setActiveTab('discover');
    setActiveCategory(quickPostForm.category);
    setShowPostModal(false);
    resetQuickPostForm();
  };

  const pushMessage = (from, text) => {
    const newMessage = {
      id: Date.now(),
      from,
      text,
      time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
    };
    setMessageText(text);
    setMessages((prev) => [newMessage, ...prev]);
    setActiveTab('inbox');
  };

  const handleMarketplaceMessage = (title) => pushMessage('You', `I'm interested in buying this: ${title}`);
  const handleGeneralMessage = (title) => pushMessage('You', `I'm interested in this: ${title}`);

  const handleRideWhatsapp = (post) => {
    setSelectedRidePost(post);
    setRideRequestForm({
      riderName: userAccount?.fullName || '',
      pickup: post.pickup || '',
      dropoff: post.dropoff || '',
      date: '',
      time: '',
      people: '1',
      notes: '',
    });
    setShowRideRequestModal(true);
  };

  const submitRideWhatsapp = () => {
    if (!selectedRidePost || !isRideFormValid) return;

    const whatsappMsg =
      rideType === 'need'
        ? `Hi, I can offer this ride for ${selectedRidePost.title}. Name: ${rideRequestForm.riderName}. Pickup: ${rideRequestForm.pickup}. Drop: ${rideRequestForm.dropoff}. Date: ${rideRequestForm.date || 'Flexible'}. Time: ${rideRequestForm.time || 'Flexible'}. People: ${rideRequestForm.people}. Notes: ${rideRequestForm.notes || 'None'}. Please call me with price and details if needed.`
        : `Hi, I need this ride for ${selectedRidePost.title}. Name: ${rideRequestForm.riderName}. Pickup: ${rideRequestForm.pickup}. Drop: ${rideRequestForm.dropoff}. Date: ${rideRequestForm.date || 'Flexible'}. Time: ${rideRequestForm.time || 'Flexible'}. People: ${rideRequestForm.people}. Notes: ${rideRequestForm.notes || 'None'}. Please let me know the price and availability.`;

    const whatsappUrl = selectedRidePost.whatsappNumber
      ? `https://wa.me/${selectedRidePost.whatsappNumber}?text=${encodeURIComponent(whatsappMsg)}`
      : `https://api.whatsapp.com/send?text=${encodeURIComponent(whatsappMsg)}`;

    pushMessage('Ride Request', whatsappMsg);
    setShowRideRequestModal(false);
    setSelectedRidePost(null);
    window.open(whatsappUrl, '_blank');
  };

  const toggleSave = (post) => {
    const key = `${post.title}-${post.location}`;
    setSavedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const handleDatingSwipe = () => setShowPremiumModal(true);

  const handleAuthSubmit = () => {
    if (authMode === 'signup') {
      if (!authForm.fullName || !authForm.emailOrPhone || !authForm.password) return;
      setUserAccount({ ...authForm });
      setAuthMode('login');
      setShowAuthModal(false);
      setAuthForm({ fullName: '', emailOrPhone: '', password: '' });
      return;
    }

    if (userAccount && authForm.emailOrPhone === userAccount.emailOrPhone && authForm.password === userAccount.password) {
      setShowAuthModal(false);
      setAuthForm({ fullName: '', emailOrPhone: '', password: '' });
      setMessageText(`Welcome back, ${userAccount.fullName}!`);
      return;
    }

    setMessageText('Login failed. Please check your Gmail/phone number and password.');
  };

  const renderListingAction = (post) => {
    if (activeCategory === 'rides') {
      return <button onClick={() => handleRideWhatsapp(post)} className="rounded-2xl bg-green-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-green-600">Contact on WhatsApp</button>;
    }
    if (activeCategory === 'marketplace') {
      return <button onClick={() => handleMarketplaceMessage(post.title)} className="rounded-2xl bg-orange-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-orange-600">Message Seller</button>;
    }
    return <button onClick={() => handleGeneralMessage(post.title)} className="rounded-2xl bg-orange-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-orange-600">Message</button>;
  };

  return (
    <div className="min-h-screen bg-[#fff8f1] text-slate-900">
      <Header
        navItems={navItems}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userAccount={userAccount}
        setAuthMode={setAuthMode}
        setShowAuthModal={setShowAuthModal}
        setShowPostModal={setShowPostModal}
      />

      <HeroSection recentPosts={recentPosts} setActiveTab={setActiveTab} setShowPostModal={setShowPostModal} />

      {(activeTab === 'home' || activeTab === 'discover') && (
        <ServicesSection categories={categories} setActiveTab={setActiveTab} setActiveCategory={setActiveCategory} />
      )}

      {(activeTab === 'home' || activeTab === 'cities') && <CitiesSection cityCards={cityCards} />}

      {activeTab === 'discover' && (activeCategory === 'rooms' || activeCategory === 'rides') && (
        <AreaFilterSection
          activeCategory={activeCategory}
          rideType={rideType}
          setRideType={setRideType}
          selectedArea={selectedArea}
          setSelectedArea={setSelectedArea}
          areas={areas}
        />
      )}

      {activeTab === 'discover' && activeCategory !== 'dating' && (
        <ListingsSection
          activeCategory={activeCategory}
          rideType={rideType}
          filteredPosts={filteredPosts}
          savedKeys={savedKeys}
          toggleSave={toggleSave}
          renderListingAction={renderListingAction}
        />
      )}

      {activeTab === 'discover' && activeCategory === 'dating' && (
        <DatingSection currentProfile={currentProfile} handleDatingSwipe={handleDatingSwipe} setShowPremiumModal={setShowPremiumModal} />
      )}

      <QuickMessageBanner messageText={messageText} />
      {activeTab === 'saved' && <SavedSection savedPosts={savedPosts} toggleSave={toggleSave} />}
      {activeTab === 'inbox' && <InboxSection messages={messages} />}
      {activeTab === 'support' && <SupportSection supportCards={supportCards} />}

      <PostModal show={showPostModal} form={quickPostForm} setForm={setQuickPostForm} onClose={() => setShowPostModal(false)} onSubmit={handlePostSubmit} />
      <RideRequestModal show={showRideRequestModal} selectedRidePost={selectedRidePost} rideRequestForm={rideRequestForm} setRideRequestForm={setRideRequestForm} isRideFormValid={isRideFormValid} onSubmit={submitRideWhatsapp} onClose={() => setShowRideRequestModal(false)} />
      <AuthModal show={showAuthModal} authMode={authMode} setAuthMode={setAuthMode} authForm={authForm} setAuthForm={setAuthForm} onSubmit={handleAuthSubmit} onClose={() => setShowAuthModal(false)} />
      <PremiumModal show={showPremiumModal} onClose={() => setShowPremiumModal(false)} />
    </div>
  );
}
