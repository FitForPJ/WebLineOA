import { Box, Button, TextField } from "@mui/material";
import { useState } from "react";
import SendIcon from '@mui/icons-material/Send';
type sendMessageFn = (name: string) => void;
type WebChatTypingBoxProps = {
  sendMessage: sendMessageFn;
};

const WebChatTypingBox = ({
  sendMessage,
}: WebChatTypingBoxProps) => {
  const [message, setMessage] = useState<string>("");
  return (
    <Box  component={'div'} sx={{
      padding : '5px 5px 5px 0',
      display : 'flex',
      alignItems : 'center',
      gap : '10px'
    }}>
     
      <TextField
        type="text"
        label="Type a message here"
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setMessage(e.target.value)
        }
        value={message}
      />
       <Button variant="contained" endIcon={<SendIcon />} onClick={() => {
        sendMessage(message);
       }}>
        Send
      </Button>
    
    </Box>
  );
};

export default WebChatTypingBox;
