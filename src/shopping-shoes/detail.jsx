export default function Detail(props) {
    const {detailShoes} =props;

    return (
        <div className="container mx-auto mt-5">
            <h1>* Thông tin sản phẩm</h1>
            <div className="grid grid-cols-2">
                <div>
                    <img className="rounded-t-lg" src={detailShoes?.image} alt="" />
                </div>

                <div className="relative overflow-x-auto">
                    <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                        <tbody>
                        <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                            <th
                                scope="row"
                                className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                            >
                                Tên Sản phẩm:
                            </th>
                            <td className="px-6 py-4">{detailShoes?.name}</td>
                        </tr>
                        <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                            <th
                                scope="row"
                                className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                            >
                                Giá:
                            </th>
                            <td className="px-6 py-4">{detailShoes?.price}</td>
                        </tr>
                        <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                            <th
                                scope="row"
                                className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                            >
                                Ghi chú
                            </th>
                            <td className="px-6 py-4">{detailShoes?.description}</td>
                        </tr>
                        <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                            <th
                                scope="row"
                                className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                            >
                                Số lượng còn lại:
                            </th>
                            <td className="px-6 py-4">{detailShoes?.quantity}</td>
                        </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}