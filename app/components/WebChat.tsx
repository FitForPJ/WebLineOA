"use client";

import { useEffect, useState } from "react";
import { Bounce, toast } from "react-toastify";
import WebChatTypingBox from "./WebChatTypingBox";
import { TextField, Typography } from "@mui/material";
import WebChatReceivedMessageList from "./WebChatReceivedMessageList";

const WebChat = () => {
  const [message, setMessage] = useState<string>("");
  const [name, setName] = useState<string>("");

  const sendMessage = async (_message: string): Promise<void> => {
    if (!_message) {
      alert("Type a message");
      return;
    }

    await fetch("/api/message", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: _message, name }),
    });

    toast("Message sent!", {
      position: "bottom-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
  };

  useEffect(() => {
    fetch("/api/follower")
      .then((r) => r.json())
      .then((res) => {
        const {} = res || {};
        console.log(res);
      });
    return () => {};
  }, []);

  return (
    <div style={{ maxWidth: 400 }}>
      <Typography
        sx={{
          marginBottom: "15px",
        }}
      >
        Broadcast Line OA
      </Typography>

      <TextField
        type="text"
        label="Name"
        value={name}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setName(e.target.value)
        }
        style={{ width: "100%", marginBottom: 8 }}
      />

      {/* <textarea
        placeholder="Type your message..."
        value={message}
        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
          setMessage(e.target.value)
        }
        style={{ width: "100%", height: 80 }}
      />

      <button onClick={sendMessage} style={{ marginTop: 8 }}>
        Send
      </button> */}
      <WebChatTypingBox
        sendMessage={(newMessage: string) => {
          sendMessage(newMessage);
        }}
      />
      <WebChatReceivedMessageList />
    </div>
  );
};
export default WebChat;
