import styled from "styled-components";
import Header from "./components/Header";
import Chart from "./components/Chat/Chart";

const AppContainerStyle = styled.main`
  width: 90vw;
  max-width: 400px;
`;

function App() {
  return (
    <AppContainerStyle>
      <Header />
      <Chart />
    </AppContainerStyle>
  );
}

export default App;
