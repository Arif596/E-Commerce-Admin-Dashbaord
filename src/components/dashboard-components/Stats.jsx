import React, { useEffect, useState } from "react";
import { formatNumber } from "../../lib/helper";
import { useSelector } from "react-redux";
import { TrendingUp, TrendingDown, Users, DollarSign, BarChart3 } from "lucide-react";

const Stats = () => {
  const [revnueChange, setRevenueChange] = useState("");
  const [isPositive, setIsPositive] = useState(true);

  const {
    totaluserCount,
    totalRevinueAllTime,
    todayRevinueResult,
    yesterdayRevinueResult,
  } = useSelector((state) => state.admin);

  useEffect(() => {
    let change =
      yesterdayRevinueResult === 0 && todayRevinueResult === 0
        ? 0
        : yesterdayRevinueResult === 0
        ? 100
        : ((todayRevinueResult - yesterdayRevinueResult) / yesterdayRevinueResult) * 100;

    setIsPositive(change >= 0);
    const revenueChangeTax = `${change >= 0 ? "+" : ""}${change.toFixed(2)}% from Yesterday`;
    setRevenueChange(revenueChangeTax);
  }, [todayRevinueResult, yesterdayRevinueResult]);

  const stats = [
    {
      title: "Today's Revenue",
      value: formatNumber(todayRevinueResult),
      change: revnueChange,
      icon: DollarSign,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      accent: "from-blue-500 to-indigo-500",
    },
    {
      title: "Total Users",
      value: totaluserCount || 0,
      change: null,
      icon: Users,
      iconBg: "bg-violet-100",
      iconColor: "text-violet-600",
      accent: "from-violet-500 to-purple-500",
    },
    {
      title: "All Time Revenue",
      value: formatNumber(totalRevinueAllTime),
      change: null,
      icon: BarChart3,
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
      accent: "from-emerald-500 to-teal-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
          >
            {/* Top accent bar */}
            <div className={`h-1 w-full bg-gradient-to-r ${stat.accent}`} />

            <div className="p-5">
              {/* Icon + Title */}
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <div className={`${stat.iconBg} p-2 rounded-xl`}>
                  <Icon className={`w-4 h-4 ${stat.iconColor}`} />
                </div>
              </div>

              {/* Value */}
              <p className="text-3xl font-bold text-gray-900 tracking-tight">
                {stat.value}
              </p>

              {/* Change badge */}
              {stat.change ? (
                <div className={`flex items-center gap-1.5 mt-3 ${isPositive ? "text-green-600" : "text-red-500"}`}>
                  {isPositive ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  <span className="text-sm font-medium">{stat.change}</span>
                </div>
              ) : (
                <div className="mt-3 h-5" /> 
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Stats;