import React from "react";
import styled from "styled-components";

const AboutPage: React.FC = () => {
  return (
    <AppContainer>
      <MainSection>
        <h1>About CodeConnect</h1>
        <AboutContent>
          <p>
            CodeConnect is a platform built for developers who want to learn,
            build, and grow together. Whether you’re looking for a coding
            partner, a study buddy, or a full team to collaborate with,
            CodeConnect makes it easy to connect with like-minded programmers.
          </p>

          <ul>
            <li>Match with other developers based on skills and interests</li>
            <li>Work on real-world projects together</li>
            <li>Study and share knowledge</li>
            <li>Chat in real-time and exchange ideas</li>
          </ul>

          <p>
            Our mission is to create a space where collaboration and learning
            thrive, helping coders turn ideas into reality.
          </p>
        </AboutContent>
      </MainSection>
    </AppContainer>
  );
};

export default AboutPage;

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

const AboutContent = styled.div`
  max-width: 700px;
  margin: 0 auto;
  text-align: left;
  font-family: "Sora", sans-serif;

  p {
    font-size: 1.2rem;
    line-height: 1.6;
    margin-bottom: 1.5rem;
  }

  ul {
    margin: 1rem 0 2rem 1.5rem;
    padding: 0;
    list-style-type: disc;

    li {
      font-size: 1.1rem;
      margin-bottom: 0.5rem;
    }
  }
`;
