import { useEffect, useState } from "react";
import {
  FiShoppingBag,
  FiList,
  FiShoppingCart,
  FiUsers,
} from "react-icons/fi";

import API from "../../services/api";


const Dashboard = () => {


  const [stats, setStats] = useState({

    products: 0,
    categories: 0,
    orders: 0,
    customers: 0

  });



  useEffect(() => {

    fetchStats();

  }, []);




  const fetchStats = async () => {

    try {


      const [
        products,
        categories,
        orders,
        customers
      ] = await Promise.all([


        API.get("/products"),

        API.get("/categories"),

        API.get("/orders"),

        API.get("/users/customers")


      ]);



      setStats({

        products:
          products.data.count || products.data.data.length,


        categories:
          categories.data.count || categories.data.data.length,


        orders:
          orders.data.count || orders.data.data.length,


        customers:
          customers.data.count || customers.data.data.length


      });



    } catch (error) {


      console.log(error);


    }


  };





  const cards = [


    {
      title: "Total Products",
      value: stats.products,
      icon: <FiShoppingBag size={28} />,
      color: "bg-green-600"
    },


    {
      title: "Categories",
      value: stats.categories,
      icon: <FiList size={28} />,
      color: "bg-blue-600"
    },


    {
      title: "Orders",
      value: stats.orders,
      icon: <FiShoppingCart size={28} />,
      color: "bg-orange-500"
    },


    {
      title: "Customers",
      value: stats.customers,
      icon: <FiUsers size={28} />,
      color: "bg-purple-600"
    },


  ];




  return (

    <div>


      <h1 className="text-3xl font-bold mb-8">
        Dashboard
      </h1>




      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">


        {
          cards.map((card) => (


            <div
              key={card.title}
              className="bg-white rounded-2xl shadow p-6 flex items-center justify-between"
            >


              <div>

                <p className="text-gray-500 text-sm">

                  {card.title}

                </p>


                <h2 className="text-3xl font-bold mt-2">

                  {card.value}

                </h2>


              </div>




             


            </div>


          ))
        }



      </div>



    </div>

  );


};


export default Dashboard;