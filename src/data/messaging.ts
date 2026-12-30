export interface MessageReaction {
  emoji: string;
  label: string;
  count: number;
  pressed: boolean;
}

export interface ChatMessage {
  id: string;
  sender: string;
  avatarSrc?: string;
  text: string;
  time: string;
  outgoing?: boolean;
  reactions?: MessageReaction[];
}

export const MESSAGING_AVATAR_SRC = "/assets/avatars-users/Image-1.jpg";
export const MESSAGING_INCOMING_SENDER = "Phoenix Baker";
export const MESSAGING_OUTGOING_SENDER = "You";
export const MESSAGING_INCOMING_TEXT = "Hey Olivia, can you please review the latest design?";
export const MESSAGING_OUTGOING_TEXT = "Sure thing, I’ll have a look today.";

export const DEFAULT_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: "msg-1",
    sender: MESSAGING_INCOMING_SENDER,
    avatarSrc: MESSAGING_AVATAR_SRC,
    text: MESSAGING_INCOMING_TEXT,
    time: "Friday 2:20pm",
    reactions: [
      {
        emoji: "❤️",
        label: "Heart reaction",
        count: 1,
        pressed: false,
      },
      {
        emoji: "👌",
        label: "Okay reaction",
        count: 2,
        pressed: true,
      },
    ],
  },
  {
    id: "msg-2",
    sender: MESSAGING_OUTGOING_SENDER,
    text: MESSAGING_OUTGOING_TEXT,
    time: "Friday 2:22pm",
    outgoing: true,
  },
];

export function cloneChatMessages(messages: ChatMessage[]): ChatMessage[] {
  return messages.map((msg) => ({
    ...msg,
    reactions: msg.reactions?.map((reaction) => ({ ...reaction })),
  }));
}
