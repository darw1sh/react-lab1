const Btn = ({btnName,title,price}) => {


const HandleClick = () => {
alert(`Button Clicked! ${title} - $${price}`);
}
    return <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={HandleClick}> {btnName} </button>
}

export default Btn;