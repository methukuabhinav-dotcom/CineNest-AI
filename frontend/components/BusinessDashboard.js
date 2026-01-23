import React, { useState, useEffect } from 'react';
import {
    ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
    BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts';
import moviesData from '../utils/movies_data.json';

// Mock Data from Admin Dashboard
const platformTrafficData = [
    { name: 'Nov 24', Netflix: 1100, Prime: 2000, Hulu: 400, Disney: 2200 },
    { name: 'Nov 26', Netflix: 900, Prime: 1900, Hulu: 300, Disney: 2000 },
    { name: 'Nov 28', Netflix: 1000, Prime: 1500, Hulu: 500, Disney: 1800 },
    { name: 'Nov 30', Netflix: 700, Prime: 1600, Hulu: 400, Disney: 2300 },
    { name: 'Dec 02', Netflix: 1100, Prime: 2800, Hulu: 600, Disney: 1500 },
    { name: 'Dec 04', Netflix: 700, Prime: 2000, Hulu: 300, Disney: 1700 },
    { name: 'Dec 05', Netflix: 719, Prime: 2005, Hulu: 379, Disney: 114 },
    { name: 'Dec 08', Netflix: 900, Prime: 1900, Hulu: 500, Disney: 1600 },
    { name: 'Dec 10', Netflix: 800, Prime: 1500, Hulu: 400, Disney: 2100 },
    { name: 'Dec 14', Netflix: 1200, Prime: 2200, Hulu: 700, Disney: 1300 },
];

const platformCategoryDetails = {
    Netflix: [
        { name: 'Drama', value: 8500, color: '#e60a15' },
        { name: 'Thriller', value: 6200, color: '#b00710' },
        { name: 'Action', value: 4500, color: '#ff4d4d' },
        { name: 'Comedy', value: 3800, color: '#ff8080' },
        { name: 'Doc', value: 2100, color: '#ffb3b3' }
    ],
    Prime: [
        { name: 'Action', value: 7800, color: '#3b82f6' },
        { name: 'Drama', value: 5400, color: '#2563eb' },
        { name: 'Comedy', value: 4900, color: '#1d4ed8' },
        { name: 'Sci-Fi', value: 3500, color: '#1e40af' },
        { name: 'Doc', value: 1200, color: '#1e3a8a' }
    ],
    Hulu: [
        { name: 'TV Shows', value: 9200, color: '#22c55e' },
        { name: 'Drama', value: 5100, color: '#16a34a' },
        { name: 'Comedy', value: 4800, color: '#15803d' },
        { name: 'Reality', value: 3900, color: '#166534' },
        { name: 'Action', value: 2100, color: '#14532d' }
    ],
    Disney: [
        { name: 'Animation', value: 9800, color: '#0ea5e9' },
        { name: 'Family', value: 8500, color: '#0284c7' },
        { name: 'Action', value: 7200, color: '#0369a1' },
        { name: 'Sci-Fi', value: 5400, color: '#075985' },
        { name: 'Doc', value: 3100, color: '#0c4a6e' }
    ]
};

const categoryData = [
    { name: 'Drama', current: 4500, last: 3200 },
    { name: 'Unknown', current: 1200, last: 900 },
    { name: 'Comedy', current: 3800, last: 2900 },
    { name: 'Thriller', current: 2900, last: 2100 },
    { name: 'Action', current: 5200, last: 4800 },
    { name: 'Documentary', current: 1800, last: 1500 },
    { name: 'Romance', current: 2400, last: 2000 },
];

// Data for Content Release Timeline
const contentReleaseTimeline = [
    { month: 'Jan', Netflix: 15, Prime: 12, Hulu: 10, Disney: 18 },
    { month: 'Feb', Netflix: 18, Prime: 14, Hulu: 12, Disney: 20 },
    { month: 'Mar', Netflix: 22, Prime: 16, Hulu: 14, Disney: 22 },
    { month: 'Apr', Netflix: 20, Prime: 18, Hulu: 16, Disney: 24 },
    { month: 'May', Netflix: 25, Prime: 20, Hulu: 18, Disney: 26 },
];

// Data for Platform Share
const platformShareData = [
    { name: 'Netflix', value: 35, color: '#e60a15' },
    { name: 'Prime Video', value: 28, color: '#3b82f6' },
    { name: 'Disney+', value: 22, color: '#0ea5e9' },
    { name: 'Hulu', value: 15, color: '#22c55e' },
];

// Data for Rating Distribution
const ratingDistributionData = [
    { rating: '9.0-10', count: 4500, color: '#10b981' },
    { rating: '8.0-8.9', count: 5800, color: '#3b82f6' },
    { rating: '7.0-7.9', count: 3200, color: '#f59e0b' },
    { rating: '6.0-6.9', count: 1800, color: '#ef4444' },
    { rating: 'Below 6', count: 700, color: '#8b5cf6' },
];

// Data for Netflix Content Analytics - Genre Popularity Trends
const netflixGenreTrendsData = [
    { time: '00:00', 'Sci-Fi': 2400, Drama: 1400, Action: 900 },
    { time: '04:00', 'Sci-Fi': 2700, Drama: 1600, Action: 1100 },
    { time: '08:00', 'Sci-Fi': 2500, Drama: 1800, Action: 1300 },
    { time: '12:00', 'Sci-Fi': 3200, Drama: 2100, Action: 1500 },
    { time: '16:00', 'Sci-Fi': 3800, Drama: 1900, Action: 1200 },
    { time: '20:00', 'Sci-Fi': 4200, Drama: 2200, Action: 1400 },
    { time: '23:59', 'Sci-Fi': 3900, Drama: 2000, Action: 1100 },
];

// Data for Netflix Weekly Activity
const netflixWeeklyActivityData = [
    { day: 'N', Live: 1200 },
    { day: 'T', Live: 1400 },
    { day: 'W', Live: 1300 },
    { day: 'T', Live: 1500 },
    { day: 'F', Live: 2100 },
    { day: 'S', Live: 2400 },
    { day: 'S', Live: 1800 },
];

// Trending titles for Netflix
const netflixTrendingTitles = [
    { id: 1, rank: '#1', title: 'Stranger Things' },
    { id: 2, rank: '#2', title: 'The Midnight Club' },
    { id: 3, rank: '#3', title: 'The Diplomat' },
];

// Data for Disney+ Growth (quarters)
const disneyGrowthData = [
    { quarter: 'Q1', value: 1200 },
    { quarter: 'Q2', value: 1400 },
    { quarter: 'Q3', value: 1600 },
    { quarter: 'Q4', value: 2100 },
    { quarter: 'Q1 (Proj)', value: 1300 },
];

// Data for Hulu Top Genre Trend
const huluGenreTrendData = [
    { week: 1, trend: 1200 },
    { week: 2, trend: 1400 },
    { week: 3, trend: 1300 },
    { week: 4, trend: 1600 },
];

// Movie Analytics Colors
const movieAnalyticsColors = ['#e50914', '#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const BusinessDashboard = () => {
    const [isMounted, setIsMounted] = useState(false);
    const [selectedPlatform, setSelectedPlatform] = useState('Netflix');

    // Generate movie analytics data from imported movies_data
    const generateMovieAnalyticsData = () => {
        // Industry Distribution
        const industryDist = {};
        moviesData.forEach(m => {
            industryDist[m.industry] = (industryDist[m.industry] || 0) + 1;
        });
        const industryDistribution = Object.keys(industryDist).map(key => ({ name: key, value: industryDist[key] }));

        // Collection by Industry
        const collectionData = {};
        moviesData.forEach(m => {
            if (m.status === 'released' && m.total_collection_crore != null) {
                if (!collectionData[m.industry]) collectionData[m.industry] = 0;
                collectionData[m.industry] += m.total_collection_crore;
            }
        });
        const collectionByIndustry = Object.keys(collectionData).map(key => ({
            name: key,
            collection: collectionData[key]
        }));

        // Top 10 Movies by Collection
        const topMovies = [...moviesData]
            .filter(m => m.total_collection_crore != null)
            .sort((a, b) => b.total_collection_crore - a.total_collection_crore)
            .slice(0, 10)
            .map(m => ({ 
                name: m.title.length > 15 ? m.title.substring(0, 12) + '...' : m.title, 
                collection: m.total_collection_crore 
            }));

        // Yearly Release Trend
        const years = ['2025', '2026'];
        const yearlyTrend = years.map(y => {
            const count = moviesData.filter(m => m.release_year.toString() === y).length;
            return { year: y, count };
        });

        return {
            industryDistribution,
            collectionByIndustry,
            topMoviesByCollection: topMovies,
            yearlyTrend
        };
    };

    const movieData = generateMovieAnalyticsData();
    const { industryDistribution, collectionByIndustry, topMoviesByCollection, yearlyTrend } = movieData;

    useEffect(() => {
        setIsMounted(true);
    }, []);

    return (
        <div className="w-full">
            {/* Title Section */}
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-white mb-2">Business Intelligence Dashboard</h2>
                <p className="text-text-muted">Comprehensive analytics combining platform and user insights</p>
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* 1. Platform Traffic Breakdown */}
                <div className="lg:col-span-2 bg-surface-dark border border-border-dark rounded-xl p-6">
                    <h3 className="font-bold text-lg text-white mb-4">Platform Traffic Breakdown</h3>
                    <p className="text-xs text-text-muted mb-4">Real-time streaming bandwidth usage across platforms</p>
                    <div className="h-[300px] w-full">
                        {isMounted && (
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={platformTrafficData}>
                                    <defs>
                                        <linearGradient id="colorNetflix" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#e60a15" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#e60a15" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorPrime" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorHulu" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorDisney" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid vertical={false} stroke="#333" strokeDasharray="3 3" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#999', fontSize: 10 }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#999', fontSize: 10 }} />
                                    <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px', color: '#fff' }} />
                                    <Area type="monotone" dataKey="Netflix" stroke="#e60a15" fillOpacity={1} fill="url(#colorNetflix)" strokeWidth={2} />
                                    <Area type="monotone" dataKey="Prime" stroke="#3b82f6" fillOpacity={1} fill="url(#colorPrime)" strokeWidth={2} />
                                    <Area type="monotone" dataKey="Hulu" stroke="#22c55e" fillOpacity={1} fill="url(#colorHulu)" strokeWidth={2} />
                                    <Area type="monotone" dataKey="Disney" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorDisney)" strokeWidth={2} />
                                </AreaChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </div>

                {/* 2. Categories Distribution */}
                <div className="bg-surface-dark border border-border-dark rounded-xl p-6">
                    <h3 className="font-bold text-lg text-white mb-4">Categories Distribution</h3>
                    <p className="text-xs text-text-muted mb-4">Category trends across platforms</p>
                    <div className="h-[250px]">
                        {isMounted && (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={categoryData} barSize={20}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#999', fontSize: 9 }} />
                                    <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: '#1a1a1a', border: 'none', color: '#fff' }} />
                                    <Bar dataKey="current" fill="#e60a15" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="last" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </div>

                {/* 3. Category Preferences */}
                <div className="bg-surface-dark border border-border-dark rounded-xl p-6 flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="font-bold text-lg text-white">Category Preferences</h3>
                            <p className="text-xs text-text-muted">By Platform</p>
                        </div>
                    </div>

                    {/* Platform Selectors */}
                    <div className="flex gap-1 mb-4 bg-background-dark p-1 rounded-lg w-full">
                        {['Netflix', 'Prime', 'Hulu', 'Disney'].map(platform => (
                            <button
                                key={platform}
                                onClick={() => setSelectedPlatform(platform)}
                                className={`flex-1 py-2 text-[10px] uppercase font-bold tracking-wider rounded transition-all ${selectedPlatform === platform ? 'bg-primary text-white shadow-lg' : 'text-text-muted hover:text-white hover:bg-white/5'}`}
                            >
                                {platform === 'Disney' ? 'Disney+' : platform}
                            </button>
                        ))}
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center">
                        <div className="w-40 h-40 relative">
                            {isMounted && (
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={platformCategoryDetails[selectedPlatform]}
                                            innerRadius={50}
                                            outerRadius={70}
                                            dataKey="value"
                                            stroke="none"
                                            paddingAngle={5}
                                        >
                                            {platformCategoryDetails[selectedPlatform].map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '4px', fontSize: '12px' }} itemStyle={{ color: '#fff' }} />
                                    </PieChart>
                                </ResponsiveContainer>
                            )}
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2 justify-center w-full">
                            {platformCategoryDetails[selectedPlatform].slice(0, 3).map((d, i) => (
                                <div key={i} className="flex items-center gap-1.5 text-[10px] text-text-muted bg-background-dark px-2 py-1 rounded-full border border-border-dark">
                                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }}></span>
                                    {d.name}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 4. Top Trending Content */}
                <div className="lg:col-span-2 bg-surface-dark border border-border-dark rounded-xl p-6">
                    <h3 className="font-bold text-lg text-white mb-4">Top Trending Content</h3>
                    <p className="text-xs text-text-muted mb-4">Most watched titles across all platforms</p>
                    <div className="h-[250px]">
                        {isMounted && (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    layout="vertical"
                                    data={[
                                        { name: 'Stranger Things', views: 45000, color: '#e60a15' },
                                        { name: 'The Mandalorian', views: 38000, color: '#0ea5e9' },
                                        { name: 'The Boys', views: 32000, color: '#3b82f6' },
                                        { name: 'Loki', views: 29000, color: '#22c55e' },
                                        { name: 'Wednesday', views: 25000, color: '#e60a15' },
                                    ]}
                                    margin={{ top: 5, right: 30, left: 120, bottom: 5 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#333" />
                                    <XAxis type="number" tick={{ fill: '#999', fontSize: 10 }} />
                                    <YAxis
                                        dataKey="name"
                                        type="category"
                                        tick={{ fill: '#fff', fontSize: 11 }}
                                        axisLine={false}
                                        tickLine={false}
                                    />
                                    <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', color: '#fff' }} />
                                    <Bar dataKey="views" radius={[0, 4, 4, 0]} barSize={25}>
                                        {[
                                            { name: 'Stranger Things', views: 45000, color: '#e60a15' },
                                            { name: 'The Mandalorian', views: 38000, color: '#0ea5e9' },
                                            { name: 'The Boys', views: 32000, color: '#3b82f6' },
                                            { name: 'Loki', views: 29000, color: '#22c55e' },
                                            { name: 'Wednesday', views: 25000, color: '#e60a15' },
                                        ].map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </div>

                {/* 5. Content Release Timeline */}
                <div className="bg-surface-dark border border-border-dark rounded-xl p-6">
                    <h3 className="font-bold text-lg text-white mb-4">Content Release Timeline</h3>
                    <p className="text-xs text-text-muted mb-4">New releases by platform</p>
                    <div className="h-[250px]">
                        {isMounted && (
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={contentReleaseTimeline}>
                                    <defs>
                                        <linearGradient id="colorNetflix2" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#e60a15" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#e60a15" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorPrime2" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                                    <XAxis dataKey="month" tick={{ fill: '#999', fontSize: 10 }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fill: '#999', fontSize: 10 }} axisLine={false} tickLine={false} />
                                    <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', color: '#fff' }} />
                                    <Area type="monotone" dataKey="Netflix" stroke="#e60a15" fillOpacity={1} fill="url(#colorNetflix2)" strokeWidth={2} />
                                    <Area type="monotone" dataKey="Prime" stroke="#3b82f6" fillOpacity={1} fill="url(#colorPrime2)" strokeWidth={2} />
                                </AreaChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </div>

                {/* 6. Platform Share */}
                <div className="bg-surface-dark border border-border-dark rounded-xl p-6 flex flex-col items-center">
                    <h3 className="font-bold text-lg text-white mb-1">Platform Share</h3>
                    <p className="text-xs text-text-muted mb-4">Market distribution</p>
                    <div className="w-48 h-48 relative">
                        {isMounted && (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={platformShareData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={50}
                                        outerRadius={80}
                                        dataKey="value"
                                        stroke="none"
                                        paddingAngle={3}
                                    >
                                        {platformShareData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', color: '#fff' }} />
                                </PieChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                    <div className="mt-4 w-full space-y-2">
                        {platformShareData.map((item, i) => (
                            <div key={i} className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></span>
                                    <span className="text-white font-medium">{item.name}</span>
                                </div>
                                <span className="text-primary font-bold">{item.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 7. Rating Distribution */}
                <div className="lg:col-span-2 bg-surface-dark border border-border-dark rounded-xl p-6">
                    <h3 className="font-bold text-lg text-white mb-4">Rating Distribution</h3>
                    <p className="text-xs text-text-muted mb-4">Content quality metrics</p>
                    <div className="h-[250px]">
                        {isMounted && (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={ratingDistributionData} barSize={30}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                                    <XAxis dataKey="rating" tick={{ fill: '#999', fontSize: 10 }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fill: '#999', fontSize: 10 }} axisLine={false} tickLine={false} />
                                    <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: '#1a1a1a', border: 'none', color: '#fff' }} />
                                    <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                                        {ratingDistributionData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </div>

                {/* 8. Netflix Content Analytics */}
                <div className="lg:col-span-2 bg-surface-dark border border-border-dark rounded-xl p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                        <div className="flex items-center gap-3">
                            <div className="size-8 rounded bg-black flex items-center justify-center text-[#E50914] font-bold text-lg tracking-tighter">N</div>
                            <div>
                                <h3 className="font-bold text-lg text-white">Netflix Content Analytics</h3>
                                <p className="text-xs text-text-muted">Global Performance & Genre Trends</p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <button className="px-3 py-1.5 rounded text-xs font-bold bg-primary text-white shadow-[0_0_10px_rgba(230,10,21,0.2)]">24H</button>
                            <button className="px-3 py-1.5 rounded text-xs font-medium text-text-muted hover:text-white hover:bg-white/5">7D</button>
                            <button className="px-3 py-1.5 rounded text-xs font-medium text-text-muted hover:text-white hover:bg-white/5">30D</button>
                            <button className="px-3 py-1.5 rounded text-xs font-medium text-text-muted hover:text-white hover:bg-white/5">⚙ Filter</button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Genre Popularity Trends */}
                        <div className="lg:col-span-2">
                            <div className="flex items-center gap-2 mb-4">
                                <span className="text-red-500">📈</span>
                                <h4 className="font-bold text-white">Genre Popularity Trends</h4>
                            </div>
                            <div className="h-[280px]">
                                {isMounted && (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={netflixGenreTrendsData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                                            <defs>
                                                <linearGradient id="colorSciFi" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#e60a15" stopOpacity={0.3} />
                                                    <stop offset="95%" stopColor="#e60a15" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                                            <XAxis dataKey="time" tick={{ fill: '#999', fontSize: 10 }} axisLine={false} tickLine={false} />
                                            <YAxis tick={{ fill: '#999', fontSize: 10 }} axisLine={false} tickLine={false} />
                                            <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', color: '#fff' }} />
                                            <Line type="monotone" dataKey="Sci-Fi" stroke="#e60a15" strokeWidth={2} dot={{ fill: '#e60a15', r: 3 }} />
                                            <Line type="monotone" dataKey="Drama" stroke="#999" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                                            <Line type="monotone" dataKey="Action" stroke="#666" strokeWidth={2} dot={false} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                )}
                            </div>
                        </div>

                        {/* Right Column: Weekly Activity & Engagement Score */}
                        <div className="flex flex-col gap-4">
                            {/* Weekly Activity */}
                            <div>
                                <h4 className="font-bold text-white text-sm mb-3 uppercase tracking-wider">Weekly Activity</h4>
                                <div className="h-[120px]">
                                    {isMounted && (
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={netflixWeeklyActivityData} margin={{ top: 10, right: 5, left: -30, bottom: 0 }}>
                                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                                                <XAxis dataKey="day" tick={{ fill: '#999', fontSize: 10 }} axisLine={false} tickLine={false} />
                                                <Bar dataKey="Live" fill="#e60a15" radius={[4, 4, 0, 0]} barSize={20} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    )}
                                </div>
                            </div>

                            {/* Engagement Score */}
                            <div className="bg-background-dark border border-border-dark rounded-lg p-4 flex flex-col items-center justify-center">
                                <h4 className="font-bold text-white text-sm mb-2 uppercase tracking-wider">Engagement Score</h4>
                                <div className="text-4xl font-bold text-white">9.4<span className="text-lg text-text-muted">/10</span></div>
                                <p className="text-xs text-green-400 mt-2">📈 Top 5% vs Peers</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 9. Prime Video Stats */}
                <div className="bg-surface-dark border border-border-dark rounded-xl p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="size-8 rounded bg-blue-500 flex items-center justify-center text-white font-bold">▶</div>
                            <h3 className="font-bold text-lg text-white">Prime Video Stats</h3>
                        </div>
                        <span className="text-text-muted text-sm">− 0.0%</span>
                    </div>
                    <div className="flex gap-10 items-center">
                        <div className="flex-1 flex flex-col items-center relative">
                            <div className="w-48 h-48 relative flex items-center justify-center">
                                {isMounted && (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie data={[{ name: 'Content', value: 13856 }]} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" stroke="none" startAngle={90} endAngle={-270}>
                                                <Cell fill="#e60a15" />
                                            </Pie>
                                        </PieChart>
                                    </ResponsiveContainer>
                                )}
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <p className="text-2xl font-bold text-white">13,856</p>
                                    <p className="text-xs text-text-muted">ITEMS</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col justify-center space-y-6 flex-1">
                            <div className="flex items-center gap-3">
                                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#e60a15' }}></span>
                                <div>
                                    <p className="font-bold text-white">Feature Films</p>
                                    <p className="text-xs text-text-muted">Avg Watch: 1h 42m</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#666' }}></span>
                                <div>
                                    <p className="font-bold text-white">TV Series</p>
                                    <p className="text-xs text-text-muted">Avg Watch: 45m / ep</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mt-8 p-4 bg-background-dark border border-border-dark rounded-lg">
                        <p className="text-xs text-orange-300">Insight: Action genre movies are seeing a 12% uptick on weekends between 8PM-11PM EST.</p>
                    </div>
                </div>

                {/* 10. Disney+ Growth */}
                <div className="bg-surface-dark border border-border-dark rounded-xl p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="size-8 rounded bg-blue-700 flex items-center justify-center text-white font-bold text-sm">D+</div>
                            <h3 className="font-bold text-lg text-white">Disney+ Growth</h3>
                        </div>
                        <span className="text-green-400 text-sm">📈 +5.1%</span>
                    </div>
                    <p className="text-xs text-text-muted mb-6 uppercase tracking-wider">Subscriber Growth Pulse</p>
                    <div className="h-[250px]">
                        {isMounted && (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={disneyGrowthData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                                    <XAxis dataKey="quarter" tick={{ fill: '#999', fontSize: 11 }} axisLine={false} tickLine={false} />
                                    <YAxis hide={true} />
                                    <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', color: '#fff' }} />
                                    <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={40}>
                                        {disneyGrowthData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.quarter === 'Q4' ? '#e60a15' : '#444'} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </div>

                {/* 11. Hulu Engagement */}
                <div className="bg-surface-dark border border-border-dark rounded-xl p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="size-8 rounded bg-green-500 flex items-center justify-center text-white font-bold text-sm">▶</div>
                            <h3 className="font-bold text-lg text-white">Hulu Engagement</h3>
                        </div>
                        <span className="text-red-400 text-sm">📉 -1.2%</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-background-dark border border-border-dark rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                                <p className="text-text-muted text-xs font-semibold">Ad-Supported</p>
                                <span className="text-red-400">🎙️</span>
                            </div>
                            <p className="text-3xl font-bold text-white">42%</p>
                            <p className="text-xs text-text-muted mt-2">Share of total views</p>
                        </div>
                        <div className="bg-background-dark border border-border-dark rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                                <p className="text-text-muted text-xs font-semibold">Live TV</p>
                                <span className="text-blue-400">📺</span>
                            </div>
                            <p className="text-3xl font-bold text-white">18%</p>
                            <p className="text-xs text-text-muted mt-2">Share of total views</p>
                        </div>
                    </div>
                    <div className="bg-background-dark border border-border-dark rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                            <p className="text-text-muted text-xs font-semibold">Top Genre (This Week)</p>
                            <span className="text-red-400">📈</span>
                        </div>
                        <p className="text-2xl font-bold text-white mb-3">Adult Animation</p>
                        <div className="h-12">
                            {isMounted && (
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={huluGenreTrendData} margin={{ top: 5, right: 0, left: -25, bottom: 0 }}>
                                        <Line type="monotone" dataKey="trend" stroke="#e60a15" strokeWidth={2} dot={false} />
                                    </LineChart>
                                </ResponsiveContainer>
                            )}
                        </div>
                    </div>
                </div>

                {/* Movie Analytics Section */}
                {/* 12. Industry Distribution */}
                <div className="bg-surface-dark border border-border-dark rounded-xl p-6">
                    <h3 className="font-bold text-lg text-white mb-4 text-center">Industry Distribution</h3>
                    <p className="text-xs text-text-muted mb-4 text-center">Movie content by industry</p>
                    <div className="h-[300px] w-full">
                        {isMounted && (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={industryDistribution}
                                        innerRadius={60}
                                        outerRadius={100}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {industryDistribution.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={movieAnalyticsColors[index % movieAnalyticsColors.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }}
                                        itemStyle={{ color: '#fff' }}
                                        labelStyle={{ color: '#fff' }}
                                    />
                                    <Legend 
                                        verticalAlign="bottom" 
                                        height={36}
                                        iconType="circle"
                                        wrapperStyle={{ paddingTop: '20px' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </div>

                {/* 13. Collection by Industry */}
                <div className="bg-surface-dark border border-border-dark rounded-xl p-6">
                    <h3 className="font-bold text-lg text-white mb-4 text-center">Collection by Industry</h3>
                    <p className="text-xs text-text-muted mb-4 text-center">Total box office revenue by industry</p>
                    <div className="h-[300px] w-full">
                        {isMounted && (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={collectionByIndustry}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                                    <XAxis dataKey="name" stroke="#666" fontSize={11} />
                                    <YAxis stroke="#666" fontSize={11} />
                                    <Tooltip
                                        cursor={{ fill: 'rgba(0,196,159,0.1)' }}
                                        contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }}
                                        itemStyle={{ color: '#fff' }}
                                        labelStyle={{ color: '#fff' }}
                                        formatter={(v) => `$${v}M`}
                                    />
                                    <Bar dataKey="collection" fill="#00C49F" radius={[6, 6, 0, 0]} barSize={50} />
                                </BarChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </div>

                {/* 14. Top 10 Movies by Collection */}
                <div className="lg:col-span-2 bg-surface-dark border border-border-dark rounded-xl p-6">
                    <h3 className="font-bold text-lg text-white mb-4 text-center">Top 10 Movies by Collection</h3>
                    <p className="text-xs text-text-muted mb-4 text-center">Highest grossing films</p>
                    <div className="h-[300px] w-full">
                        {isMounted && (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={topMoviesByCollection} layout="vertical" margin={{ top: 5, right: 20, left: 120, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#333" />
                                    <XAxis type="number" stroke="#666" fontSize={11} />
                                    <YAxis dataKey="name" type="category" stroke="#666" fontSize={10} width={110} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }}
                                        itemStyle={{ color: '#fff' }}
                                        labelStyle={{ color: '#fff' }}
                                        formatter={(v) => `$${v}M`}
                                    />
                                    <Bar dataKey="collection" fill="#e50914" radius={[0, 6, 6, 0]} barSize={20} />
                                </BarChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </div>

                {/* 15. Yearly Release Trend */}
                <div className="bg-surface-dark border border-border-dark rounded-xl p-6">
                    <h3 className="font-bold text-lg text-white mb-4 text-center">Yearly Release Trend</h3>
                    <p className="text-xs text-text-muted mb-4 text-center">Movies released per year</p>
                    <div className="h-[300px] w-full">
                        {isMounted && (
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={yearlyTrend}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                                    <XAxis dataKey="year" stroke="#666" fontSize={12} />
                                    <YAxis stroke="#666" fontSize={12} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }}
                                        itemStyle={{ color: '#fff' }}
                                        labelStyle={{ color: '#fff' }}
                                    />
                                    <Line type="monotone" dataKey="count" stroke="#e50914" strokeWidth={3} dot={{ fill: '#e50914', r: 6 }} activeDot={{ r: 8 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BusinessDashboard;
