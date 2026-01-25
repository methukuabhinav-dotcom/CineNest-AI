import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import Link from 'next/link';
import { API_URL } from '../config/api';


export default function PaymentSuccess() {
    const router = useRouter();
    const { session_id } = router.query;
    const [status, setStatus] = useState('loading'); // loading, success, error
    const [message, setMessage] = useState('Verifying your payment...');

    useEffect(() => {
        if (session_id) {
            verifyPayment(session_id);
        }
    }, [session_id]);

    const verifyPayment = async (sessionId) => {
        try {
            const res = await fetch(`${API_URL}/payment/verify-payment?session_id=${sessionId}`);
            const data = await res.json();

            if (data.status === 'success') {
                setStatus('success');
                setMessage('Payment successful! Your account has been upgraded.');
            } else {
                setStatus('error');
                setMessage(data.message || 'Payment verification failed.');
            }
        } catch (error) {
            console.error(error);
            setStatus('error');
            setMessage('An error occurred while verifying payment.');
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
            <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl max-w-md w-full text-center">
                {status === 'loading' && (
                    <div className="animate-pulse flex flex-col items-center">
                        <div className="h-16 w-16 bg-blue-500 rounded-full mb-4"></div>
                        <h2 className="text-2xl font-bold mb-2">Verifying...</h2>
                        <p className="text-gray-400">{message}</p>
                    </div>
                )}

                {status === 'success' && (
                    <div className="flex flex-col items-center">
                        <FaCheckCircle className="text-6xl text-green-500 mb-6" />
                        <h2 className="text-3xl font-bold mb-2">Success!</h2>
                        <p className="text-gray-300 mb-8">{message}</p>
                        <div className="space-y-3 w-full">
                            <Link href="/dashboard" className="block w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors">
                                Go to Dashboard
                            </Link>
                        </div>
                    </div>
                )}

                {status === 'error' && (
                    <div className="flex flex-col items-center">
                        <FaTimesCircle className="text-6xl text-red-500 mb-6" />
                        <h2 className="text-3xl font-bold mb-2">Failed</h2>
                        <p className="text-gray-300 mb-8">{message}</p>
                        <Link href="/pricing" className="block w-full py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold transition-colors">
                            Try Again
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
