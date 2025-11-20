import styled from "styled-components";

export const ChartStyle = styled.div`
  background-color: white;
  padding: 2rem;
  border-radius: 12px;
  margin-top: 2rem;
`;

export const HeadingStyle = styled.h2`
  font-size: 24px;
`;

export const ChartWrapperStyle = styled.div`
  margin-top: 2rem;
  padding-block: 3rem;
  border-bottom: 2px solid var(--col-light);
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 1.2rem;
  height: 200px;
  width: 100%;
`;

export const BarWrapperStyle = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: end;
  gap: 1rem;
`;

export const ToolTip = styled.span`
  position: absolute;
  background-color: var(--col-brown);
  color: var(--col-light);
  font-size: 14px;
  padding: 0.5rem;
  border-radius: 5px;
  top: -35px;
  left: 50%;
  transform: translateX(-50%);
  display: none;
  transition: all 0.5s;
`;

export const BarStyle = styled.div<BarStyleProps>`
  position: relative;
  height: ${(props) => props.width * 100}%;
  width: 100%;
  background-color: ${(props) =>
    props.$isToday ? "hsl(186, 34%, 65%)" : "hsl(10, 79%, 65%)"};

  border-radius: 5px;
  cursor: pointer;
  transition: all 0.5s;
  &:hover {
    filter: brightness(120%);
  }

  &:hover ${ToolTip} {
    display: block;
  }
`;

export const LabelStyle = styled.span`
  font-size: 14px;
  color: var(--col-lightbrown);
`;

export const SummaryWrapperStyle = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 2rem;

  & div.right-side {
    display: flex;
    flex-direction: column;
    align-items: end;
  }
`;

export const TotalAmountStyle = styled.p`
  font-size: 36px;
  font-weight: 600;
`;

interface BarStyleProps {
  $isToday: boolean;
  width: number;
}
