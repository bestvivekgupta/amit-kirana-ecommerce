import { useEffect, useState } from "react";
import API from "../../services/api";


const Customers = () => {


    const [customers, setCustomers] = useState([]);

    const [loading, setLoading] = useState(true);



    useEffect(() => {

        fetchCustomers();

    }, []);




    const fetchCustomers = async () => {


        try {


            const res = await API.get(
                "/users/customers"
            );


            setCustomers(
                res.data.data || []
            );


        } catch (error) {


            console.log(error);


        } finally {


            setLoading(false);


        }


    };




    return (

        <div>


            <h1 className="text-3xl font-bold mb-8">
                Customers
            </h1>



            <div className="bg-white rounded-2xl shadow overflow-hidden">



                {
                    loading ? (

                        <div className="p-8 text-center">
                            Loading...
                        </div>


                    ) : customers.length === 0 ? (


                        <div className="p-8 text-center">
                            No Customers Found
                        </div>


                    ) : (


                        <div className="overflow-x-auto">


                            <table className="w-full">


                                <thead className="bg-gray-100">


                                    <tr>


                                        <th className="p-4 text-left">
                                            Name
                                        </th>


                                        <th className="p-4 text-left">
                                            Mobile
                                        </th>


                                        <th className="p-4 text-left">
                                            City
                                        </th>


                                        <th className="p-4 text-left">
                                            Joined
                                        </th>


                                    </tr>


                                </thead>



                                <tbody>


                                    {
                                        customers.map((customer)=>(


                                            <tr
                                                key={customer._id}
                                                className="border-t"
                                            >


                                                <td className="p-4">
                                                    {customer.name}
                                                </td>


                                                <td className="p-4">
                                                    {customer.mobile}
                                                </td>


                                                <td className="p-4">
                                                    {customer.city || "-"}
                                                </td>


                                                <td className="p-4">
                                                    {
                                                        new Date(
                                                            customer.createdAt
                                                        ).toLocaleDateString()
                                                    }
                                                </td>


                                            </tr>


                                        ))
                                    }


                                </tbody>



                            </table>


                        </div>


                    )
                }



            </div>


        </div>

    );


};


export default Customers;