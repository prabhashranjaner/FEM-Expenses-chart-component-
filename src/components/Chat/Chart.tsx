import data from "../../../data.json";
import {
  BarStyle,
  BarWrapperStyle,
  ChartStyle,
  ChartWrapperStyle,
  HeadingStyle,
  LabelStyle,
  SummaryWrapperStyle,
  ToolTip,
  TotalAmountStyle,
} from "./Chat.style";

//! function to get the highest amount spend
function getHightestAmount() {
  let value = 0;
  data.map((item) => {
    value = Math.max(value, item.amount);
  });

  return value;
}
const Chart = () => {
  const day = new Date()
    .toLocaleString("default", { weekday: "short" })
    .toLowerCase();

  const maxAmountSpend = getHightestAmount();

  return (
    <ChartStyle>
      <HeadingStyle>Spending - Last 7 days</HeadingStyle>
      <ChartWrapperStyle>
        {data.map((item) => (
          <BarWrapperStyle key={item.day}>
            <BarStyle
              $isToday={day === item.day}
              width={item.amount / maxAmountSpend}
            >
              <ToolTip>${item.amount}</ToolTip>
            </BarStyle>
            <LabelStyle>{item.day}</LabelStyle>
          </BarWrapperStyle>
        ))}
      </ChartWrapperStyle>

      <SummaryWrapperStyle>
        <div>
          <LabelStyle>Total this month</LabelStyle>
          <TotalAmountStyle>$478.33</TotalAmountStyle>
        </div>

        <div className="right-side">
          <LabelStyle style={{ color: "hsl(25, 47%, 15%)" }}>
            <b>+2.4%</b>
          </LabelStyle>
          <LabelStyle>from last month</LabelStyle>
        </div>
      </SummaryWrapperStyle>
    </ChartStyle>
  );
};

export default Chart;
