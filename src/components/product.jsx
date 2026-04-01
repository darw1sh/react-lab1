import Btn from "./Btn";
const Product = ({title,price,image}) => {



    return (
        <div className="bg-gray-100 p-6 rounded-lg shadow-md">
            <img src={image} alt={title} className="w-32 h-32 object-cover mb-4" />
            <h2 className="text-lg font-semibold mb-2">{title}</h2>
            <p className="text-gray-600 mb-4">${price}</p>
            <Btn btnName="Log Data" title={title} price={price} />
        </div>
    )
}

export default Product;