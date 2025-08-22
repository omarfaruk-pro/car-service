"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { useState } from "react";
import SocialLogin from "@/components/SocialLogin";

export default function LoginForm() {
    const router = useRouter();

    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;

        setLoading(true);
   
        const res = await signIn("credentials", {
            redirect: false,
            email,
            password
        });

        if (res?.error) {
            Swal.fire({
                icon: "error",
                title: res.error,
                timer: 3000,
            });
            setLoading(false);
            return;
        }

        if (res?.ok) {
            form.reset();
            router.push("/"); 
            Swal.fire({
                icon: "success",
                title: "Login successful",
                timer: 2000,
            });
        }

        setLoading(false);
    };

    return (
        <form className="card-body" onSubmit={handleLogin}>
            <h2 className="text-center text-2xl font-bold mb-4">Login</h2>

            <div className="form-control">
                <label className="block">
                    <span className="label-text">Email</span>
                </label>
                <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    className="input input-bordered w-full"
                />
            </div>

            <div className="form-control">
                <label className="block">
                    <span className="label-text">Password</span>
                </label>
                <input
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    className="input input-bordered w-full"
                />
                <label className="block">
                    <a href="#" className="label-text-alt link link-hover">
                        Forgot password?
                    </a>
                </label>
            </div>

            <div className="form-control mt-4">
                <button
                    type="submit"
                    disabled={loading}
                    className={`btn btn-primary ${loading && "opacity-70 cursor-not-allowed"}`}
                >
                    {loading ? "Logging in..." : "Login"}
                </button>
            </div>

            <p>
                Don't have an account?{" "}
                <Link href="/register" className="link link-hover">
                    Register
                </Link>
            </p>

            <div className="divider">OR</div>

            <SocialLogin />
        </form>
    );
}
