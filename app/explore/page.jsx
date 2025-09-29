"use server"
import { auth } from '@/auth'
import { redirect } from 'next/navigation'
import React from 'react'
import Explore from './explore'

const page = async () => {
    const session = await auth()
    if (!session) {
        redirect("/auth/signin")
    }
    return (
        <main className='min-h-dvh'>
           <Explore session={session}/>
           <div className='flex items-center gap-3'>
            <img src={session.user.image} alt={session?.user?.name. slice(0, 1). toLocaleUpperCase()} />
            <h1>{session?.user?.name}</h1>
            <p>{session?.user?.name}</p>
           </div>
        </main>
    )
}

export default page
