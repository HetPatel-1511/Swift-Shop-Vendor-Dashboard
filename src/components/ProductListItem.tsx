const ProductListItem = ({
    name,
    price,
    category,
    quantity
}: {
    name: string,
    price: number,
    category: string,
    quantity: number
}) => {
    return (
        <div className="max-w-sm rounded overflow-hidden shadow-lg bg-gray-700">
            <div className="px-6 pt-4">
                <div className="font-bold text-xl mb-2 text-white">
                    {name}
                    {price >= 500 ? <span className="inline-block bg-green-400 rounded-full px-3 py-1 text-xs font-semibold text-white ml-2 mb-2">
                        #premium
                    </span> : <></>}
                </div>
                <p className="text-white text-base">
                    Price: {price}
                </p>
            </div>
            <div className="px-6">
                <span className="inline-block text-sm font-semibold text-white mr-2 mb-2">
                    Quantity: {quantity}
                </span>
            </div>
            <div className="px-6">
                {category ? <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
                    #{category}
                </span> : <></>}
            </div>
        </div>
    )
}

export default ProductListItem
