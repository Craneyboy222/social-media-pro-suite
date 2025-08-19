import React from 'react';

const Layout: React.FC = ({ children }) => {
  return (
    <div>
      <header>
        <nav>
          <ul>
            <li>Home</li>
            <li>Profile</li>
            <li>Messages</li>
          </ul>
        </nav>
      </header>
      <main>{children}</main>
      <footer>
        <p>&copy; 2025 Enterprise Social Platform</p>
      </footer>
    </div>
  );
};

export default Layout;
