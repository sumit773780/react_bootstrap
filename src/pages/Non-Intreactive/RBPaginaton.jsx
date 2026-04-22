import { useState } from "react";
import Pagination from "react-bootstrap/Pagination";

function RBPaginaton() {
  const [activePage, setActivePage] = useState(1);

  const renderContent = () => {
    switch (activePage) {
      case 1:
        return <h3>This is Page 1 Content</h3>;
      case 2:
        return <h3>This is Page 2 Content</h3>;
      case 3:
        return <h3>This is Page 3 Content</h3>;
      case 4:
        return <h3>This is Page 4 Content</h3>;
      case 5:
        return <h3>This is Page 5 Content</h3>;
      default:
        return null;
    }
  };

  return (
    <div className="mt-5 ms-2">
      <h4>Active Page: {activePage}</h4>

      <Pagination>
        <Pagination.Prev
          disabled={activePage === 1}
          onClick={() => setActivePage(activePage - 1)}
        />

        {[1, 2, 3, 4, 5].map((number) => (
          <Pagination.Item
            key={number}
            active={number === activePage}
            onClick={() => setActivePage(number)}
          >
            {number}
          </Pagination.Item>
        ))}

        <Pagination.Next
          disabled={activePage === 5}
          onClick={() => setActivePage(activePage + 1)}
        />
      </Pagination>

      <div className="mt-3">
        {renderContent()}
      </div>
    </div>
  );
}

export default RBPaginaton;