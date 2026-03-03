import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import styled from "styled-components";
import Button from "./Button";
import { useAuth } from "../auth/AuthContext";

const Header: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();

  // Close menu when route changes
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <StyledHeader>
        <Inner>
          <Brand>
            <Link to="/">CodeConnect</Link>
          </Brand>

          {/* Desktop nav */}
          <DesktopNav>
            <Link to="/">
              <Button text="Main" />
            </Link>

            {!isAuthenticated ? (
              <>
                <Link to="/login">
                  <Button text="Login" />
                </Link>
                <Link to="/register">
                  <Button text="Register" />
                </Link>
                <Link to="/about">
                  <Button text="About" />
                </Link>
              </>
            ) : (
              <>
                <Link to="/explore">
                  <Button text="Explore" />
                </Link>
                <Link to="/chat">
                  <Button text="Chat" />
                </Link>
                <Link to="/dashboard">
                  <Button text="Profile" />
                </Link>
                <Link to="/logout">
                  <Button text="Logout" />
                </Link>
              </>
            )}
          </DesktopNav>

          {/* Mobile burger */}
          <BurgerButton
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <BurgerBox $open={open}>
              <span />
              <span />
              <span />
            </BurgerBox>
          </BurgerButton>
        </Inner>
      </StyledHeader>

      {/* Mobile overlay + drawer */}
      <Overlay
        role="button"
        aria-label="Close menu"
        tabIndex={-1}
        $open={open}
        onClick={() => setOpen(false)}
      />
      <MobilePanel id="mobile-menu" ref={panelRef} $open={open}>
        <MobileHeader>
          <span>Menu</span>
          <CloseX onClick={() => setOpen(false)} aria-label="Close menu">
            ×
          </CloseX>
        </MobileHeader>

        <MobileNav>
          <Link to="/">
            <Button text="Main" />
          </Link>

          {!isAuthenticated ? (
            <>
              <Link to="/login">
                <Button text="Login" />
              </Link>
              <Link to="/register">
                <Button text="Register" />
              </Link>
              <Link to="/about">
                <Button text="About" />
              </Link>
            </>
          ) : (
            <>
              <Link to="/explore">
                <Button text="Explore" />
              </Link>
              <Link to="/chat">
                <Button text="Chat" />
              </Link>
              <Link to="/dashboard">
                <Button text="Profile" />
              </Link>
              <Link to="/logout">
                <Button text="Logout" />
              </Link>
            </>
          )}
        </MobileNav>
      </MobilePanel>
    </>
  );
};

export default Header;

// styles
const StyledHeader = styled.header`
  position: sticky;
  top: 0;
  z-index: 40;
  background: #fff;
  border-bottom: 1px solid #ddd;
`;

const Inner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0.9rem 1.25rem;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 0.75rem;

  @media (min-width: 769px) {
    padding: 1rem 2rem;
  }
`;

const Brand = styled.div`
  font-size: 1.35rem;
  font-weight: 800;
  font-family: "Sora", sans-serif;
  letter-spacing: 0.2px;

  a {
    color: inherit;
    text-decoration: none;
  }

  @media (min-width: 769px) {
    font-size: 1.5rem;
  }
`;

const DesktopNav = styled.nav`
  display: none;

  @media (min-width: 769px) {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 0.75rem;

    a {
      text-decoration: none;
    }
  }
`;

// burger menu for mobile version
const BurgerButton = styled.button`
  justify-self: end;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  width: 40px;
  border: 2px solid #222;
  border-radius: 10px;
  background: #fff;
  cursor: pointer;
  box-shadow: 3px 3px #000;

  @media (min-width: 769px) {
    display: none;
  }

  &:active {
    transform: translateY(1px);
  }
`;

const BurgerBox = styled.span<{ $open: boolean }>`
  position: relative;
  width: 18px;
  height: 14px;
  display: inline-block;

  span {
    position: absolute;
    left: 0;
    right: 0;
    height: 2px;
    background: #111;
    transition: transform 0.2s ease, opacity 0.2s ease, top 0.2s ease;
  }

  span:nth-child(1) {
    top: ${({ $open }) => ($open ? "6px" : "0px")};
    transform: ${({ $open }) => ($open ? "rotate(45deg)" : "none")};
  }
  span:nth-child(2) {
    top: 6px;
    opacity: ${({ $open }) => ($open ? 0 : 1)};
  }
  span:nth-child(3) {
    top: ${({ $open }) => ($open ? "6px" : "12px")};
    transform: ${({ $open }) => ($open ? "rotate(-45deg)" : "none")};
  }
`;

/* Overlay */
const Overlay = styled.div<{ $open: boolean }>`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.25);
  backdrop-filter: saturate(90%) blur(1px);
  transition: opacity 0.2s ease;
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  pointer-events: ${({ $open }) => ($open ? "auto" : "none")};
  z-index: 39; /* under panel (40+) and header (40) is fine since panel > header */
`;

/* Drawer panel */
const MobilePanel = styled.div<{ $open: boolean }>`
  position: fixed;
  top: 0;
  right: 0;
  height: 100vh;
  width: min(86vw, 340px);
  background: #fff;
  border-left: 1px solid #ddd;
  box-shadow: -8px 0 0 #000;
  transform: translateX(${({ $open }) => ($open ? "0%" : "100%")});
  transition: transform 0.22s ease;
  z-index: 41;

  display: flex;
  flex-direction: column;

  @media (min-width: 769px) {
    display: none; /* never show on desktop */
  }
`;

const MobileHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.9rem 1rem;
  font-family: "Sora", sans-serif;
  border-bottom: 1px solid #eee;
  font-weight: 700;
`;

const CloseX = styled.button`
  background: #fff;
  border: 2px solid #222;
  border-radius: 8px;
  height: 32px;
  width: 32px;
  line-height: 28px;
  font-size: 20px;
  cursor: pointer;
  box-shadow: 2px 2px #000;

  &:active {
    transform: translateY(1px);
  }
`;

const MobileNav = styled.nav`
  display: grid;
  grid-auto-rows: min-content;
  gap: 0.65rem;
  padding: 0.9rem 1rem 1.25rem;

  a {
    text-decoration: none;
  }
`;
