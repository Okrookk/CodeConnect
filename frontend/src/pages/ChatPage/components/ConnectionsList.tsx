import React from "react";
import { Person, LastPreview } from "../types";
import {
  List,
  ListItem,
  Avatar,
  ItemInfo,
  Preview,
  OnlineDot,
  UnreadBadge,
} from "../styles";

interface Props {
  ids: number[];
  findPerson: (id: number) => Person | undefined;
  lastPreview: LastPreview;
  onlineUsers: Set<number>;
  selectedId: number | null;
  onSelect: (id: number) => void;
  unreadById: Record<number, number>; // NEW
}

const ConnectionsList: React.FC<Props> = ({
  ids,
  findPerson,
  lastPreview,
  onlineUsers,
  selectedId,
  onSelect,
  unreadById,
}) => {
  return (
    <List>
      {ids.map((id) => {
        const p = findPerson(id);
        const active = selectedId === id;
        const preview = lastPreview[id];
        const online = onlineUsers.has(id);
        const unread = unreadById[id] ?? 0;

        return (
          <ListItem
            key={id}
            $active={active}
            onClick={() => onSelect(id)}
            title={online ? "Online" : "Offline"}
          >
            <Avatar small>
              <img
                src={
                  p?.profile_pic && p.profile_pic !== ""
                    ? p.profile_pic
                    : "/default-avatar.svg"
                }
                alt=""
              />
            </Avatar>

            <ItemInfo>
              <strong>
                {p ? `${p.first_name} ${p.last_name}` : `User #${id}`}{" "}
                <OnlineDot $on={online} />
              </strong>
              <small>@{p?.username ?? id}</small>
              {preview?.text ? <Preview>{preview.text}</Preview> : null}
            </ItemInfo>

            {unread > 0 && (
              <UnreadBadge aria-label={`${unread} unread`}>
                {unread > 9 ? "9+" : unread}
              </UnreadBadge>
            )}
          </ListItem>
        );
      })}
    </List>
  );
};

export default ConnectionsList;
