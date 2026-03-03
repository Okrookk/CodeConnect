import React from "react";
import styled from "styled-components";
import Card from "../components/InfoCard";

const MainPage: React.FC = () => {
  return (
    <AppContainer>
      <MainSection>
        <h1>Welcome to CodeConnect</h1>
        <ContentWrapper>
          <CardWrapper>
            <Card />
          </CardWrapper>
          <TextWrapper>
            <p>
              Find your perfect coding partner! CodeConnect helps developers
              connect based on their skills, interests, and collaboration goals.
            </p>
            <p>
              Start collaborating today and turn your ideas into reality with
              the power of teamwork.
            </p>
          </TextWrapper>
        </ContentWrapper>
      </MainSection>
    </AppContainer>
  );
};

export default MainPage;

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

const CardWrapper = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
`;

const TextWrapper = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1rem;

  p {
    max-width: 500px;
    font-family: "Sora", sans-serif;
    font-size: 1.2rem;
    color: #555;
    line-height: 1.6;
  }
`;
