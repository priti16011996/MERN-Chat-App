import {
  children,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { useHistory } from "react-router-dom";
const ChatContext = createContext();
//import axios from "axios";
import api from "../config/axios.jsx";

const ChatProvider = ({ children }) => {
  const [user, setUser] = useState();
  const [selectedChat, setSelectedChat] = useState();
  const [chats, setChats] = useState([]);
  const [notification, setNotification] = useState([]);
  const history = useHistory();
  const fetchNotifications = async (token) => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const { data } = await api.get(
        "/api/notification",
        config
      );

      setNotification(data);
    } catch (error) {
      console.log("Notification Error:", error);
    }
  };
  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    setUser(userInfo);
    if (!userInfo) {
      history.push("/");
    } else {
      fetchNotifications(userInfo.token);
    }
  }, [history]);
  return (
    <ChatContext.Provider value={{ user, setUser, selectedChat, setSelectedChat, chats, setChats, notification, setNotification }}>
      {children}
    </ChatContext.Provider>
  );
};

export const ChatState = () => {
  return useContext(ChatContext);
};

export default ChatProvider;
