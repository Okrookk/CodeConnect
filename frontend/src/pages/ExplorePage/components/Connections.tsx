import React from "react";
import {
  Avatar,
  Empty,
  HeaderRow,
  ItemInfo,
  List,
  ListItem,
  MiniDanger,
  MiniGhost,
  RowGap,
  SideCard,
} from "../styles";
import { Person } from "../types";
import { InlinePreview } from "./InlinePreview";

type Props = {
  connections: number[];
  getPerson(id: number): Person | undefined;
  openProfile(id: number): void;
  disconnectUser(id: number): void;
  connIdByUser: Record<number, number | undefined>;
  demoMode: boolean;
};

export const Connections: React.FC<Props> = ({
  connections,
  getPerson,
  openProfile,
  disconnectUser,
  connIdByUser,
  demoMode,
}) => {
  return (
    <SideCard>
      <HeaderRow>
        <h3>Your Connections</h3>
      </HeaderRow>
      {connections.length === 0 ? (
        <Empty>No connections yet.</Empty>
      ) : (
        <List>
          {connections.map((id) => {
            const p = getPerson(id);
            const hasConnId = !!connIdByUser[id];
            return (
              <ListItem key={id}>
                <Avatar small>
                  <img src={p?.profile_pic || "/default-avatar.svg"} alt="" />
                </Avatar>
                <ItemInfo>
                  <strong>
                    {p ? `${p.first_name} ${p.last_name}` : `User #${id}`}
                  </strong>
                  <small>{p ? `@${p.username}` : "Connected"}</small>
                  <InlinePreview person={p} tier="connected" />
                </ItemInfo>
                <RowGap />
                {!!p && (
                  <MiniGhost onClick={() => openProfile(id)}>
                    View Profile
                  </MiniGhost>
                )}
                <MiniDanger
                  onClick={() => disconnectUser(id)}
                  disabled={!demoMode && !hasConnId}
                  title={
                    !demoMode && !hasConnId
                      ? "Missing connection id from backend"
                      : ""
                  }
                >
                  Disconnect
                </MiniDanger>
              </ListItem>
            );
          })}
        </List>
      )}
    </SideCard>
  );
};
