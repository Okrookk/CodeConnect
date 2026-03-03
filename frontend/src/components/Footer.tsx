import React from "react";
import styled from "styled-components";

const Footer: React.FC = () => {
  return (
    <StyledFooter>
      &copy; 2025 Match-Me. Powered by kood/Sisu. Just code 👩🏻‍💻
    </StyledFooter>
  );
};

export default Footer;

const StyledFooter = styled.footer`
  text-align: center;
  padding: 1rem;
  background: #222;
  border-top: 1px solid #ddd;
  font-size: 0.9rem;
  font-family: "Sora", sans-serif;
  color: #bbb;
  margin-top: 3rem;

  @media (max-width: 768px) {
    font-size: 0.8rem;
    padding: 0.75rem;
  }
`;
