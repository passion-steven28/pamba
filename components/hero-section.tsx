import { Card } from './ui/card'
import Image from 'next/image'
import { Button } from './ui/button'

export default function HeroSection() {
    return (
        <section className='flex flex-row items-center justify-between gap-4 h-[70vh] w-full px-4'>
            <Card className='relative w-1/5 h-full overflow-hidden'>
                <Image src='/images/image-1.png' alt='Hero Section' fill className='object-cover' />
            </Card>
            <Card className='relative flex-1 w-1/2 h-full overflow-hidden bg-cover bg-top' style={{ backgroundImage: "url('/images/image-3.png')" }}>
                <div className='absolute inset-0 bg-black/50'>
                    <div className='flex flex-col items-start justify-end space-y-2 h-full w-1/2 p-4'>
                        <h1 className='text-4xl font-bold text-white'>
                            We are the best in the Fashion industry
                        </h1>
                        <p className='text-white'>
                            We are the best in the Fashion industry
                        </p>
                        <Button variant='outline'>
                            Shop Now
                        </Button>
                    </div>
                </div>
            </Card>
            <Card className='relative w-1/5 h-full overflow-hidden'>
                <Image src='/images/image-2.png' alt='Hero Section' fill className='object-cover' />
            </Card>
        </section>
    )
}