import React from 'react'
import { Card, CardFooter } from '../ui/card'
import Image from 'next/image'
import { Separator } from '../ui/separator'
import { Button } from '../ui/button'
import { ShoppingCartIcon } from 'lucide-react'

type Props = {
    image: string
    title: string
    price: number
    description: string
    category: string
    brand: string
    rating: number
}

function ProductCard({ image, title, price, description, category, brand, rating }: Props) {
    return (
        <Card className='flex flex-col h-[500px] p-0 overflow-hidden gap-0'>
            <div className='relative size-full overflow-hidden'>
                <Image src={image} alt={title} fill className='object-cover' />
            </div>
            <Separator />
            <CardFooter className='flex flex-row items-center justify-between'>
                <div className='flex flex-col'>
                    <h3 className='text-lg font-bold'>{title}</h3>
                    <p className='text-sm text-gray-500'>Tsh {price}</p>
                </div>
                <Button variant='outline' className='w-10 h-10'>
                    <ShoppingCartIcon className='w-4 h-4' />
                </Button>
            </CardFooter>
        </Card>
    )
}

export default ProductCard