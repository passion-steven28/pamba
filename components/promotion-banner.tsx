import React from 'react'
import { Card } from './ui/card'
import { Button } from './ui/button'

function PromotionBanner() {
    return (
        <section className='h-[50vh] w-full px-4 font-anek-devanagari'>
            <Card className='relative size-full overflow-hidden flex flex-col items-center justify-center'>
                <h2 className='text-4xl font-bold'>
                    Save 50% on all products
                </h2>
                <p className='text-lg text-gray-500'>
                    Limited time offer
                </p>
                <Button variant='outline'>
                    Shop Now
                </Button>
            </Card>
        </section>
    )
}

export default PromotionBanner