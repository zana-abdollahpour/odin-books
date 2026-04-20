import ReactQueryProvider from "./react-query-provider";
import SessionProvider from "./session-provider";
import ToastProvider from "./toast-provider";

interface ProvidersProps {
  children: React.ReactNode;
}
export default function Providers({ children }: ProvidersProps) {
  return (
    <SessionProvider>
      <ToastProvider />
      <ReactQueryProvider>{children}</ReactQueryProvider>
    </SessionProvider>
  );
}
