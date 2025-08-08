import React from 'react';
import { Link } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav>
      <ul className="flex space-x-4">
        <li><Link to="/dashboard" className="text-blue-500">Dashboard</Link></li>
        <li><Link to="/leads" className="text-blue-500">Leads</Link></li>
        <li><Link to="/contacts" className="text-blue-500">Contacts</Link></li>
        <li><Link to="/opportunities" className="text-blue-500">Opportunities</Link></li>
      </ul>
    </nav>
  );
};

export default Navigation;
