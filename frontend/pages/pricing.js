import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { API_URL } from '../config/api';
import Layout from '../components/Layout';

export default function Pricing() {
    console.log("Pricing page rendering");
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const handleBuy = async (plan) => {
        console.log("handleBuy initiated with plan:", plan);
        setLoading(true);
        try {
            const token = localStorage.getItem('userToken');
            console.log("Token retrieved:", token ? "Exists" : "Null");

            if (!token) {
                console.log("No token found, redirecting to login");
                alert("Please login first to subscribe.");
                router.push('/auth?mode=login');
                return;
            }

            console.log("Fetching user profile...");
            const userRes = await fetch(`${API_URL}/user/profile`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            console.log("User profile response status:", userRes.status);

            if (!userRes.ok) {
                console.log("User profile fetch failed");
                alert("Session expired. Please login again.");
                router.push('/auth?mode=login');
                return;
            }

            const userData = await userRes.json();
            console.log("User data retrieved:", userData);
            const email = userData.email;

            console.log("Creating checkout session for:", email);
            const res = await fetch(`${API_URL}/payment/create-checkout-session`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    plan,
                    email
                }),
            });

            console.log("Checkout session response status:", res.status);
            const data = await res.json();
            console.log("Checkout session data:", data);

            if (data.url) {
                console.log("Redirecting to:", data.url);
                window.location.href = data.url;
            } else {
                console.error("No URL in response response");
                alert("Failed to create checkout session");
            }
        } catch (error) {
            console.error("Error in handleBuy:", error);
            alert("An error occurred: " + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout>
            <div className="min-h-screen bg-[#0a0a0a] text-white pt-24 pb-16">
                <Head>
                    <title>Pricing - CineNest AI</title>
                </Head>

                <div className="bg-gradient-to-b from-transparent to-black/80 py-20 border-y border-white/5">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
                            <p className="text-gray-400">Choose the plan that fits your entertainment lifestyle.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto text-center">
                            {/* Basic Plan */}
                            <div className="p-8 rounded-2xl bg-[#111] border border-cyan-500/50 hover:border-cyan-500 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition-all relative overflow-hidden">
                                <h3 className="text-xl font-bold text-cyan-400 mb-2">Basic</h3>
                                <div className="text-4xl font-bold text-white mb-6">$9.99<span className="text-lg text-gray-500 font-normal">/mo</span></div>
                                <ul className="space-y-4 text-gray-400 mb-8 user-select-none">
                                    <li className="flex items-center gap-3"><span className="material-symbols-outlined text-cyan-400 text-sm">check</span> Movies Links</li>
                                    <li className="flex items-center gap-3"><span className="material-symbols-outlined text-cyan-400 text-sm">check</span> Ad-supported</li>
                                </ul>
                                <button
                                    onClick={() => handleBuy('Basic')}
                                    disabled={loading}
                                    className="w-full py-3 rounded-lg border border-cyan-500/50 hover:bg-cyan-500 hover:text-black transition-all font-bold text-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? 'Processing...' : 'Select Basic'}
                                </button>
                            </div>

                            {/* Premium Plan */}
                            <div className="p-8 rounded-2xl bg-[#111] border border-white/10 hover:border-white/20 transition-all relative overflow-hidden">
                                <h3 className="text-xl font-bold text-purple-400 mb-2">Premium</h3>
                                <div className="text-4xl font-bold text-white mb-6">$19.99<span className="text-lg text-gray-500 font-normal">/mo</span></div>
                                <ul className="space-y-4 text-gray-400 mb-8">
                                    <li className="flex items-center gap-3"><span className="material-symbols-outlined text-purple-400 text-sm">check</span> Movies Links</li>
                                    <li className="flex items-center gap-3"><span className="material-symbols-outlined text-purple-400 text-sm">check</span> Early Access to Content</li>
                                    <li className="flex items-center gap-3"><span className="material-symbols-outlined text-purple-400 text-sm">check</span> Ad-Free</li>
                                    <li className="flex items-center gap-3"><span className="material-symbols-outlined text-purple-400 text-sm">check</span> Business Dashboard Access</li>
                                </ul>
                                <button
                                    onClick={() => handleBuy('Premium')}
                                    disabled={loading}
                                    className="w-full py-3 rounded-lg border border-purple-500/50 hover:bg-purple-500 hover:text-white transition-all font-bold text-purple-400 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? 'Processing...' : 'Select Premium'}
                                </button>
                            </div>
                        </div>

                        <div className="mt-12 text-center">
                            <p className="text-sm text-gray-500">Secure payment processing powered by Stripe. We accept all major credit cards and digital wallets.</p>
                            <div className="flex justify-center gap-4 mt-4 opacity-50 grayscale hover:grayscale-0 transition-all">
                                <span className="material-symbols-outlined text-3xl">credit_card</span>
                                <span className="material-symbols-outlined text-3xl">account_balance_wallet</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
