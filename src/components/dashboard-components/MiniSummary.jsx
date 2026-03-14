import React from "react";
import {
  Wallet,
  PackageCheck,
  TrendingUp,
  AlertTriangle,
  BarChart4,
  UserPlus,
} from "lucide-react";
import { useSelector } from "react-redux";

const MiniSummary = () => {
  const {
    lowStockProducts,
    orderStatusCounts,
    newUserThisMonth,
    revenueGrowth,
    topProducts,
    currentMonthSale,
  } = useSelector((state) => state.admin);
  let totalOrders = 0;
  totalOrders = Object.values(orderStatusCounts).reduce(
    (acc, count) => acc + count,0
  );
  const summary = [
    {
      text: "Total Sales this Month",
      subText: `This Month's Sales:PKR ${currentMonthSale * 283}`,
      icon: <Wallet className="text-green-600" />,
    },
    {
      text: "Total Order Placed",
      subText: `Total order placed:${totalOrders}`,
      icon: <PackageCheck className="text-blue-600" />,
    },
    {
      text: "Top Selling Products",
      subText: `Best Seller:${topProducts[0]?.name}(${topProducts[0]?.total_sold} sold)`,
      icon: <TrendingUp className="text-emerald-600" />,
    },
    {
      text: "Low Stock Product",
      subText: `${lowStockProducts} Products running low on stock`,
      icon: <AlertTriangle className="text-red-600" />,
    },
    {
      text: "Revenue Growth Rates",
      subText: `Revenue ${revenueGrowth.includes("+") ? "Up" : "Down"} by ${revenueGrowth} Compare to Last Month`,
      icon: <BarChart4 className="text-purple-600" />,
    },
    {
      text: "New Customer this Month",
      subText: `New Customer Joined ${newUserThisMonth}`,
      icon: <UserPlus className="text-yellow-600" />,
    },
  ];
  return (
    <>
      <div className="bg-white rounded-xl p-6 shadow-md">
        <h2 className="font-semibold text-lg mb-2">Summary</h2>
        <p className="text-sm text-gray-500 mb-4">
          Summary of key matrics for the current Month
        </p>
        <div className="space-y-4">
          {summary.map((item, index) => (
            <div key={index} className="flex items-center space-x-3">
              {item.icon}
              <div>
                <p className="text-sm">{item.text}</p>
                <p className="text-sm text-gray-500">{item.subText}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default MiniSummary;
