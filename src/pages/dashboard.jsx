
import React from "react";
import MainLayout from "../components/Layouts/MainLayout";
import CardBalance from "../components/Fragments/CardBalance";
import CardGoal from "../components/Fragments/CardGoal";
import CardUpcomingBill from "../components/Fragments/CardUpcomingBill";
import CardRecentTransaction from "../components/Fragments/CardRecentTransaction";
import CardStatistic from "../components/Fragments/CardStatistic";
import CardExpenseBreakdown from "../components/Fragments/CardExpenseBreakdown";

import {
  transactions,
  bills,
  expensesBreakdowns,
  balances,
  goals,
  expensesStatistics
} from "../data";

function Dashboard() {
  return (
    <MainLayout>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-6">

        {/* Total Balance */}
        <div className="min-w-0 md:col-span-1 xl:col-span-4">
          <CardBalance data={balances} />
        </div>

        {/* Goals */}
        <div className="min-w-0 md:col-span-1 xl:col-span-4">
          <CardGoal data={goals} />
        </div>

        {/* Upcoming Bill */}
        <div className="min-w-0 md:col-span-2 xl:col-span-4">
          <CardUpcomingBill data={bills} />
        </div>

        {/* Recent Transactions */}
        <div className="min-w-0 md:col-span-1 xl:col-span-4 xl:row-span-2">
          <CardRecentTransaction data={transactions} />
        </div>

        {/* Statistics */}
        <div className="min-w-0 md:col-span-1 xl:col-span-8">
          <CardStatistic data={expensesStatistics} />
        </div>

        {/* Expenses Breakdown */}
        <div className="min-w-0 md:col-span-1 xl:col-span-8">
          <CardExpenseBreakdown data={expensesBreakdowns} />
        </div>

      </div>
    </MainLayout>
  );
}

export default Dashboard;
