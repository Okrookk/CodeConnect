import React from "react";
import { IncomingConn } from "../types";
import {
  Avatar,
  Empty,
  HeaderRow,
  ItemInfo,
  List,
  ListItem,
  MiniGhost,
  MiniPrimary,
  RowGap,
  SideCard,
} from "../styles";
import { Person } from "../types";
import { InlinePreview } from "./InlinePreview";

type Props = {
  pendingIncoming: IncomingConn[];
  getPerson(id: number): Person | undefined;
  accept(connectionId: number, fromUserId?: number): void;
  reject(connectionId: number, fromUserId?: number): void;
};

export const PendingRequests: React.FC<Props> = ({
  pendingIncoming,
  getPerson,
  accept,
  reject,
}) => {
  return (
    <SideCard>
      <HeaderRow>
        <h3>Incoming Requests</h3>
      </HeaderRow>
      {pendingIncoming.length === 0 ? (
        <Empty>None right now.</Empty>
      ) : (
        <List>
          {pendingIncoming.map(({ connectionId, userId }) => {
            const p = userId ? getPerson(userId) : undefined;
            const name = p
              ? `${p.first_name} ${p.last_name}`
              : userId
              ? `User #${userId}`
              : `Request #${connectionId}`;
            return (
              <ListItem key={connectionId}>
                <Avatar small>
                  <img src={p?.profile_pic || "/default-avatar.svg"} alt="" />
                </Avatar>
                <ItemInfo>
                  <strong>{name}</strong>
                  <small>{p ? `@${p.username}` : "Incoming request"}</small>
                  <InlinePreview person={p} tier="pending" />
                </ItemInfo>
                <RowGap />
                <MiniGhost onClick={() => reject(connectionId, userId)}>
                  Reject
                </MiniGhost>
                <MiniPrimary onClick={() => accept(connectionId, userId)}>
                  Accept
                </MiniPrimary>
              </ListItem>
            );
          })}
        </List>
      )}
    </SideCard>
  );
};
