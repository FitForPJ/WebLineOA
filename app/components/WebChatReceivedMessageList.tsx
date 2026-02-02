import { MessageRounded } from "@mui/icons-material";
import {
  Avatar,
  Box,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Typography,
} from "@mui/material";
import Pusher from "pusher-js";
import { useEffect, useRef, useState } from "react";

const pusherClient = new Pusher("9fef8bb1f79c248d27f3", {
  cluster: "ap1",
});

export type LineEvent = {
  type: "message" | string;
  webhookEventId: string;
  timestamp: number;
  replyToken?: string;
  mode: "active" | "standby";
  source: {
    type: "user" | "group" | "room";
    userId?: string;
    groupId?: string;
    roomId?: string;
  };
  message?: {
    id: string;
    type: "text" | "image" | "sticker" | string;
    text?: string;
  };
};

type ReceivedWebhookEvent = {
  destination: string;
  events: LineEvent[];
};

const formatTimestamp = (ts: number) => {
  const d = new Date(ts);

  const day = d.getDate().toString().padStart(2, "0");
  const month = (d.getMonth() + 1).toString().padStart(2, "0");
  const year = d.getFullYear();

  const hours = d.getHours().toString().padStart(2, "0");
  const minutes = d.getMinutes().toString().padStart(2, "0");
  const seconds = d.getSeconds().toString().padStart(2, "0");

  return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
};

const WebChatReceivedMessageList = () => {
  const [eventList, setEvent] = useState<ReceivedWebhookEvent[]>([]);
  const ref = useRef<ReceivedWebhookEvent[]>([]);
  useEffect(() => {
    const channel = pusherClient.subscribe("global");

    channel.bind("webhook", (data: ReceivedWebhookEvent) => {
     
      setEvent(prev => [...ref.current,data]);
       ref.current.push(data)
    });

    return () => {
      channel.unbind_all();
      channel.unsubscribe();
    };
  }, []);
  return (
    <Box sx={{
       marginTop : '10px'
    }}>
    <Typography  sx={{
          marginBottom: "15px",
        }}>Received Message</Typography>
      <List sx={{ width: "100%", maxWidth: 360, bgcolor: "background.paper" }}>
        {[...eventList].map((ev, index) => {
          const { events } = ev || {};
          return (
            <div key={`ev-${index + 1}`}>
              {[...(Array.isArray(events) ? events : [])].map((evs,subIndex) => {
                const { type, timestamp, message } = evs || {};
                const { text } = message || {};
                return (
                  <ListItem key={`ev-${index + 1}_evs-${subIndex + 1}`}>
                    <ListItemAvatar>
                      <Avatar>
                        <MessageRounded />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={`${text || ""}`}
                      secondary={formatTimestamp(timestamp)}
                    />
                  </ListItem>
                );
              })}
            </div>
          );
        })}
      </List>
    </Box>
  );
};

export default WebChatReceivedMessageList
