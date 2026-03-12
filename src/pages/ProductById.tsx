import { useParams } from "react-router-dom"
import { Container } from "../components/Container"
import { useState, useEffect } from 'react'
import { SERVER_URL } from "../const/basic"
import type { IProduct } from "../types/product"
export const ProductById = () => {

    const [product, setProduct] = useState<IProduct | null>()
    const [isLoading, setIsLoading] = useState(false)
    const { id } = useParams()
    console.log(id, 'fvfvfvfv')
    useEffect(() => {
        if (!id) return
        setIsLoading(true)
        fetch(`${SERVER_URL}/${id}`)
            .then(res => res.json()).then(data => setProduct(data)).finally(() => setIsLoading(false))
    }, [id])
    console.log(product)
    if (isLoading) return <div>Loading...</div>
    if(!product) return <div>Product not found...</div>
    return (
        <section className="py-24">
            <Container>
                <div className="grid grid-cols-2 gap-12">

                    {/* Images */}
                    <div>
                        <img
                            src={product.thumbnail}
                            alt={product.title}
                            className="w-full max-h-64 rounded-xl"
                        />

                        <div className="flex gap-3 mt-4">
                            {product.images.map(img => (
                                <img
                                    key={img}
                                    src={img}
                                    className="w-20 h-20 object-cover rounded-lg"
                                />
                            ))}
                        </div>
                    </div>

                    {/* Info */}
                    <div className="flex flex-col gap-4">

                        <h1 className="text-3xl font-bold">
                            {product.title}
                        </h1>

                        <p className="text-gray-500">
                            {product.brand}
                        </p>

                        <p className="text-yellow-500">
                            Rating: {product.rating}
                        </p>

                        <p className="text-2xl font-semibold">
                            ${product.price}
                        </p>

                        <p>
                            {product.description}
                        </p>

                        <p>
                            Stock: {product.stock}
                        </p>

                        <button className="bg-black text-white px-6 py-3 rounded-xl w-fit">
                            Add to cart
                        </button>

                    </div>

                </div>

                {/* Reviews */}

                <div className="mt-16">

                    <h2 className="text-2xl font-bold mb-6">
                        Reviews
                    </h2>

                    <div className="grid grid-cols-3 gap-6">

                        {product.reviews.map((review, index) => (
                            <div
                                key={index}
                                className="border p-4 rounded-xl"
                            >
                                <p className="font-semibold">
                                    {review.reviewerName}
                                </p>

                                <p className="text-yellow-500">
                                    Rating: {review.rating}
                                </p>

                                <p>
                                    {review.comment}
                                </p>

                                <p className="text-sm text-gray-400">
                                    {new Date(review.date).toLocaleDateString()}
                                </p>
                            </div>
                        ))}

                    </div>

                </div>
            </Container>
        </section>
    )
}