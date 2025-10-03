import { Button } from "@/components/ui/button";
import { currentUser } from "@/modules/auth/actions";
import UserButton from "@/modules/auth/components/user-buttone";
import Link from "next/link";

export default async function Home() {

  const user = await currentUser();

  return (

    <div className="flex min-h-screen flex-col items-center justify-center p-24">

      <h1 className="text-3xl font-bold underline mb-5">Zipher.lk</h1>

      {user ? (

        <UserButton />

      ) : (


        <Link href="/auth/sign-in">

          <Button>Sign In</Button>

        </Link>

      )}

    </div>

  );

}
