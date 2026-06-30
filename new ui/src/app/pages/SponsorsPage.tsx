import { motion } from 'motion/react';
import { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Users, 
  Calendar, 
  DollarSign, 
  Clock, 
  Award,
  Search,
  Filter,
  Briefcase,
  TrendingUp,
  Check,
  X,
  CreditCard,
  Lock,
  Unlock,
  Star,
  Target,
  Zap,
  ChevronDown,
  ExternalLink
} from 'lucide-react';

export function SponsorsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedInternship, setSelectedInternship] = useState<any>(null);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [showMatchDetails, setShowMatchDetails] = useState<number | null>(null);

  // Mock user data (would come from context/API in production)
  const userProfile = {
    rank: 85, // Out of 100
    skills: ['React', 'TypeScript', 'Node.js', 'Python', 'UI/UX'],
    experience: 2, // Years
    completedCourses: 12,
    averageRating: 4.8,
    certificates: 8,
  };

  // Mock sponsors data
  const sponsors = [
    {
      id: 1,
      name: 'Google',
      logo: '🌈',
      location: 'Mountain View, CA',
      industry: 'Technology',
      employees: '150,000+',
      description: 'Leading tech company specializing in internet services and products',
      activeInternships: 8,
      website: 'google.com',
      rating: 4.9,
    },
    {
      id: 2,
      name: 'Microsoft',
      logo: '🪟',
      location: 'Redmond, WA',
      industry: 'Technology',
      employees: '220,000+',
      description: 'Global leader in software, services, devices, and solutions',
      activeInternships: 12,
      website: 'microsoft.com',
      rating: 4.8,
    },
    {
      id: 3,
      name: 'Meta',
      logo: '👍',
      location: 'Menlo Park, CA',
      industry: 'Social Media',
      employees: '86,000+',
      description: 'Building the future of human connection and immersive experiences',
      activeInternships: 6,
      website: 'meta.com',
      rating: 4.7,
    },
    {
      id: 4,
      name: 'Amazon',
      logo: '📦',
      location: 'Seattle, WA',
      industry: 'E-Commerce',
      employees: '1,500,000+',
      description: "World's largest online retailer and cloud computing platform",
      activeInternships: 15,
      website: 'amazon.com',
      rating: 4.6,
    },
  ];

  const internships = [
    {
      id: 1,
      sponsorId: 1,
      sponsorName: 'Google',
      sponsorLogo: '🌈',
      title: 'Software Engineering Intern',
      location: 'Mountain View, CA',
      duration: '3 months',
      stipend: '$8,000/month',
      deadline: '2026-05-15',
      category: 'Engineering',
      type: 'Remote',
      requirements: {
        skills: ['React', 'JavaScript', 'TypeScript'],
        minRank: 70,
        minExperience: 1,
        minCourses: 5,
      },
      spots: 5,
      applicants: 234,
      autoRecommended: true,
      description: 'Work on cutting-edge web technologies and contribute to Google products used by billions.',
    },
    {
      id: 2,
      sponsorId: 2,
      sponsorName: 'Microsoft',
      sponsorLogo: '🪟',
      title: 'Cloud Solutions Intern',
      location: 'Redmond, WA',
      duration: '6 months',
      stipend: '$7,500/month',
      deadline: '2026-06-01',
      category: 'Cloud',
      type: 'Hybrid',
      requirements: {
        skills: ['Azure', 'Python', 'Node.js'],
        minRank: 75,
        minExperience: 1,
        minCourses: 8,
      },
      spots: 8,
      applicants: 189,
      autoRecommended: true,
      description: 'Join Azure team and help enterprise clients migrate to cloud infrastructure.',
    },
    {
      id: 3,
      sponsorId: 3,
      sponsorName: 'Meta',
      sponsorLogo: '👍',
      title: 'Product Design Intern',
      location: 'Menlo Park, CA',
      duration: '4 months',
      stipend: '$7,000/month',
      deadline: '2026-05-20',
      category: 'Design',
      type: 'On-site',
      requirements: {
        skills: ['UI/UX', 'Figma', 'Product Design'],
        minRank: 65,
        minExperience: 0,
        minCourses: 3,
      },
      spots: 3,
      applicants: 312,
      autoRecommended: false,
      description: 'Design immersive experiences for Meta platforms including VR/AR products.',
    },
    {
      id: 4,
      sponsorId: 4,
      sponsorName: 'Amazon',
      sponsorLogo: '📦',
      title: 'Data Science Intern',
      location: 'Seattle, WA',
      duration: '5 months',
      stipend: '$8,500/month',
      deadline: '2026-06-10',
      category: 'Data Science',
      type: 'Remote',
      requirements: {
        skills: ['Python', 'Machine Learning', 'SQL'],
        minRank: 80,
        minExperience: 2,
        minCourses: 10,
      },
      spots: 10,
      applicants: 456,
      autoRecommended: true,
      description: 'Work with massive datasets to improve customer experience and business intelligence.',
    },
    {
      id: 5,
      sponsorId: 1,
      sponsorName: 'Google',
      sponsorLogo: '🌈',
      title: 'UX Research Intern',
      location: 'New York, NY',
      duration: '3 months',
      stipend: '$7,200/month',
      deadline: '2026-05-25',
      category: 'Design',
      type: 'Hybrid',
      requirements: {
        skills: ['User Research', 'UI/UX', 'Analytics'],
        minRank: 60,
        minExperience: 0,
        minCourses: 4,
      },
      spots: 4,
      applicants: 198,
      autoRecommended: false,
      description: 'Conduct user research to inform product decisions across Google ecosystem.',
    },
    {
      id: 6,
      sponsorId: 2,
      sponsorName: 'Microsoft',
      sponsorLogo: '🪟',
      title: 'Security Engineering Intern',
      location: 'Austin, TX',
      duration: '6 months',
      stipend: '$8,200/month',
      deadline: '2026-06-15',
      category: 'Security',
      type: 'On-site',
      requirements: {
        skills: ['Cybersecurity', 'Python', 'Network Security'],
        minRank: 85,
        minExperience: 2,
        minCourses: 12,
      },
      spots: 6,
      applicants: 267,
      autoRecommended: true,
      description: 'Protect Microsoft infrastructure and develop security solutions for enterprise clients.',
    },
  ];

  const categories = ['All', 'Engineering', 'Design', 'Data Science', 'Cloud', 'Security'];

  // Calculate match percentage
  const calculateMatch = (internship: any) => {
    let matchScore = 0;
    let totalCriteria = 0;

    // Check skills (40% weight)
    const matchingSkills = internship.requirements.skills.filter((skill: string) =>
      userProfile.skills.includes(skill)
    );
    const skillMatch = (matchingSkills.length / internship.requirements.skills.length) * 40;
    matchScore += skillMatch;
    totalCriteria += 40;

    // Check rank (30% weight)
    const rankMatch = userProfile.rank >= internship.requirements.minRank ? 30 : 0;
    matchScore += rankMatch;
    totalCriteria += 30;

    // Check experience (15% weight)
    const experienceMatch = userProfile.experience >= internship.requirements.minExperience ? 15 : 0;
    matchScore += experienceMatch;
    totalCriteria += 15;

    // Check courses (15% weight)
    const coursesMatch = userProfile.completedCourses >= internship.requirements.minCourses ? 15 : 0;
    matchScore += coursesMatch;
    totalCriteria += 15;

    const percentage = Math.round((matchScore / totalCriteria) * 100);
    return {
      percentage,
      matchingSkills,
      requiredSkills: internship.requirements.skills,
      rankMet: userProfile.rank >= internship.requirements.minRank,
      experienceMet: userProfile.experience >= internship.requirements.minExperience,
      coursesMet: userProfile.completedCourses >= internship.requirements.minCourses,
    };
  };

  const handleApply = (internship: any) => {
    const match = calculateMatch(internship);
    setSelectedInternship({ ...internship, match });

    if (match.percentage >= 70) {
      // Eligible to apply for free
      setShowApplicationModal(true);
    } else {
      // Must pay for interview access
      setShowPaymentModal(true);
    }
  };

  const filteredInternships = internships.filter((internship) => {
    const matchesCategory = selectedCategory === 'All' || internship.category === selectedCategory;
    const matchesSearch =
      searchQuery === '' ||
      internship.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      internship.sponsorName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort: Auto-recommended first, then by match percentage
  const sortedInternships = [...filteredInternships].sort((a, b) => {
    if (a.autoRecommended && !b.autoRecommended) return -1;
    if (!a.autoRecommended && b.autoRecommended) return 1;
    return calculateMatch(b).percentage - calculateMatch(a).percentage;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Building2 className="w-12 h-12 text-purple-400" />
            <h1 className="text-5xl font-bold text-white">Tech Sponsors</h1>
          </div>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Connect with leading tech companies offering exclusive internship opportunities.
            Get auto-recommended based on your performance or apply directly!
          </p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
        >
          <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl p-6 border border-purple-500/50">
            <Building2 className="w-8 h-8 text-white mb-2" />
            <p className="text-purple-200 text-sm">Active Sponsors</p>
            <p className="text-3xl font-bold text-white">{sponsors.length}</p>
          </div>
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-6 border border-blue-500/50">
            <Briefcase className="w-8 h-8 text-white mb-2" />
            <p className="text-blue-200 text-sm">Open Positions</p>
            <p className="text-3xl font-bold text-white">{internships.length}</p>
          </div>
          <div className="bg-gradient-to-br from-amber-600 to-amber-800 rounded-xl p-6 border border-amber-500/50">
            <Award className="w-8 h-8 text-white mb-2" />
            <p className="text-amber-200 text-sm">Your Rank</p>
            <p className="text-3xl font-bold text-white">{userProfile.rank}/100</p>
          </div>
          <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-xl p-6 border border-green-500/50">
            <Zap className="w-8 h-8 text-white mb-2" />
            <p className="text-green-200 text-sm">Auto-Recommended</p>
            <p className="text-3xl font-bold text-white">
              {internships.filter((i) => i.autoRecommended && calculateMatch(i).percentage >= 70).length}
            </p>
          </div>
        </motion.div>

        {/* Sponsors Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
            <Building2 className="w-8 h-8 text-purple-400" />
            Our Sponsor Companies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sponsors.map((sponsor, index) => (
              <motion.div
                key={sponsor.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-purple-500/50 transition-all hover:shadow-lg hover:shadow-purple-500/20"
              >
                <div className="text-center">
                  <div className="text-6xl mb-4">{sponsor.logo}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{sponsor.name}</h3>
                  <div className="flex items-center justify-center gap-1 mb-3">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="text-amber-400 font-semibold">{sponsor.rating}</span>
                  </div>
                  <div className="space-y-2 text-sm text-slate-300 mb-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      <span>{sponsor.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-slate-400" />
                      <span>{sponsor.employees} employees</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-slate-400" />
                      <span>{sponsor.activeInternships} positions</span>
                    </div>
                  </div>
                  <p className="text-slate-400 text-xs mb-4 line-clamp-2">{sponsor.description}</p>
                  <a
                    href={`https://${sponsor.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 text-sm font-semibold transition-colors"
                  >
                    Visit Website
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Internships Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-white flex items-center gap-2">
              <Briefcase className="w-8 h-8 text-amber-400" />
              Available Internships
            </h2>
          </div>

          {/* Search and Filter */}
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search internships or companies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition-colors ${
                    selectedCategory === category
                      ? 'bg-purple-600 text-white'
                      : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Internship Cards */}
          <div className="space-y-4">
            {sortedInternships.map((internship, index) => {
              const match = calculateMatch(internship);
              const isEligible = match.percentage >= 70;

              return (
                <motion.div
                  key={internship.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border transition-all hover:shadow-lg ${
                    internship.autoRecommended
                      ? 'border-amber-500/50 hover:border-amber-500 hover:shadow-amber-500/20'
                      : 'border-slate-700 hover:border-purple-500/50'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row gap-6">
                    {/* Left: Company Logo */}
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 bg-slate-700/50 rounded-xl flex items-center justify-center text-4xl border border-slate-600">
                        {internship.sponsorLogo}
                      </div>
                    </div>

                    {/* Middle: Details */}
                    <div className="flex-grow">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-xl font-bold text-white">{internship.title}</h3>
                            {internship.autoRecommended && (
                              <span className="px-2 py-1 bg-amber-500/20 text-amber-400 text-xs font-semibold rounded border border-amber-500/50 flex items-center gap-1">
                                <Zap className="w-3 h-3" />
                                Auto-Recommended
                              </span>
                            )}
                          </div>
                          <p className="text-purple-400 font-semibold">{internship.sponsorName}</p>
                        </div>
                      </div>

                      <p className="text-slate-300 mb-4">{internship.description}</p>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div className="flex items-center gap-2 text-sm text-slate-300">
                          <MapPin className="w-4 h-4 text-slate-400" />
                          <span>{internship.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-300">
                          <Clock className="w-4 h-4 text-slate-400" />
                          <span>{internship.duration}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-300">
                          <DollarSign className="w-4 h-4 text-slate-400" />
                          <span>{internship.stipend}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-300">
                          <Calendar className="w-4 h-4 text-slate-400" />
                          <span>Due: {new Date(internship.deadline).toLocaleDateString()}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {internship.requirements.skills.map((skill: string, idx: number) => (
                          <span
                            key={idx}
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              userProfile.skills.includes(skill)
                                ? 'bg-green-500/20 text-green-400 border border-green-500/50'
                                : 'bg-slate-700/50 text-slate-400 border border-slate-600'
                            }`}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-4 text-sm text-slate-400">
                        <span>{internship.spots} spots available</span>
                        <span>•</span>
                        <span>{internship.applicants} applicants</span>
                        <span>•</span>
                        <span className="capitalize">{internship.type}</span>
                      </div>
                    </div>

                    {/* Right: Match Score & Actions */}
                    <div className="flex-shrink-0 flex flex-col items-end gap-4">
                      {/* Match Score */}
                      <div className="text-center">
                        <div
                          className={`w-24 h-24 rounded-full border-4 flex items-center justify-center ${
                            match.percentage >= 70
                              ? 'border-green-500 bg-green-500/10'
                              : match.percentage >= 50
                              ? 'border-amber-500 bg-amber-500/10'
                              : 'border-red-500 bg-red-500/10'
                          }`}
                        >
                          <div>
                            <p
                              className={`text-3xl font-bold ${
                                match.percentage >= 70
                                  ? 'text-green-400'
                                  : match.percentage >= 50
                                  ? 'text-amber-400'
                                  : 'text-red-400'
                              }`}
                            >
                              {match.percentage}%
                            </p>
                            <p className="text-xs text-slate-400">Match</p>
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            setShowMatchDetails(showMatchDetails === internship.id ? null : internship.id)
                          }
                          className="mt-2 text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1"
                        >
                          Details
                          <ChevronDown
                            className={`w-3 h-3 transition-transform ${
                              showMatchDetails === internship.id ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>

                      {/* Apply Button */}
                      <button
                        onClick={() => handleApply(internship)}
                        className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 ${
                          isEligible
                            ? 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white shadow-lg shadow-green-500/30'
                            : 'bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white shadow-lg shadow-amber-500/30'
                        }`}
                      >
                        {isEligible ? (
                          <>
                            <Unlock className="w-4 h-4" />
                            Apply Free
                          </>
                        ) : (
                          <>
                            <Lock className="w-4 h-4" />
                            Apply ($49)
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Match Details Dropdown */}
                  {showMatchDetails === internship.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-4 pt-4 border-t border-slate-700"
                    >
                      <h4 className="text-white font-semibold mb-3">Match Breakdown:</h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-slate-300 text-sm">Skills Match:</span>
                            <span className="text-white font-semibold">
                              {match.matchingSkills.length}/{match.requiredSkills.length}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-slate-300 text-sm">Rank Requirement:</span>
                            <span
                              className={`font-semibold ${
                                match.rankMet ? 'text-green-400' : 'text-red-400'
                              }`}
                            >
                              {match.rankMet ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                            </span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-slate-300 text-sm">Experience:</span>
                            <span
                              className={`font-semibold ${
                                match.experienceMet ? 'text-green-400' : 'text-red-400'
                              }`}
                            >
                              {match.experienceMet ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-slate-300 text-sm">Completed Courses:</span>
                            <span
                              className={`font-semibold ${
                                match.coursesMet ? 'text-green-400' : 'text-red-400'
                              }`}
                            >
                              {match.coursesMet ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Payment Modal for Paid Interview Access */}
      {showPaymentModal && selectedInternship && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-800 rounded-2xl p-8 max-w-md w-full border border-slate-700"
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-amber-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Interview Access Required</h3>
              <p className="text-slate-300 text-sm">
                Your profile match is <span className="font-bold text-amber-400">{selectedInternship.match.percentage}%</span>.
                To access the interview, a one-time payment is required.
              </p>
            </div>

            <div className="bg-slate-900/50 rounded-xl p-4 mb-6 border border-slate-700">
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-400">Position:</span>
                <span className="text-white font-semibold">{selectedInternship.title}</span>
              </div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-400">Company:</span>
                <span className="text-white font-semibold">{selectedInternship.sponsorName}</span>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-slate-700">
                <span className="text-slate-400">Interview Access Fee:</span>
                <span className="text-2xl font-bold text-amber-400">$49</span>
              </div>
            </div>

            <div className="mb-6 p-4 bg-blue-500/10 border border-blue-500/50 rounded-xl">
              <p className="text-blue-300 text-sm">
                💡 <strong>Tip:</strong> Complete more courses and improve your rank to get free access to
                interviews!
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowPaymentModal(false);
                  setSelectedInternship(null);
                }}
                className="flex-1 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // Process payment
                  alert('Payment processing... Interview access granted!');
                  setShowPaymentModal(false);
                  setSelectedInternship(null);
                }}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white rounded-lg font-semibold transition-all shadow-lg shadow-amber-500/30 flex items-center justify-center gap-2"
              >
                <CreditCard className="w-4 h-4" />
                Pay $49
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Application Modal (Free) */}
      {showApplicationModal && selectedInternship && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-800 rounded-2xl p-8 max-w-md w-full border border-slate-700"
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Congratulations!</h3>
              <p className="text-slate-300 text-sm">
                Your profile is a <span className="font-bold text-green-400">{selectedInternship.match.percentage}% match</span>.
                You're eligible to apply for free!
              </p>
            </div>

            <div className="bg-slate-900/50 rounded-xl p-4 mb-6 border border-slate-700">
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-400">Position:</span>
                <span className="text-white font-semibold">{selectedInternship.title}</span>
              </div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-400">Company:</span>
                <span className="text-white font-semibold">{selectedInternship.sponsorName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Application Fee:</span>
                <span className="text-2xl font-bold text-green-400">FREE</span>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-white font-semibold mb-2">Cover Letter (Optional)</label>
              <textarea
                className="w-full h-32 px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                placeholder="Tell the company why you're a great fit..."
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowApplicationModal(false);
                  setSelectedInternship(null);
                }}
                className="flex-1 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert('Application submitted successfully!');
                  setShowApplicationModal(false);
                  setSelectedInternship(null);
                }}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white rounded-lg font-semibold transition-all shadow-lg shadow-green-500/30 flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Submit Application
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

function Send({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="22" y1="2" x2="11" y2="13"></line>
      <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
    </svg>
  );
}
