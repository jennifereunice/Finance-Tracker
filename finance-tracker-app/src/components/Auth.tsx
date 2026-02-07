// import React from 'react'
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/clerk-react";
export  const  Auth=()=>{
return(
    <>
     
<header>
<SignedOut>
<div className="auth-btns">
      <SignUpButton mode="modal" />
      <SignInButton mode="modal" />
    </div>
   
</SignedOut>
<SignedIn>
  <UserButton />
</SignedIn>
</header>
</>
)
}