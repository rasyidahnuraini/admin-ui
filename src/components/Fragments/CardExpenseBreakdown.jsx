
import React from "react";
import Card from "../Elements/Card";
import Icon from "../Elements/Icon";

function CardExpenseBreakdown(props) {
  const { data } = props;

  return (
    <>
      <Card
        title="Expenses Breakdown"
        desc={
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-5">
            {data.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 min-w-0"
              >
                {/* Category Icon */}
                <div className="bg-special-bg text-gray-02 w-14 h-[68px] rounded-lg flex items-center justify-center shrink-0">
                  {item.icon}
                </div>

                {/* Category Information */}
                <div className="min-w-0 flex-1">
                  <span className="text-gray-02 text-sm whitespace-nowrap">
                    {item.category}
                  </span>

                  <div className="font-bold text-lg">
                    ${item.amount}
                  </div>

                  <div className="flex items-center gap-1">
                    <span className="text-gray-02 text-sm">
                      {item.percentage}%*
                    </span>
                    {item.arrow}
                  </div>
                </div>

                {/* Arrow */}
                <div className="shrink-0 text-gray-02">
                  <Icon.ArrowRight />
                </div>
              </div>
            ))}
          </div>
        }
      />
    </>
  );
}

export default CardExpenseBreakdown;
