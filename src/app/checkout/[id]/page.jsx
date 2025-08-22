import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import CheckoutForm from "./CheckoutForm";

export default async function CheckoutPage({ params }) {
  const { id } =await params;
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/login");
  }

  return <CheckoutForm user={session.user} serviceId={id} />;
}
