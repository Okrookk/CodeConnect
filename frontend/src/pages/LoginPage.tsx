import React from "react";
import styled from "styled-components";
import LoginCard from "../components/LoginCard";

const LoginPage: React.FC = () => {
  return (
    <AppContainer>
      <MainSection>
        <ContentWrapper>
          <CardWrapper>
            <LoginCard />
          </CardWrapper>
        </ContentWrapper>
      </MainSection>
    </AppContainer>
  );
};

export default LoginPage;

const AppContainer = styled.div`
  font-family: "Inter", sans-serif;
`;

const MainSection = styled.section`
  text-align: center;
  padding: 2rem;

  h1 {
    font-size: 2.5rem;
    margin-bottom: 2rem;
    font-family: "Sora", sans-serif;
  }
`;

const CardWrapper = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
`;

const ContentWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 3rem;
  max-width: 1200px;
  margin: 0 auto;
  text-align: left;

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
`;
