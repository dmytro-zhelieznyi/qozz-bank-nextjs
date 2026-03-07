import { Suspense } from 'react';
import LoginForm from './login-form-client';

export default function LoginPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center bg-gray-950 text-indigo-500 font-bold tracking-widest uppercase">
                <div className="animate-pulse">Initializing QOZZ-Shield...</div>
            </div>
        }>
            <LoginForm />
        </Suspense>
    );
}