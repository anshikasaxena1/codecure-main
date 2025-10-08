import SidebarLeft from "../components/SidebarLeft";
import SidebarRight from "../components/SidebarRight";
import ChatPanel from "../components/ChatPanel";

const Home = () => {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Left Sidebar */}
      <aside className="w-1/5 border-r border-gray-200">
        <SidebarLeft />
      </aside>

      {/* Main Content (ChatPanel) */}
      <main className="flex-1 flex flex-col">
        <ChatPanel />
      </main>

      {/* Right Sidebar */}
      <aside className="w-1/4 border-l border-gray-200 bg-white">
        <SidebarRight />
      </aside>
    </div>
  );
};

export default Home;
