const SidebarRight = () => {
    return (
      <aside className="w-72 p-4">
        <h3 className="font-semibold mb-3">Context</h3>
        
        <p className="text-sm text-gray-600">Active Files</p>
        <ul className="text-sm mt-2 space-y-1">
          <li className="bg-gray-100 p-2 rounded-md">Button.tsx</li>
          <li className="p-2">components/</li>
        </ul>
  
        <p className="text-sm mt-4 text-gray-600">Recent Snippets</p>
        <div className="bg-gray-100 text-sm p-2 rounded-md mt-2">
          
        </div>
        <div className="bg-gray-100 text-sm p-2 rounded-md mt-2">
          
        </div>
      </aside>
    );
  };
  
  export default SidebarRight;
  