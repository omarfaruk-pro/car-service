"use client";
import Link from "next/link";
import registerUser from "../actions/auth/registerUser";
import Swal from "sweetalert2";
import SocialLogin from "@/components/SocialLogin";

export default function RegisterForm() {
     const handleRegister = async(e) => {
        e.preventDefault();
        const form= e.target;
        const formData = new FormData(form);
        const formobj = Object.fromEntries(formData.entries());
        const {result} = await registerUser(formobj);
        if (result?.insertedId) {
            form.reset();
            Swal.fire({
                icon: "success",
                title: "Registration successful",
                timer: 3000,
            });
        }
    }

    return (
        <form className="card-body" onSubmit={handleRegister}>
            <h2 className="text-center text-2xl font-bold mb-4">Register</h2>

            <div className="form-control">
                <label className="block">
                    <span className="label-text">Name</span>
                </label>
                <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    className="input input-bordered w-full"
                />
            </div>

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
                <button type="submit" className="btn btn-primary">Register</button>
            </div>
            
            <p>Already have an account? <Link href="/login" className="link link-hover">Login</Link></p>

            <div className="divider">OR</div>

            <SocialLogin></SocialLogin>
        </form>

    )
}
