import React, { ReactNode } from 'react'

interface MainProps {
    children?: ReactNode
}
export const Main = ({ children }: MainProps) => {
    return (

        <main className="mb-5">
            {children}
        </main>
    )
}