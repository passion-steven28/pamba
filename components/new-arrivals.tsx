import React from 'react'
import ProductCard from './shared/product-card'

export default function NewArrivals() {
    return (
        <section className='grid grid-cols-3 gap-4'>
            <ProductCard
                image='/images/image-1.png'
                title='Product 1'
                price={100}
                description='Product 1 description'
                category='Category 1'
                brand='Brand 1'
                rating={5}
            />
            <ProductCard
                image='/images/image-2.png'
                title='Product 2'
                price={200}
                description='Product 2 description'
                category='Category 2'
                brand='Brand 2'
                rating={4}
            />
            <ProductCard
                image='/images/image-3.png'
                title='Product 3'
                price={300}
                description='Product 3 description'
                category='Category 3'
                brand='Brand 3'
                rating={3}
            />
        </section>
    )
}