const SidebarLeft = () => {
    return (
      <aside className="w-64 border-r p-4 flex flex-col">
        <h2 className="font-semibold mb-6 text-lg">CodeGPT</h2>
  
        <button className="bg-blue-500 text-white px-3 py-2 rounded-lg text-sm">
          + Add File
        </button>
        <button className="bg-gray-200 mt-2 px-3 py-2 rounded-lg text-sm">
          + Add Folder
        </button>
  
        <h3 className="mt-6 font-semibold text-sm">Recent Chats</h3>
        <ul className="text-sm mt-2 space-y-1">
          <li className="hover:bg-gray-100 p-2 rounded-md cursor-pointer">
            React Component Help
          </li>
          <li className="hover:bg-gray-100 p-2 rounded-md cursor-pointer">
            API Integration Debug
          </li>
          <li className="hover:bg-gray-100 p-2 rounded-md cursor-pointer">
            Database Schema Review
          </li>
        </ul>
      </aside>
    );
  };
  
  export default SidebarLeft;
  