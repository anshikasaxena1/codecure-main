export type ChatResponse = {
    role: "ai";
    text: string;
    code?: string;
  };
  
  export async function fetchChats(): Promise<ChatResponse[]> {
    return []; // placeholder
  }
  
  export async function sendMessage(message: string): Promise<ChatResponse> {
    return { role: "ai", text: "AI response will come here..." };
  }
  