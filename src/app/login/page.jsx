
import LoginForm from "./component/LoginForm";

export default function Login() {


  return (
    <div className="flex items-center justify-center min-h-screen bg-base-200 py-10">
      <div className="card w-full max-w-md shadow-2xl bg-base-100">
        <LoginForm/>
      </div>
    </div>
  );
}
