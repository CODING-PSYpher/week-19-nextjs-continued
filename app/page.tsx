import Link from "next/link";

export default function Home() {
  return (
    <div className="flex text-lg w-screen h-screen items-center justify-center">
      <div>
        TODO APPLICATION

      </div>
      <div>
        <Link className="border m-2 text-md" href="/signup" >Sign up</Link>
        <Link className="border m-2 text-md" href="/signin" >Sign in</Link>
      </div>
    </div>
    

  );
}
