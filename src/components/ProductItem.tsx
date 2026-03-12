import { Link } from "react-router-dom"
import type { IProductCard } from "../types/product"

interface IProductItem {
    product: IProductCard
}

export const ProductItem = ({ product }: IProductItem) => {
    const { description, price, title, thumbnail, rating, id } = product

    return (
        <li className="group relative list-none">
            <Link to={`/products/${id}`} className="block overflow-hidden rounded-xl bg-white transition-all duration-300 hover:shadow-xl">
                <div className="relative overflow-hidden aspect-3/4">
                    <img
                        src={thumbnail}
                        alt={title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-xs font-semibold backdrop-blur-sm shadow-sm">
                        <span className="text-yellow-500">★</span>
                        <span>{rating}</span>
                    </div>
                </div>

                <div className="p-4">
                    <div className="flex justify-between items-start gap-4">
                        <div className="space-y-1">
                            <h3 className="text-base font-medium text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
                                {title}
                            </h3>
                            <p className="text-xs leading-relaxed text-gray-500 line-clamp-2">
                                {description}
                            </p>
                        </div>
                        <p className="text-lg font-bold text-gray-900">${price}</p>
                    </div>

                    
                </div>
            </Link>
        </li>
    )
}