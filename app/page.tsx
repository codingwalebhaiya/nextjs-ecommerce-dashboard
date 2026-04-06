"use client"

//import { redirect } from "next/navigation";

import { Button } from "@/components/ui/button";
import Link from "next/link";

const DashboardPage = () => {
  const isLoggedIn = true; // later from auth

  return (
    <div className="flex h-screen items-center justify-center">

      <div className="flex flex-col" >
        <h1 className="text-2xl font-bold">
          Welcome to Admin Dashboard
        </h1>

        {isLoggedIn ?
          <Button  >
            <Link href={"/dashboard"}  > Know your business</Link>
          </Button> :
          <Button>
            <Link href={"/login"} >Login</Link>
          </Button>
        }

      </div>
    </div>
  )
}

export default DashboardPage;