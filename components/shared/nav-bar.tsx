import React from 'react'
import { Card } from '../ui/card'
import { Button } from '../ui/button'
import { ShoppingCartIcon } from 'lucide-react'

export default function NavBar() {
    return (
        <nav className='flex justify-between items-center p-4 gap-4'>
            <Card className='flex flex-col gap-2 p-4'>
                <Button variant='outline'>
                    Categories & search
                </Button>
            </Card>

            <Card className='flex-1 flex flex-row items-center justify-evenly gap-2'>
                <Button>
                    4HIM
                </Button>

                <h1 className='text-2xl font-bold uppercase tracking-wider'>
                    pamba - store
                </h1>

                <Button>
                    4HER
                </Button>
            </Card>

            <Card className='flex flex-row items-center justify-center gap-2 p-4'>
                <Button variant='outline'>  
                    Cart <ShoppingCartIcon className='w-4 h-4' />
                </Button>
            </Card>
        </nav>
    )
}