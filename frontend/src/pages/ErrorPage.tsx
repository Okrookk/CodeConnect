import React, { useMemo } from "react";
import styled, { keyframes } from "styled-components";
import {
  Link,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import Button from "../components/Button";
import { useAuth } from "../auth/AuthContext";

type Copy = { title: string; subtitle: string };

const COPY: Record<number, Copy> = {
  400: {
    title: "Bad request",
    subtitle: "The request was malformed or invalid.",
  },
  401: {
    title: "Unauthorized",
    subtitle: "You need to log in to view this page.",
  },
  403: {
    title: "Forbidden",
    subtitle: "You don’t have permission to view this.",
  },
  404: {
    title: "Page not found",
    subtitle:
      "The link might be broken, or the page may have moved. Let’s get you back on track.",
  },
  408: {
    title: "Request timeout",
    subtitle: "The server took too long to respond.",
  },
  409: {
    title: "Conflict",
    subtitle: "The request conflicts with the server’s state.",
  },
  422: {
    title: "Unprocessable entity",
    subtitle: "The server couldn’t process that request.",
  },
  429: {
    title: "Too many requests",
    subtitle: "You’ve made too many requests. Try again later.",
  },
  500: {
    title: "Server error",
    subtitle:
      "That’s on us. The server hiccuped. Retry or head somewhere safe.",
  },
  502: {
    title: "Bad gateway",
    subtitle: "An upstream service failed to respond.",
  },
  503: {
    title: "Service unavailable",
    subtitle: "The service is temporarily unavailable.",
  },
  504: {
    title: "Gateway timeout",
    subtitle: "Upstream didn’t respond in time.",
  },
};

const normalizeCode = (n: number): number => {
  const code = Math.trunc(n);
  if (Number.isFinite(code) && COPY[code]) return code;
  if (code >= 400 && code < 500) return 404;
  if (code >= 500 && code < 600) return 500;
  return 500;
};

const ErrorPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const params = useParams<{ code?: string }>();
  const [search] = useSearchParams();
  const location = useLocation();

  const rawCode =
    params.code ??
    search.get("code") ??
    (location?.state && typeof (location.state as any).code === "number"
      ? String((location.state as any).code)
      : undefined);

  // Default to 404 if there is no code at all (e.g., unmatched route)
  const code = useMemo(() => {
    if (rawCode == null) return 404;
    const n = Number(rawCode);
    return Number.isFinite(n) ? normalizeCode(n) : 404;
  }, [rawCode]);

  const copy = COPY[code] ?? COPY[500];

  const extraMsg =
    (location?.state && (location.state as any).message) ||
    search.get("message") ||
    "";

  return (
    <Wrap>
      <Card role="alert" aria-live="assertive">
        <BigCode aria-hidden="true">{code}</BigCode>
        <Title>{copy.title}</Title>
        <Subtitle>
          {copy.subtitle}
          {extraMsg ? (
            <>
              {" "}
              <SmallNote>Details: {String(extraMsg)}</SmallNote>
            </>
          ) : null}
        </Subtitle>

        <Actions>
          <Ghost onClick={() => window.location.reload()}>Retry</Ghost>
          <Ghost onClick={() => navigate(-1)}>Go Back</Ghost>

          <Link to="/">
            <Button text="Home" />
          </Link>

          {isAuthenticated ? (
            <>
              <Link to="/explore">
                <Button text="Explore" />
              </Link>
              <Link to="/dashboard">
                <Button text="Profile" />
              </Link>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button text="Login" />
              </Link>
              <Link to="/register">
                <Button text="Register" />
              </Link>
            </>
          )}
        </Actions>

        <Hint>
          Tip: check the URL spelling, then try one of the destinations above.
        </Hint>
      </Card>
    </Wrap>
  );
};

export default ErrorPage;

const floaty = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-3px); }
  100% { transform: translateY(0px); }
`;

const Wrap = styled.section`
  display: grid;
  place-items: center;
  padding: 3rem 1.25rem;
`;

const Card = styled.div`
  width: 100%;
  max-width: 780px;
  background: #fff;
  border: 2px solid #222;
  border-radius: 16px;
  box-shadow: 8px 8px #000;
  padding: 2.25rem 2rem;
  text-align: center;
  font-family: "Sora", sans-serif;
`;

const BigCode = styled.div`
  font-size: clamp(72px, 18vw, 140px);
  font-weight: 800;
  letter-spacing: 2px;
  line-height: 0.9;
  margin-bottom: 0.25rem;
  background: linear-gradient(135deg, #111, #777);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  text-shadow: 0 0 0 #000;
  animation: ${floaty} 6s ease-in-out infinite;
`;

const Title = styled.h1`
  margin: 0.25rem 0 0.5rem 0;
  font-size: clamp(22px, 3.5vw, 32px);
`;

const Subtitle = styled.p`
  margin: 0 auto 1.25rem;
  max-width: 640px;
  color: #555;
  line-height: 1.6;
  font-size: 1.05rem;
`;

const SmallNote = styled.span`
  color: #666;
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  justify-content: center;
  margin: 1rem 0 0.25rem;

  a {
    text-decoration: none;
  }
`;

const Ghost = styled.button`
  border: 1px dashed #bbb;
  background: #fafafa;
  color: #333;
  padding: 0.55rem 0.9rem;
  border-radius: 10px;
  cursor: pointer;

  &:hover {
    background: #f2f2f2;
  }
`;

const Hint = styled.p`
  margin-top: 0.75rem;
  color: #777;
  font-size: 0.95rem;
`;
