import styled from "styled-components";

const HEaderStyle = styled.header`
  background-color: var(--col-orange);
  padding: 2rem;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const LeftSideStyle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  color: white;
`;

const TitleStyle = styled.span`
  font-size: 16px;
`;

const BalanceStyle = styled.span`
  font-size: 26px;
  font-weight: 700;
`;

const RightSideStle = styled.div`
  img {
    width: 65px;
    object-fit: cover;
  }
`;

const Header = () => {
  return (
    <HEaderStyle>
      <LeftSideStyle>
        <TitleStyle>My balance</TitleStyle>
        <BalanceStyle>$921.48</BalanceStyle>
      </LeftSideStyle>

      <RightSideStle>
        <img src="/images/logo.svg" />
      </RightSideStle>
    </HEaderStyle>
  );
};

export default Header;
