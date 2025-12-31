import React, { useState, useRef, useEffect } from "react";
import "./index.style.scss";
import { Card, Input, Avatar, message as antMessage } from "antd";
import { MoreOutlined, CloseCircleFilled, FileOutlined, PaperClipOutlined } from "@ant-design/icons";

import searchIcon from "@/assets/search.svg";
import msgStats from "@/assets/msg-stats.svg";
import uploadIcon from "@/assets/upload-icon.svg";
import sendIcon from "@/assets/send-icon.svg";
import chatLogo from "@/assets/chatLogo.png";
import chatImg from "@/assets/chat-img.png";

const ChatPage = () => {
  const [selectedChat, setSelectedChat] = useState(null);
  const [message, setMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [chatMessages, setChatMessages] = useState({});
  const [attachments, setAttachments] = useState([]); // Temporary attachments before sending
  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);


  // Sample chat data
  const allChats = [
    {
      id: 1,
      name: 'Чат магазина "MIDAS"',
      lastMessage: "Всем привет! Давно хотел спрос...",
      time: "23:51",
      unread: 0,
      avatar: chatLogo,
      avatarText: "💰",
      type: "store",
      participants: 23,
    },
    {
      id: 2,
      name: "Общий чат",
      lastMessage: "Всем привет! Давно хотел спрос...",
      time: "23:51",
      unread: 0,
      avatarText: "ОЧ",
      type: "general",
      participants: 156,
    },
    {
      id: 3,
      name: "Общий чат",
      lastMessage: "Всем привет! Давно хотел спрос...",
      time: "23:51",
      unread: 0,
      avatarText: "ОЧ",
      type: "general",
      participants: 45,
    },
  ];

  // Filter chats based on search query
  const filteredChats = allChats.filter((chat) =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Initialize messages for selected chat
  const getMessagesForChat = (chatId) => {
    if (!chatMessages[chatId]) {
      return [
        {
          id: 1,
          text: "Привет! Как дела?",
          time: "12:42",
          sender: "other",
          senderName: "User",
          avatar: "U",
        },
        {
          id: 2,
          text: "Привет! Отлично, а ты как?",
          time: "12:42",
          sender: "me",
        },
        {
          id: 3,
          text: "Вот фотографии с последней встречи",
          time: "12:43",
          sender: "other",
          senderName: "User",
          avatar: "U",
          attachments: [
            { type: "image", url: chatImg, name: "photo1.png" },
            { type: "image", url: chatImg, name: "photo2.png" },
            { type: "image", url: chatImg, name: "photo3.png" }
          ]
        },
        {
          id: 4,
          text: "А вот документы по проекту",
          time: "12:44",
          sender: "me",
          attachments: [
            { type: "file", name: "Документ_проекта.pdf", size: "2.4 MB" },
            { type: "file", name: "Презентация.pptx", size: "5.1 MB" }
          ]
        },
        {
          id: 5,
          type: "sticker",
          time: "12:42",
          sender: "other",
          senderName: "Kobe Bryant",
          avatar: "KB",
        },
        {
          id: 6,
          text: "Это тоже хорошо, рад общаться!",
          time: "12:42",
          sender: "me",
        },
      ];
    }
    return chatMessages[chatId];
  };

  const handleChatSelect = (chat) => {
    setSelectedChat(chat);
    setAttachments([]); // Clear attachments when switching chats
  };

  const getCurrentTime = () => {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, "0")}:${now
      .getMinutes()
      .toString()
      .padStart(2, "0")}`;
  };

  // Check if file is image or video
  const isMediaFile = (file) => {
    const mediaTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'video/mp4', 'video/webm'];
    return mediaTypes.includes(file.type);
  };

  // Handle file selection
  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    
    if (attachments.length + files.length > 10) {
      antMessage.warning("Можно прикрепить максимум 10 файлов");
      return;
    }

    const newAttachments = files.map(file => ({
      id: Date.now() + Math.random(),
      file: file,
      type: isMediaFile(file) ? 'media' : 'file',
      name: file.name,
      size: (file.size / 1024 / 1024).toFixed(2) + " MB",
      preview: isMediaFile(file) ? URL.createObjectURL(file) : null
    }));

    setAttachments([...attachments, ...newAttachments]);
    e.target.value = null; // Reset input
  };

  // Remove attachment from preview
  const removeAttachment = (id) => {
    const attachment = attachments.find(a => a.id === id);
    if (attachment && attachment.preview) {
      URL.revokeObjectURL(attachment.preview);
    }
    setAttachments(attachments.filter(a => a.id !== id));
  };

  const handleSendMessage = () => {
    if ((message.trim() || attachments.length > 0) && selectedChat) {
      const newMessage = {
        id: Date.now(),
        text: message.trim(),
        time: getCurrentTime(),
        sender: "me",
        attachments: attachments.length > 0 ? attachments.map(att => ({
          type: att.type === 'media' ? 'image' : 'file',
          name: att.name,
          size: att.size,
          url: att.preview || null
        })) : undefined
      };

      const currentMessages = getMessagesForChat(selectedChat.id);
      setChatMessages({
        ...chatMessages,
        [selectedChat.id]: [...currentMessages, newMessage],
      });

      setMessage("");
      setAttachments([]);
      antMessage.success("Сообщение отправлено!");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const currentMessages = selectedChat
    ? getMessagesForChat(selectedChat.id)
    : [];

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [selectedChat, currentMessages.length]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      attachments.forEach(att => {
        if (att.preview) {
          URL.revokeObjectURL(att.preview);
        }
      });
    };
  }, []);

  return (
    <section className="chat_page">
      <Card className="content_card">
        <div className="content_wrap">
          {/* Chat List */}
          <div className={`chat_list ${selectedChat ? "hidden" : ""}`}>
            <div className="chat_list_header">
              <label htmlFor="searchInput">
                <img src={searchIcon} alt="Search" />
              </label>
              <Input
                placeholder="Поиск"
                className="search_input"
                id="searchInput"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                allowClear
              />
            </div>

            <div className="chat_list_items">
              {filteredChats.length > 0 ? (
                filteredChats.map((chat) => (
                  <div
                    key={chat.id}
                    className={`chat_item ${selectedChat?.id === chat.id ? "active" : ""}`}
                    onClick={() => handleChatSelect(chat)}
                  >
                    <div className="chat_avatar">
                      <div className={`avatar_icon ${chat.type}`}>
                        {chat.avatar ? (
                          <img src={chat.avatar} alt="" />
                        ) : (
                          chat.avatarText
                        )}
                      </div>
                    </div>
                    <div className="chat_info">
                      <div className="chat_header_info">
                        <h4 className="chat_name">{chat.name}</h4>
                        <span className="chat_time">{chat.time}</span>
                      </div>
                      <div className="chat_message_preview">
                        <p className="last_message">{chat.lastMessage}</p>
                        <img className="check_icon" src={msgStats} alt="stats" />
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no_results">
                  <p>Чаты не найдены</p>
                </div>
              )}
            </div>
          </div>

          {/* Chat Content */}
          <div className="chat_content">
            {selectedChat ? (
              <>
                {/* Chat Header */}
                <div className="chat_content_header">
                  <div className="chat_avatar">
                    <div className={`avatar_icon ${selectedChat.type}`}>
                      {selectedChat.avatar ? (
                        <img src={selectedChat.avatar} alt="" />
                      ) : (
                        selectedChat.avatarText
                      )}
                    </div>
                  </div>
                  <div className="user_details">
                    <h4 className="user_name">{selectedChat.name}</h4>
                    <span className="user_status">
                      {selectedChat.participants} участника
                    </span>
                  </div>
                  <button className="more_btn">
                    <MoreOutlined />
                  </button>
                </div>

                {/* Messages Area */}
                <div className="messages_area">
                  {currentMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`message_item ${msg.sender === "me" ? "my_message" : "other_message"}`}
                    >
                      {msg.sender === "other" && (
                        <div className="message_avatar">
                          <Avatar
                            size={32}
                            style={{
                              backgroundColor: "#5865F2",
                              flexShrink: 0,
                            }}
                          >
                            {msg.avatar || "U"}
                          </Avatar>
                        </div>
                      )}
                      <div className="message_content">
                        {msg.sender === "other" && msg.senderName && (
                          <span className="sender_name">{msg.senderName}</span>
                        )}
                        
                        {msg.type === "sticker" ? (
                          <div className="sticker_message">
                            <div className="sticker_wrapper">
                              <div className="sticker_emoji">😃👍</div>
                              <div className="sticker_text">
                                Прект
                                <br />
                                Удачища!
                              </div>
                            </div>
                          </div>
                        ) : (
                          <>
                            {/* Media attachments (images/videos) - display above text */}
                            {msg.attachments && msg.attachments.some(att => att.type === 'image') && (
                              <div className="media_attachments">
                                {msg.attachments
                                  .filter(att => att.type === 'image')
                                  .map((att, idx) => (
                                    <div key={idx} className="media_item">
                                      <img src={att.url} alt={att.name} />
                                    </div>
                                  ))}
                              </div>
                            )}

                            {/* Message text */}
                            {msg.text && (
                              <div className="message_bubble">
                                <p>{msg.text}</p>
                                <div className="message_time">
                                  <span>{msg.time}</span>
                                  <img src={msgStats} alt="stats" />
                                </div>
                              </div>
                            )}

                            {/* File attachments - display below text */}
                            {msg.attachments && msg.attachments.some(att => att.type === 'file') && (
                              <div className="file_attachments">
                                {msg.attachments
                                  .filter(att => att.type === 'file')
                                  .map((att, idx) => (
                                    <div key={idx} className="file_tag">
                                      <FileOutlined />
                                      <div className="file_info">
                                        <span className="file_name">{att.name}</span>
                                        <span className="file_size">{att.size}</span>
                                      </div>
                                    </div>
                                  ))}
                              </div>
                            )}

                            {/* Show time only if no text bubble */}
                            {!msg.text && msg.attachments && (
                              <div className="message_time standalone">
                                <span>{msg.time}</span>
                                <img src={msgStats} alt="stats" />
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                {/* Message Input */}
                <div className="message_input_wrapper">
                  {/* Attachments Preview */}
                  {attachments.length > 0 && (
                    <div className="attachments_preview">
                      {attachments.map((att) => (
                        <div key={att.id} className="preview_item">
                          {att.type === 'media' ? (
                            <div className="preview_media">
                              <img src={att.preview} alt={att.name} />
                              <button
                                className="remove_btn"
                                onClick={() => removeAttachment(att.id)}
                              >
                                <CloseCircleFilled />
                              </button>
                            </div>
                          ) : (
                            <div className="preview_file">
                              <FileOutlined />
                              <div className="file_details">
                                <span className="file_name">{att.name}</span>
                                <span className="file_size">{att.size}</span>
                              </div>
                              <button
                                className="remove_btn"
                                onClick={() => removeAttachment(att.id)}
                              >
                                <CloseCircleFilled />
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="message_input_area">
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileSelect}
                      multiple
                      style={{ display: 'none' }}
                      accept="image/*,video/*,.pdf,.doc,.docx,.xls,.xlsx,.txt"
                    />
                    <button
                      className="attach_btn"
                      onClick={() => fileInputRef.current?.click()}
                      title="Прикрепить файл"
                    >
                      <img src={uploadIcon} alt="Upload icon" />
                    </button>

                    <Input
                      placeholder="Все нормально?"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="message_input"
                    />

                    <button
                      className="send_btn"
                      onClick={handleSendMessage}
                      disabled={!message.trim() && attachments.length === 0}
                      title="Отправить"
                    >
                      <img src={sendIcon} alt="Send icon" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="empty_chat">
                <h3>Выберите чат</h3>
              </div>
            )}
          </div>
        </div>
      </Card>
    </section>
  );
};

export default ChatPage;








// import React, { useState, useRef, useEffect } from "react";
// import "./index.style.scss";
// import { Card, Input, Avatar, Upload, message as antMessage } from "antd";
// import { MoreOutlined } from "@ant-design/icons";

// import searchIcon from "@/assets/search.svg";
// import msgStats from "@/assets/msg-stats.svg";
// import uploadIcon from "@/assets/upload-icon.svg";
// import sendIcon from "@/assets/send-icon.svg";
// import chatLogo from "@/assets/chatLogo.png";

// const ChatPage = () => {
//   const [selectedChat, setSelectedChat] = useState(null);
//   const [message, setMessage] = useState("");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [chatMessages, setChatMessages] = useState({});
//   const fileInputRef = useRef(null);
//   const messagesEndRef = useRef(null);

//   // Sample chat data - add more chats as needed
//   const allChats = [
//     {
//       id: 1,
//       name: 'Чат магазина "MIDAS"',
//       lastMessage: "Всем привет! Давно хотел спрос...",
//       time: "23:51",
//       unread: 0,
//       avatar: chatLogo,
//       avatarText: "💰",
//       type: "store",
//       participants: 23,
//     },
//     {
//       id: 2,
//       name: "Общий чат",
//       lastMessage: "Всем привет! Давно хотел спрос...",
//       time: "23:51",
//       unread: 0,
//       // avatar: ChatIcon,
//       avatarText: "ОЧ",
//       type: "general",
//       participants: 156,
//     },
//     {
//       id: 3,
//       name: "Общий чат",
//       lastMessage: "Всем привет! Давно хотел спрос...",
//       time: "23:51",
//       unread: 0,
//       avatarText: "ОЧ",
//       type: "general",
//       participants: 45,
//     },
//     {
//       id: 4,
//       name: "Общий чат",
//       lastMessage: "Всем привет! Давно хотел спрос...",
//       time: "23:51",
//       unread: 0,
//       avatarText: "ОЧ",
//       type: "general",
//       participants: 89,
//     },
//     {
//       id: 5,
//       name: "Общий чат",
//       lastMessage: "Всем привет! Давно хотел спрос...",
//       time: "23:51",
//       unread: 0,
//       avatarText: "ОЧ",
//       type: "general",
//       participants: 234,
//     },
//     {
//       id: 6,
//       name: "Общий чат",
//       lastMessage: "Всем привет! Давно хотел спрос...",
//       time: "23:51",
//       unread: 0,
//       avatarText: "ОЧ",
//       type: "general",
//       participants: 67,
//     },
//     {
//       id: 7,
//       name: "Общий чат",
//       lastMessage: "Всем привет! Давно хотел спрос...",
//       time: "23:51",
//       unread: 0,
//       avatarText: "ОЧ",
//       type: "general",
//       participants: 123,
//     },
//     {
//       id: 8,
//       name: "Общий чат",
//       lastMessage: "Всем привет! Давно хотел спрос...",
//       time: "23:51",
//       unread: 0,
//       avatarText: "ОЧ",
//       type: "general",
//       participants: 98,
//     },
//     {
//       id: 9,
//       name: "Общий чат",
//       lastMessage: "Всем привет! Давно хотел спрос...",
//       time: "23:51",
//       unread: 0,
//       avatarText: "ОЧ",
//       type: "general",
//       participants: 45,
//     },
//     {
//       id: 10,
//       name: "Общий чат",
//       lastMessage: "Всем привет! Давно хотел спрос...",
//       time: "23:51",
//       unread: 0,
//       avatarText: "ОЧ",
//       type: "general",
//       participants: 178,
//     },
//   ];

//   // Filter chats based on search query
//   const filteredChats = allChats.filter((chat) =>
//     chat.name.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   // Initialize messages for selected chat
//   const getMessagesForChat = (chatId) => {
//     if (!chatMessages[chatId]) {
//       return [
//         {
//           id: 1,
//           text: "Привет! Как дела?",
//           time: "12:42",
//           sender: "other",
//           senderName: "User",
//           avatar: "U",
//         },
//         {
//           id: 2,
//           text: "Привет! Отлично, а ты как?",
//           time: "12:42",
//           sender: "me",
//         },
//         {
//           id: 3,
//           text: "Привет! Отлично, а ты как? Я отлично, спасибо, что у тебя нового?",
//           time: "12:42",
//           sender: "other",
//           senderName: "User",
//           avatar: "U",
//         },
//         {
//           id: 4,
//           text: "Да ничего особо, то там, то сям, у тебя?",
//           time: "12:42",
//           sender: "other",
//           senderName: "Kobe Bryant",
//           avatar: "KB",
//         },
//         {
//           id: 5,
//           type: "sticker",
//           time: "12:42",
//           sender: "other",
//           senderName: "Kobe Bryant",
//           avatar: "KB",
//         },
//         {
//           id: 6,
//           text: "Это тоже хорошо, рад общаться!",
//           time: "12:42",
//           sender: "me",
//         },
//         {
//           id: 7,
//           text: "А я в пошицию вот работать устроился, теперь тут пошусь",
//           time: "12:42",
//           sender: "me",
//         },
//       ];
//     }
//     return chatMessages[chatId];
//   };

//   const handleChatSelect = (chat) => {
//     setSelectedChat(chat);
//   };

//   const getCurrentTime = () => {
//     const now = new Date();
//     return `${now.getHours().toString().padStart(2, "0")}:${now
//       .getMinutes()
//       .toString()
//       .padStart(2, "0")}`;
//   };

//   const handleSendMessage = () => {
//     if (message.trim() && selectedChat) {
//       const newMessage = {
//         id: Date.now(),
//         text: message.trim(),
//         time: getCurrentTime(),
//         sender: "me",
//       };

//       // Update messages for current chat
//       const currentMessages = getMessagesForChat(selectedChat.id);
//       setChatMessages({
//         ...chatMessages,
//         [selectedChat.id]: [...currentMessages, newMessage],
//       });

//       setMessage("");
//       antMessage.success("Сообщение отправлено!");
//     }
//   };

//   const handleFileUpload = (file) => {
//     if (selectedChat) {
//       const newMessage = {
//         id: Date.now(),
//         type: "file",
//         fileName: file.name,
//         fileSize: (file.size / 1024).toFixed(2) + " KB",
//         time: getCurrentTime(),
//         sender: "me",
//       };

//       const currentMessages = getMessagesForChat(selectedChat.id);
//       setChatMessages({
//         ...chatMessages,
//         [selectedChat.id]: [...currentMessages, newMessage],
//       });

//       antMessage.success(`Файл ${file.name} загружен!`);
//     }
//     return false; // Prevent default upload behavior
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       handleSendMessage();
//     }
//   };

//   const currentMessages = selectedChat
//     ? getMessagesForChat(selectedChat.id)
//     : [];

//   useEffect(() => {
//     if (messagesEndRef.current) {
//       messagesEndRef.current.scrollIntoView({
//         behavior: "smooth",
//       });
//     }
//   }, [selectedChat, currentMessages.length]);


//   return (
//     <section className="chat_page">
//       <Card className="content_card">
//         <div className="content_wrap">
//           {/* Chat List */}
//           <div className={`chat_list ${selectedChat ? "hidden" : ""}`}>
//             <div className="chat_list_header">
//               <label htmlFor="searchInput">
//                 <img src={searchIcon} alt="Search" />
//               </label>
//               <Input
//                 placeholder="Поиск"
//                 className="search_input"
//                 id="searchInput"
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 allowClear
//               />
//             </div>

//             <div className="chat_list_items">
//               {filteredChats.length > 0 ? (
//                 filteredChats.map((chat) => (
//                   <div
//                     key={chat.id}
//                     className={`chat_item ${selectedChat?.id === chat.id ? "active" : ""
//                       }`}
//                     onClick={() => handleChatSelect(chat)}
//                   >
//                     <div className="chat_avatar">
//                       <div className={`avatar_icon ${chat.type}`}>
//                         {chat.avatar ? (
//                           <img src={chat.avatar} alt="" />
//                         ) : (
//                           chat.avatarText
//                         )}
//                       </div>
//                     </div>
//                     <div className="chat_info">
//                       <div className="chat_header_info">
//                         <h4 className="chat_name">{chat.name}</h4>
//                         <span className="chat_time">{chat.time}</span>
//                       </div>
//                       <div className="chat_message_preview">
//                         <p className="last_message">{chat.lastMessage}</p>
//                         <img className="check_icon" src={msgStats} />
//                       </div>
//                     </div>
//                   </div>
//                 ))
//               ) : (
//                 <div className="no_results">
//                   <p>Чаты не найдены</p>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Chat Content */}
//           <div className="chat_content">
//             {selectedChat ? (
//               <>
//                 {/* Chat Header */}
//                 <div className="chat_content_header">
//                   <div className="chat_avatar">
//                     <div className={`avatar_icon ${selectedChat.type}`}>
//                       {selectedChat.avatar ? (
//                         <img src={selectedChat.avatar} alt="" />
//                       ) : (
//                         selectedChat.avatarText
//                       )}
//                     </div>
//                   </div>
//                   <div className="user_details">
//                     <h4 className="user_name">{selectedChat.name}</h4>
//                     <span className="user_status">
//                       {selectedChat.participants} участника
//                     </span>
//                   </div>
//                   <button className="more_btn">
//                     <MoreOutlined />
//                   </button>
//                 </div>

//                 {/* Messages Area */}
//                 <div className="messages_area">
//                   {currentMessages.map((msg) => (
//                     <div
//                       key={msg.id}
//                       className={`message_item ${msg.sender === "me" ? "my_message" : "other_message"
//                         }`}
//                     >
//                       {msg.sender === "other" && (
//                         <div className="message_avatar">
//                           <Avatar
//                             size={32}
//                             style={{
//                               backgroundColor: "#5865F2",
//                               flexShrink: 0,
//                             }}
//                           >
//                             {msg.avatar || "U"}
//                           </Avatar>
//                         </div>
//                       )}
//                       <div className="message_content">
//                         {msg.sender === "other" && msg.senderName && (
//                           <span className="sender_name">{msg.senderName}</span>
//                         )}
//                         {msg.type === "sticker" ? (
//                           <div className="sticker_message">
//                             <div className="sticker_wrapper">
//                               <div className="sticker_emoji">😃👍</div>
//                               <div className="sticker_text">
//                                 Прект
//                                 <br />
//                                 Удачища!
//                               </div>
//                             </div>
//                           </div>
//                         ) : msg.type === "file" ? (
//                           <div className="file_message">
//                             <div className="file_info">
//                               <p className="file_name">{msg.fileName}</p>
//                               <span className="file_size">{msg.fileSize}</span>
//                             </div>
//                             <div className="message_time">
//                               <span>{msg.time}</span>
//                               <img src={msgStats} alt="stats cion" />
//                             </div>
//                           </div>
//                         ) : (
//                           <div className="message_bubble">
//                             <p>{msg.text}</p>
//                             <div className="message_time">
//                               <span>{msg.time}</span>
//                               <img src={msgStats} alt="stats cion" />
//                             </div>
//                           </div>
//                         )}
//                       </div>
//                     </div>
//                   ))}
//                   <div ref={messagesEndRef} />
//                 </div>

//                 {/* Message Input */}
//                 <div style={{ padding: "0 8px", background: "#010101" }}>
//                   <div className="message_input_area">
//                     <Upload
//                       beforeUpload={handleFileUpload}
//                       showUploadList={false}
//                       multiple
//                     >
//                       <button className="attach_btn" title="Прикрепить файл">
//                         <img src={uploadIcon} alt="Upload icon" />
//                       </button>
//                     </Upload>

//                     <Input
//                       placeholder="Все нормально?"
//                       value={message}
//                       onChange={(e) => setMessage(e.target.value)}
//                       onKeyPress={handleKeyPress}
//                       className="message_input"
//                     />

//                     <button
//                       className="send_btn"
//                       onClick={handleSendMessage}
//                       disabled={!message.trim()}
//                       title="Отправить"
//                     >
//                       <img src={sendIcon} alt="Send icon" />
//                     </button>
//                   </div>
//                 </div>
//               </>
//             ) : (
//               <div className="empty_chat">
//                 <h3>Выберите чат</h3>
//               </div>
//             )}
//           </div>
//         </div>
//       </Card>
//     </section>
//   );
// };

// export default ChatPage;
