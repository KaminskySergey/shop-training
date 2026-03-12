import { Container } from "../components/Container"
import { useState, useEffect } from 'react'
import { SERVER_URL } from "../const/basic"
import { cn } from "../utils/utils"
import type { ICAtegory } from "../types/category"
import type { IProducts } from "../types/product"
import { ProductItem } from "../components/ProductItem"
import Pagination from "../components/Pagination"
import { SearchBar } from "../components/SearchBar"
export const ProductsPage = () => {
    const [categories, setCategories] = useState<ICAtegory[]>([])
    const [activeCategory, setActiveCategory] = useState<string | null>(null)
    const [currentPage, setCurrentPage] = useState(1)
    const [searchQuery, setSearchQuery] = useState('');
    const [products, setProducts] = useState<IProducts>({
        products: [],
        total: 0,
        skip: 0,
        limit: 20,
    })

    const [isLoadingCategories, setIsLoadingCategories] = useState(true)
    const [isLoadingProducts, setIsLoadingProducts] = useState(true)
    console.log(products)
    useEffect(() => {
        const getCategories = async () => {
            setIsLoadingCategories(true)
            try {
                const response = await fetch(`${SERVER_URL}/categories`)
                const data = await response.json()
                setCategories(data)
            } catch (error) {
                console.error(error)
            } finally {
                setIsLoadingCategories(false)
            }
        }
        getCategories()
    }, [])

    useEffect(() => {
        const getProducts = async () => {
            setIsLoadingProducts(true)
            try {
                const skip = (currentPage - 1) * products.limit
                let url = ""
                if (searchQuery) {
                    url = `/search?q=${encodeURIComponent(searchQuery)}&limit=${products.limit}&skip=${skip}`
                } else if (activeCategory) {
                    url = `/category/${activeCategory}?limit=${products.limit}&skip=${skip}`
                } else {
                    url = `?limit=${products.limit}&skip=${skip}`
                }

                const response = await fetch(`${SERVER_URL}${url}`)
                const data = await response.json()
                setProducts(data)
            } catch (error) {
                console.error(error)
            } finally {
                setIsLoadingProducts(false)
            }
        }
        getProducts()
    }, [activeCategory, currentPage, searchQuery])

    const handleCategory = (slug: string) => {
        setCurrentPage(1)
        setSearchQuery('')
        setActiveCategory(slug)
    }
    return (
        <section className="py-24">
            <Container>
                <div className="mb-6 flex justify-between items-center">
                    <h2 className="text-xl font-bold">Products</h2>
                    <SearchBar value={searchQuery} onChange={setSearchQuery} />
                </div>
            </Container>
            <Container className="flex gap-6">
                <aside className="w-1/6 bg-white shadow-xl/20 rounded-lg p-4 self-start">
                    {isLoadingCategories ? (
                        <ul className="flex flex-col gap-2">
                            {[...Array(6)].map((_, i) => (
                                <li key={i} className="h-6 bg-gray-200 rounded animate-pulse" />
                            ))}
                        </ul>
                    ) : (
                        <ul className="flex flex-col">
                            {categories.map((el) => {
                                const isActive = el.slug === activeCategory
                                return (
                                    <li key={el.slug}>
                                        <button
                                            onClick={() => handleCategory(el.slug)}
                                            className={cn(
                                                "py-3 cursor-pointer px-4 w-full text-left",
                                                { "bg-blue-400 text-white": isActive }
                                            )}
                                            type="button"
                                        >
                                            {el.name}
                                        </button>
                                    </li>
                                )
                            })}
                        </ul>
                    )}
                </aside>

                <div className="flex-1 flex flex-col gap-5">
                    <div className="bg-white rounded-lg p-6 shadow-md">
                        {isLoadingProducts ? (
                            <ul className="grid grid-cols-4 gap-4">
                                {[...Array(products.limit)].map((_, i) => (
                                    <li
                                        key={i}
                                        className="h-64 bg-gray-200 rounded-lg animate-pulse"
                                    />
                                ))}
                            </ul>
                        ) : (
                            <ul className="grid grid-cols-4 gap-4">
                                {products.products.map((el) => (
                                    <ProductItem key={el.id} product={el} />
                                ))}
                            </ul>
                        )}
                    </div>

                    {!isLoadingProducts && products.products.length !== 0 && (
                        <Pagination
                            currentPage={currentPage}
                            totalItems={products.total}
                            itemsPerPage={products.limit}
                            onPageChange={(page) => setCurrentPage(page)}
                        />
                    )}
                </div>
            </Container>
        </section>
    )
}