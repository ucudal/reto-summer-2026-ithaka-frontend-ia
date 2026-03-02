import ChatBot from '@/components/ChatBot';

export default function Page() {
  return (
    <div>
      <ChatBot apiBaseUrl={process.env.NEXT_PUBLIC_LANGGRAPH_URL ?? 'http://localhost:8000/api/v1'} />
    </div>
  );
}