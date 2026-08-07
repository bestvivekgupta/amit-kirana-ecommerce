import {
  FiShoppingBag,
  FiList,
  FiShoppingCart,
  FiUsers,
} from "react-icons/fi";

const cards = [
  {
    title: "Total Products",
    value: "0",
    icon: <FiShoppingBag size={26} />,
    color: "bg-green-600",
  },
  {
    title: "Categories",
    value: "0",
    icon: <FiList size={26} />,
    color: "bg-blue-600",
  },
  {
    title: "Orders",
    value: "0",
    icon: <FiShoppingCart size={26} />,
    color: "bg-orange-500",
  },
  {
    title: "Customers",
    value: "0",
    icon: <FiUsers size={26} />,
    color: "bg-purple-600",
  },
];

const Dashboard = () => {
  return (
    <div>

      <h1 className="text-3xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        {cards.map((card) => (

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

            <div
              className={`${card.color} text-white p-4 rounded-xl`}
            >
              {card.icon}
            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default Dashboard;