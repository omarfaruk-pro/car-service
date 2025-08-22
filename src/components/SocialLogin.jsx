"use client";
import { signIn } from 'next-auth/react';
import { FaGoogle } from 'react-icons/fa'

export default function SocialLogin() {
    const handleSocialLogin = async (provider) => {
        await signIn(provider, {callbackUrl: "/", redirect: false});
    }
    return (
        <>
            <div className="flex flex-col gap-2">
                <button
                    onClick={() => handleSocialLogin("google")} type='button'
                    className="btn btn-outline w-full flex items-center gap-2"
                >
                    <FaGoogle /> Continue with Google
                </button>
            </div>
        </>
    )
}
