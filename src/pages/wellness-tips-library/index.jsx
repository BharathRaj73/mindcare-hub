import React, { useState, useEffect, useMemo } from 'react';
import Header from '../../components/ui/Header';
import FloatingAIChat from '../../components/ui/FloatingAIChat';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import FeaturedTip from './components/FeaturedTip';
import TipCard from './components/TipCard';
import BookmarkedTips from './components/BookmarkedTips';
import SkeletonCard from './components/SkeletonCard';
import SidebarNavigation from './components/SidebarNavigation';
import Icon from '../../components/AppIcon';


const WellnessTipsLibrary = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [bookmarkedTips, setBookmarkedTips] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [expandedTips, setExpandedTips] = useState(new Set());

  // Mock data for wellness tips
  const wellnessTips = [
    {
      id: 1,
      title: "5-Minute Breathing Exercise for Instant Calm",
      preview: "Learn a simple breathing technique that can help reduce anxiety and stress in just 5 minutes. Perfect for between classes or before exams.",
      fullContent: `This powerful breathing exercise, known as the 4-7-8 technique, can help activate your body's relaxation response instantly.\n\nHere's how it works: Breathe in through your nose for 4 counts, hold your breath for 7 counts, then exhale through your mouth for 8 counts. This pattern helps slow your heart rate and calm your nervous system.\n\nThe beauty of this technique is that you can do it anywhere - in your dorm room, before a presentation, or even during a stressful study session. Regular practice makes it even more effective.`,
      category: "Stress Management",
      readingTime: 3,
      difficulty: "Beginner",
      tags: ["breathing", "anxiety", "quick-relief"],
      actionableSteps: [
        "Find a comfortable seated position",
        "Place one hand on chest, one on belly",
        "Breathe in through nose for 4 counts",
        "Hold breath for 7 counts",
        "Exhale through mouth for 8 counts",
        "Repeat cycle 4-6 times"
      ],
      isFeatured: true
    },
    {
      id: 2,
      title: "Creating a Sleep Sanctuary in Your Dorm Room",
      preview: "Transform your dorm into a sleep-friendly environment that promotes better rest and recovery, even with a roommate.",
      fullContent: `Quality sleep is crucial for academic performance and mental health. Creating the right environment can make all the difference.\n\nStart with lighting - use blackout curtains or an eye mask to block out hallway lights. Keep your room cool (around 65-68°F) and consider a white noise machine or earplugs for noisy dorms.\n\nEstablish a pre-sleep routine that signals to your brain it's time to wind down. This might include dimming lights an hour before bed, avoiding screens, and doing some light stretching or reading.`,
      category: "Sleep Hygiene",
      readingTime: 5,
      difficulty: "Beginner",
      tags: ["sleep", "dorm-life", "environment"],
      actionableSteps: [
        "Invest in blackout curtains or eye mask",
        "Set room temperature to 65-68°F",
        "Create a 30-minute pre-sleep routine",
        "Remove electronic devices from bed area",
        "Use white noise or earplugs if needed"
      ]
    },
    {
      id: 3,
      title: "Social Anxiety: Starting Conversations with Confidence",
      preview: "Practical strategies for overcoming social anxiety and building meaningful connections on campus.",
      fullContent: `Social anxiety affects many college students, but with the right strategies, you can build confidence in social situations.\n\nStart small - practice making eye contact and smiling at people you pass on campus. This builds comfort with social interaction gradually.\n\nPrepare conversation starters related to shared experiences: classes, campus events, or current happenings. Having a few go-to topics reduces the pressure of thinking on the spot.\n\nRemember that most people are understanding and many feel just as nervous as you do. Focus on being genuinely interested in others rather than worrying about how you're being perceived.`,
      category: "Social Anxiety",
      readingTime: 4,
      difficulty: "Intermediate",
      tags: ["social-skills", "confidence", "relationships"],
      actionableSteps: [
        "Practice eye contact and smiling daily",
        "Prepare 3-5 conversation starters",
        "Join one campus activity or club",
        "Set a goal to have one new conversation daily",
        "Practice active listening skills"
      ]
    },
    {
      id: 4,
      title: "Academic Pressure: The Pomodoro Technique for Stress-Free Studying",
      preview: "Break down overwhelming study sessions into manageable chunks while maintaining focus and reducing burnout.",
      fullContent: `The Pomodoro Technique is a time management method that can transform how you approach studying and reduce academic stress.\n\nWork in 25-minute focused intervals followed by 5-minute breaks. After four pomodoros, take a longer 15-30 minute break. This prevents mental fatigue and maintains concentration.\n\nDuring work intervals, eliminate all distractions - put your phone in another room, close unnecessary browser tabs, and focus on one task only.\n\nThe technique works because it makes large tasks feel manageable and provides regular rewards (breaks) that keep motivation high.`,
      category: "Academic Pressure",
      readingTime: 4,
      difficulty: "Beginner",
      tags: ["productivity", "focus", "time-management"],
      actionableSteps: [
        "Download a Pomodoro timer app",
        "Choose one task to focus on",
        "Work for 25 minutes without distractions",
        "Take a 5-minute break",
        "Repeat cycle 4 times, then take longer break"
      ]
    },
    {
      id: 5,
      title: "Mindful Walking: Moving Meditation for Busy Students",
      preview: "Incorporate mindfulness into your daily routine by turning your walk to class into a meditation practice.",
      fullContent: `Mindful walking is perfect for busy students who struggle to find time for traditional meditation.\n\nAs you walk, focus on the physical sensations - feel your feet touching the ground, notice your breathing rhythm, observe the movement of your body.\n\nWhen your mind wanders to upcoming exams or assignments, gently bring attention back to the present moment and your walking experience.\n\nThis practice can transform routine campus walks into opportunities for stress relief and mental clarity.`,
      category: "Mindfulness",
      readingTime: 3,
      difficulty: "Beginner",
      tags: ["mindfulness", "meditation", "movement"],
      actionableSteps: [
        "Choose a regular walking route",
        "Start with 5-10 minutes of mindful walking",
        "Focus on physical sensations of walking",
        "Notice when mind wanders, gently refocus",
        "Practice daily during campus commutes"
      ]
    },
    {
      id: 6,
      title: "Digital Detox: Managing Screen Time for Better Mental Health",
      preview: "Learn how to create healthy boundaries with technology to reduce anxiety and improve focus.",
      fullContent: `Excessive screen time can contribute to anxiety, depression, and sleep problems. Creating healthy digital boundaries is essential for mental wellness.\n\nStart by tracking your current usage with built-in screen time tools. Many students are surprised by how much time they spend on devices.\n\nImplement 'phone-free' zones and times - during meals, an hour before bed, and the first hour after waking. This helps break the cycle of constant connectivity.\n\nReplace mindless scrolling with intentional activities like reading, journaling, or spending time in nature.`,
      category: "Digital Wellness",
      readingTime: 6,
      difficulty: "Intermediate",
      tags: ["technology", "boundaries", "focus"],
      actionableSteps: [
        "Track screen time for one week",
        "Set phone-free meal times",
        "Create a charging station outside bedroom",
        "Replace one hour of scrolling with offline activity",
        "Use app timers to limit social media"
      ]
    }
  ];

  const categories = [
    { id: 'stress-management', name: 'Stress Management', icon: 'Brain', tipCount: 2 },
    { id: 'sleep-hygiene', name: 'Sleep Hygiene', icon: 'Moon', tipCount: 1 },
    { id: 'social-anxiety', name: 'Social Anxiety', icon: 'Users', tipCount: 1 },
    { id: 'academic-pressure', name: 'Academic Pressure', icon: 'BookOpen', tipCount: 1 },
    { id: 'mindfulness', name: 'Mindfulness', icon: 'Flower', tipCount: 1 },
    { id: 'digital-wellness', name: 'Digital Wellness', icon: 'Smartphone', tipCount: 1 }
  ];

  // Featured tip (first tip marked as featured)
  const featuredTip = wellnessTips.find(tip => tip.isFeatured);

  // Filter tips based on search and category
  const filteredTips = useMemo(() => {
    let filtered = wellnessTips.filter(tip => !tip.isFeatured);

    if (searchQuery) {
      filtered = filtered.filter(tip =>
        tip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tip.preview.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tip.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tip.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    if (activeCategory !== 'all' && activeCategory !== 'bookmarked') {
      const categoryName = categories.find(cat => cat.id === activeCategory)?.name;
      if (categoryName) {
        filtered = filtered.filter(tip => tip.category === categoryName);
      }
    }

    return filtered;
  }, [searchQuery, activeCategory, wellnessTips, categories]);

  // Get bookmarked tips data
  const bookmarkedTipsData = useMemo(() => {
    return wellnessTips.filter(tip => bookmarkedTips.includes(tip.id));
  }, [bookmarkedTips, wellnessTips]);

  // Handle bookmark toggle
  const handleBookmark = (tipId) => {
    setBookmarkedTips(prev => 
      prev.includes(tipId) 
        ? prev.filter(id => id !== tipId)
        : [...prev, tipId]
    );
  };

  // Handle tip expansion
  const handleTipExpand = (tipId, isExpanded) => {
    setExpandedTips(prev => {
      const newSet = new Set(prev);
      if (isExpanded) {
        newSet.add(tipId);
      } else {
        newSet.delete(tipId);
      }
      return newSet;
    });
  };

  // Handle view tip from bookmarks
  const handleViewTip = (tipId) => {
    setActiveCategory('all');
    setSearchQuery('');
    // Scroll to tip or expand it
    handleTipExpand(tipId, true);
  };

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-fluid-3xl font-heading font-semibold text-foreground mb-4">
              Wellness Tips Library
            </h1>
            <p className="text-fluid-lg text-muted-foreground max-w-3xl">
              Discover evidence-based mental health resources, coping strategies, and self-care guidance tailored for students. Build your personal wellness toolkit with tips you can bookmark and revisit anytime.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block flex-shrink-0">
              <SidebarNavigation
                categories={categories}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
                bookmarkCount={bookmarkedTips.length}
              />
            </aside>

            {/* Main Content */}
            <div className="flex-1 min-w-0">
              {/* Search and Mobile Filters */}
              <SearchBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                resultCount={activeCategory === 'bookmarked' ? bookmarkedTipsData.length : filteredTips.length}
              />

              {/* Mobile Category Filter */}
              <div className="lg:hidden">
                <CategoryFilter
                  categories={[
                    { id: 'bookmarked', name: `Bookmarked (${bookmarkedTips.length})` },
                    ...categories
                  ]}
                  activeCategory={activeCategory}
                  onCategoryChange={setActiveCategory}
                />
              </div>

              {/* Content Area */}
              {activeCategory === 'bookmarked' ? (
                <BookmarkedTips
                  bookmarkedTips={bookmarkedTipsData}
                  onRemoveBookmark={handleBookmark}
                  onViewTip={handleViewTip}
                />
              ) : (
                <>
                  {/* Featured Tip */}
                  {featuredTip && activeCategory === 'all' && !searchQuery && (
                    <FeaturedTip
                      tip={featuredTip}
                      onBookmark={handleBookmark}
                      isBookmarked={bookmarkedTips.includes(featuredTip.id)}
                    />
                  )}

                  {/* Tips Grid */}
                  {isLoading ? (
                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                      {[...Array(6)].map((_, index) => (
                        <SkeletonCard key={index} />
                      ))}
                    </div>
                  ) : filteredTips.length > 0 ? (
                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                      {filteredTips.map((tip) => (
                        <TipCard
                          key={tip.id}
                          tip={tip}
                          onBookmark={handleBookmark}
                          isBookmarked={bookmarkedTips.includes(tip.id)}
                          onExpand={handleTipExpand}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                        <Icon name="Search" size={24} className="text-muted-foreground" />
                      </div>
                      <h3 className="text-fluid-lg font-heading font-semibold text-foreground mb-2">
                        No tips found
                      </h3>
                      <p className="text-muted-foreground">
                        Try adjusting your search terms or browse different categories.
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      <FloatingAIChat />
    </div>
  );
};

export default WellnessTipsLibrary;