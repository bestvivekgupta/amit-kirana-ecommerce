const OrderStatus = ({ status }) => {


    const statusData = {


        Pending: {

            color: "bg-yellow-100 text-yellow-700",

            icon: "🟡",

            message: "Order is pending"

        },


        Confirmed: {

            color: "bg-blue-100 text-blue-700",

            icon: "🔵",

            message: "Order confirmed"

        },


        Shipped: {

            color: "bg-purple-100 text-purple-700",

            icon: "🟣",

            message: "Order is shipped"

        },


        Delivered: {

            color: "bg-green-100 text-green-700",

            icon: "🟢",

            message: "Delivered successfully"

        },


        Cancelled: {

            color: "bg-red-100 text-red-700",

            icon: "🔴",

            message: "Order cancelled"

        }


    };



    return (

        <div>


            <span
                className={`px-3 py-1 rounded-full font-semibold text-sm ${statusData[status].color}`}
            >

                {statusData[status].icon} {status}

            </span>



            <p className="text-sm text-gray-500 mt-2">

                {statusData[status].message}

            </p>



        </div>

    );


};


export default OrderStatus;