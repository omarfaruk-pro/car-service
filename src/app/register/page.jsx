import RegisterForm from "./RegisterForm";

export default function Register() {

  return (
    <div className="flex items-center justify-center min-h-screen bg-base-100 py-10">
      <div className="card w-full max-w-md shadow-2xl bg-white">
        <RegisterForm/>
      </div>
    </div>
  );
}
