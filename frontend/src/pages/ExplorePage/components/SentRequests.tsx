import React from "react";
import {
  Avatar,
  Badge,
  Empty,
  HeaderRow,
  ItemInfo,
  List,
  ListItem,
  RowGap,
  SideCard,
} from "../styles";
import { Person } from "../types";
import { InlinePreview } from "./InlinePreview";

type Props = {
  pendingOutgoingIds: number[];
  getPerson(id: number): Person | undefined;
  demoMode: boolean;
};

export const SentRequests: React.FC<Props> = ({
  pendingOutgoingIds,
  getPerson,
  demoMode,
}) => {
  return (
    <SideCard>
      <HeaderRow>
        <h3>Sent Requests</h3>
      </HeaderRow>
      {pendingOutgoingIds.length === 0 ? (
        <Empty>None.</Empty>
      ) : (
        <List>
          {pendingOutgoingIds.map((id) => {
            const p = getPerson(id);
            return (
              <ListItem key={id}>
                <Avatar small>
                  <img src={p?.profile_pic || "/default-avatar.svg"} alt="" />
                </Avatar>
                <ItemInfo>
                  <strong>
                    {p ? `${p.first_name} ${p.last_name}` : `User #${id}`}
                  </strong>
                  <small>{p ? `@${p.username}` : "Pending approval"}</small>
                  <InlinePreview person={p} tier="pending" />
                </ItemInfo>
                <RowGap />
                <Badge>Pending</Badge>
              </ListItem>
            );
          })}
        </List>
      )}
    </SideCard>
  );
};
